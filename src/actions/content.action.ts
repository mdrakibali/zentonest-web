"use server";

import { env } from "cloudflare:workers";
import { and, eq } from "drizzle-orm";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { MAX_MEDIA_BYTES, MEDIA_TYPES } from "@/constants/admin.constant";
import { SITE_CONTENT_TAG } from "@/constants/content.constant";
import { studioDb } from "@/db/client";
import { siteContent } from "@/db/schema";
import { requireAdmin } from "@/services/admin-session";
import type { ContentKind } from "@/types/content.type";
import type { StudioActionState } from "@/types/studio.type";
import {
  caseStudyFieldsSchema,
  contentFieldsSchema,
  contentKindSchema,
  contentSlugSchema,
  industryFieldsSchema,
  publishedCaseStudySchema,
  publishedIndustrySchema,
  publishedServiceSchema,
  serviceFieldsSchema,
} from "@/validators/content.validator";

function lines(text = "") {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function structuredLines(text: string | undefined) {
  return lines(text).map((line) => {
    const separator = line.indexOf("|");
    return separator < 0
      ? [line, ""]
      : [line.slice(0, separator).trim(), line.slice(separator + 1).trim()];
  });
}

function readPayload(kind: ContentKind, values: Record<string, string>) {
  const published = values.status === "published";
  switch (kind) {
    case "case-studies":
      return (
        published ? publishedCaseStudySchema : caseStudyFieldsSchema
      ).safeParse({
        ...values,
        featured: values.featured === "on",
        scope: lines(values.scope),
        challenges: structuredLines(values.challenges).map(
          ([title, description]) => ({ title, description }),
        ),
        features: structuredLines(values.features).map(
          ([title, description]) => ({ title, description }),
        ),
        stack: structuredLines(values.stack).map(([label, list]) => ({
          label,
          tools: list
            .split(",")
            .map((tool) => tool.trim())
            .filter(Boolean),
        })),
      });
    case "services":
      return (
        published ? publishedServiceSchema : serviceFieldsSchema
      ).safeParse({ ...values, capabilities: lines(values.capabilities) });
    case "industries":
      return (
        published ? publishedIndustrySchema : industryFieldsSchema
      ).safeParse(values);
  }
}

async function discardCover(key: string) {
  try {
    await env.CONTENT_MEDIA.delete(key);
  } catch {
    console.error("CMS cover cleanup failed");
  }
}

function refreshContent(kind: ContentKind) {
  updateTag(SITE_CONTENT_TAG);
  if (kind === "services") {
    revalidatePath("/", "layout");
  } else {
    revalidatePath("/");
    revalidatePath(`/${kind}`);
    if (kind === "case-studies") revalidatePath("/case-studies/[slug]", "page");
  }
  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/content/${kind}`);
}

export async function saveContent(
  kind: ContentKind,
  slug: string | null,
  revision: string | null,
  _state: StudioActionState,
  form: FormData,
): Promise<StudioActionState> {
  await requireAdmin();
  if (!contentKindSchema.safeParse(kind).success)
    return { error: "Invalid content type." };

  const values = Object.fromEntries(
    Array.from(form).flatMap(([key, value]) =>
      typeof value === "string" && !key.startsWith("$ACTION")
        ? [[key, value]]
        : [],
    ),
  ) as Record<string, string>;
  values.slug = slug ?? values.slug;
  values.imageAlt ??= "";
  const common = contentFieldsSchema.safeParse(values);
  const payload = readPayload(kind, values);
  if (!common.success || !payload.success) {
    return {
      fields: {
        ...(!common.success ? common.error.flatten().fieldErrors : {}),
        ...(!payload.success ? payload.error.flatten().fieldErrors : {}),
      },
      values,
    };
  }

  const db = studioDb();
  const target = and(
    eq(siteContent.kind, kind),
    eq(siteContent.slug, common.data.slug),
  );
  let current:
    | {
        revision: string;
        imageKey: string | null;
        imagePath: string | null;
      }
    | undefined;
  try {
    [current] = await db
      .select({
        revision: siteContent.revision,
        imageKey: siteContent.imageKey,
        imagePath: siteContent.imagePath,
      })
      .from(siteContent)
      .where(target)
      .limit(1);
  } catch {
    console.error("CMS save preflight failed");
    return { error: "Could not load this entry. Try again.", values };
  }
  if ((current?.revision ?? null) !== revision)
    return { error: "This entry changed. Reload before saving again.", values };

  const file = form.get("image");
  let uploaded: string | null = null;
  if (file instanceof File && file.size > 0) {
    if (
      file.size > MAX_MEDIA_BYTES ||
      !file.type.startsWith("image/") ||
      !MEDIA_TYPES.includes(file.type)
    ) {
      return {
        fields: {
          image: ["Choose a JPEG, PNG, WebP, AVIF or GIF up to 5 MB."],
        },
        values,
      };
    }

    if (
      !common.data.imageAlt &&
      kind === "case-studies" &&
      common.data.status === "published"
    ) {
      return {
        fields: {
          imageAlt: [
            "Describe the cover image for readers using assistive technology.",
          ],
        },
        values,
      };
    }

    try {
      uploaded = crypto.randomUUID();
      await env.CONTENT_MEDIA.put(uploaded, file, {
        httpMetadata: { contentType: file.type },
      });
    } catch {
      console.error("CMS cover upload failed");
      return { error: "Could not upload the cover. Try again.", values };
    }
  }

  if (
    kind === "case-studies" &&
    common.data.status === "published" &&
    !(uploaded || current?.imageKey || current?.imagePath)
  ) {
    return {
      fields: { image: ["Add a cover before publishing this case study."] },
      values,
    };
  }

  if (
    kind === "case-studies" &&
    common.data.status === "published" &&
    !common.data.imageAlt
  ) {
    return {
      fields: { imageAlt: ["Add a description for the cover image."] },
      values,
    };
  }

  const newRevision = crypto.randomUUID();
  const entry = {
    ...common.data,
    kind,
    revision: newRevision,
    imageKey: uploaded ?? current?.imageKey ?? null,
    imagePath: uploaded ? null : (current?.imagePath ?? null),
    data: payload.data,
  };

  try {
    const [saved] = revision
      ? await db
          .update(siteContent)
          .set(entry)
          .where(and(target, eq(siteContent.revision, revision)))
          .returning({ slug: siteContent.slug })
      : await db
          .insert(siteContent)
          .values(entry)
          .onConflictDoNothing()
          .returning({ slug: siteContent.slug });
    if (!saved) {
      if (uploaded) await discardCover(uploaded);
      return {
        error: revision
          ? "This entry changed. Reload before saving again."
          : "This slug is already in use.",
        values,
      };
    }
  } catch {
    if (uploaded) await discardCover(uploaded);
    console.error("CMS save failed");
    return { error: "Could not save this entry. Try again.", values };
  }

  if (uploaded && current?.imageKey) await discardCover(current.imageKey);
  refreshContent(kind);
  redirect(`/dashboard/content/${kind}`);
}

export async function deleteContent(
  kind: ContentKind,
  slug: string,
  revision: string,
): Promise<StudioActionState> {
  await requireAdmin();
  if (
    !contentKindSchema.safeParse(kind).success ||
    !contentSlugSchema.safeParse(slug).success
  )
    return { error: "Invalid content entry." };

  try {
    const [entry] = await studioDb()
      .delete(siteContent)
      .where(
        and(
          eq(siteContent.kind, kind),
          eq(siteContent.slug, slug),
          eq(siteContent.revision, revision),
        ),
      )
      .returning({ imageKey: siteContent.imageKey });
    if (!entry) return { error: "This entry changed. Reload and try again." };
    if (entry.imageKey) await discardCover(entry.imageKey);
  } catch {
    console.error("CMS delete failed");
    return { error: "Could not delete this entry. Try again." };
  }

  refreshContent(kind);
  redirect(`/dashboard/content/${kind}`);
}
