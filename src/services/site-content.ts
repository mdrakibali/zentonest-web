import { eq } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { cache } from "react";

import { SITE_CONTENT_TAG } from "@/constants/content.constant";
import { studioDb } from "@/db/client";
import { siteContent } from "@/db/schema";
import { requireAdmin } from "@/services/admin-session";
import type { ContentEntry, ContentEntryOf, ContentKind, PublicService, ServiceNavEntry } from "@/types/content.type";

async function readContent<K extends ContentKind>(kind: K) {
  const rows = await studioDb().select().from(siteContent).where(eq(siteContent.kind, kind))
    .orderBy(siteContent.position, siteContent.slug);
  return rows as ContentEntryOf<K>[];
}

const readPublished = unstable_cache(async (kind: ContentKind) => {
  return (await readContent(kind)).filter((entry) => entry.status === "published");
}, ["published-site-content"], { tags: [SITE_CONTENT_TAG], revalidate: 300 });

export const getPublishedContent = cache(async <K extends ContentKind>(kind: K) => {
  return await readPublished(kind) as ContentEntryOf<K>[];
});

export const getAdminContent = cache(async (kind: ContentKind) => {
  await requireAdmin();
  return readContent(kind);
});

export function contentImage(entry: ContentEntry) {
  return {
    src: entry.imageKey ? `/api/content-image/${entry.imageKey}` : entry.imagePath ?? "/images/studio-hero.webp",
    alt: entry.imageAlt,
  };
}

export const getPublicServices = cache(async (): Promise<PublicService[]> => {
  return (await getPublishedContent("services")).map((entry) => ({
    ...entry.data,
    id: `service-${entry.slug}`,
    slug: entry.slug,
    title: entry.title,
    image: contentImage(entry),
  }));
});

export const getServiceNavigation = cache(async (): Promise<ServiceNavEntry[]> => {
  return (await getPublicServices()).map(({ id, slug, group, shortTitle, menuDescription }) => ({ id, slug, group, shortTitle, menuDescription }));
});

export const getPublicCaseStudies = cache(async () => {
  return (await getPublishedContent("case-studies")).map((entry) => ({
    ...entry.data,
    id: entry.slug,
    title: entry.title,
    image: contentImage(entry),
  }));
});
