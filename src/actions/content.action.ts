"use server";

import { env } from "cloudflare:workers";
import { and, eq } from "drizzle-orm";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { MAX_MEDIA_BYTES, MEDIA_TYPES } from "@/constants/admin.constant";
import { SITE_CONTENT_TAG } from "@/constants/content.constant";
import { studioDb } from "@/db/client";
import { siteContent } from "@/db/schema";
import { parseContentPayload } from "@/lib/content-form";
import { extractFormStrings } from "@/lib/form-data";
import { requireAdmin } from "@/services/admin-session";
import type { ContentKind } from "@/types/content.type";
import type { StudioActionState } from "@/types/studio.type";
import {
  contentFieldsSchema,
  contentKindSchema,
  contentSlugSchema,
} from "@/validators/content.validator";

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
  _prevState: StudioActionState,
  formData: FormData,
): Promise<StudioActionState> {
  await requireAdmin();
  if (!contentKindSchema.safeParse(kind).success) {
    return {
      success: false,
      message: "Invalid content type.",
      timestamp: Date.now(),
    };
  }

  const values = extractFormStrings(formData);
  values.slug = slug ?? values.slug;
  values.imageAlt ??= "";

  const common = contentFieldsSchema.safeParse(values);
  const payload = parseContentPayload(kind, values);
  if (!common.success || !payload.success) {
    return {
      success: false,
      message: "",
      errors: {
        ...(!common.success ? common.error.flatten().fieldErrors : {}),
        ...(!payload.success ? payload.error.flatten().fieldErrors : {}),
      },
      inputs: values,
      timestamp: Date.now(),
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
    return {
      success: false,
      message: "Could not load this entry. Try again.",
      inputs: values,
      timestamp: Date.now(),
    };
  }

  if ((current?.revision ?? null) !== revision) {
    return {
      success: false,
      message: "This entry changed. Reload before saving again.",
      inputs: values,
      timestamp: Date.now(),
    };
  }

  const file = formData.get("image");
  let uploaded: string | null = null;
  if (file instanceof File && file.size > 0) {
    if (
      file.size > MAX_MEDIA_BYTES ||
      !file.type.startsWith("image/") ||
      !MEDIA_TYPES.includes(file.type)
    ) {
      return {
        success: false,
        message: "",
        errors: {
          image: ["Choose a JPEG, PNG, WebP, AVIF or GIF up to 5 MB."],
        },
        inputs: values,
        timestamp: Date.now(),
      };
    }

    if (
      !common.data.imageAlt &&
      kind === "case-studies" &&
      common.data.status === "published"
    ) {
      return {
        success: false,
        message: "",
        errors: {
          imageAlt: [
            "Describe the cover image for readers using assistive technology.",
          ],
        },
        inputs: values,
        timestamp: Date.now(),
      };
    }

    try {
      uploaded = crypto.randomUUID();
      await env.CONTENT_MEDIA.put(uploaded, file, {
        httpMetadata: { contentType: file.type },
      });
    } catch {
      console.error("CMS cover upload failed");
      return {
        success: false,
        message: "Could not upload the cover. Try again.",
        inputs: values,
        timestamp: Date.now(),
      };
    }
  }

  if (
    kind === "case-studies" &&
    common.data.status === "published" &&
    !(uploaded || current?.imageKey || current?.imagePath)
  ) {
    return {
      success: false,
      message: "",
      errors: { image: ["Add a cover before publishing this case study."] },
      inputs: values,
      timestamp: Date.now(),
    };
  }

  if (
    kind === "case-studies" &&
    common.data.status === "published" &&
    !common.data.imageAlt
  ) {
    return {
      success: false,
      message: "",
      errors: { imageAlt: ["Add a description for the cover image."] },
      inputs: values,
      timestamp: Date.now(),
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
        success: false,
        message: revision
          ? "This entry changed. Reload before saving again."
          : "This slug is already in use.",
        inputs: values,
        timestamp: Date.now(),
      };
    }
  } catch {
    if (uploaded) await discardCover(uploaded);
    console.error("CMS save failed");
    return {
      success: false,
      message: "Could not save this entry. Try again.",
      inputs: values,
      timestamp: Date.now(),
    };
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
  ) {
    return {
      success: false,
      message: "Invalid content entry.",
      timestamp: Date.now(),
    };
  }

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
    if (!entry) {
      return {
        success: false,
        message: "This entry changed. Reload and try again.",
        timestamp: Date.now(),
      };
    }
    if (entry.imageKey) await discardCover(entry.imageKey);
  } catch {
    console.error("CMS delete failed");
    return {
      success: false,
      message: "Could not delete this entry. Try again.",
      timestamp: Date.now(),
    };
  }

  refreshContent(kind);
  redirect(`/dashboard/content/${kind}`);
}
