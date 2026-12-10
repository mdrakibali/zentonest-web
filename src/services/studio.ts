import { env } from "cloudflare:workers";
import { count, desc, eq } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { cache } from "react";

import { studioDb } from "@/db/client";
import { inquiries, projects } from "@/db/schema";
import {
  STUDIO_PAGE_SIZE,
  PROJECTS_CACHE_TAG,
} from "@/constants/admin.constant";
import { requireAdmin } from "@/services/admin-session";

const readProjects = unstable_cache(
  async (page: number) => {
    return studioDb()
      .select()
      .from(projects)
      .orderBy(desc(projects.updatedAt), desc(projects.id))
      .limit(STUDIO_PAGE_SIZE + 1)
      .offset((page - 1) * STUDIO_PAGE_SIZE);
  },
  ["studio-projects"],
  { tags: [PROJECTS_CACHE_TAG], revalidate: 60 },
);

const countProjects = unstable_cache(
  async () => {
    const [row] = await studioDb().select({ total: count() }).from(projects);
    return row.total;
  },
  ["studio-project-count"],
  { tags: [PROJECTS_CACHE_TAG], revalidate: 60 },
);

export const getProjects = cache(async (page: number) => {
  await requireAdmin();
  return readProjects(page);
});

export const getProject = cache(async (id: string) => {
  await requireAdmin();
  const [project] = await studioDb()
    .select()
    .from(projects)
    .where(eq(projects.id, id))
    .limit(1);
  return project;
});

export const getInquiries = cache(async (page: number) => {
  await requireAdmin();
  return studioDb()
    .select({
      id: inquiries.id,
      name: inquiries.name,
      subject: inquiries.subject,
      status: inquiries.status,
      createdAt: inquiries.createdAt,
    })
    .from(inquiries)
    .orderBy(desc(inquiries.createdAt), desc(inquiries.id))
    .limit(STUDIO_PAGE_SIZE + 1)
    .offset((page - 1) * STUDIO_PAGE_SIZE);
});

export const getInquiry = cache(async (id: string) => {
  await requireAdmin();
  const [inquiry] = await studioDb()
    .select()
    .from(inquiries)
    .where(eq(inquiries.id, id))
    .limit(1);
  return inquiry;
});

export const getMedia = cache(async (cursor?: string) => {
  await requireAdmin();
  return env.MEDIA.list({
    cursor,
    limit: STUDIO_PAGE_SIZE,
    include: ["httpMetadata", "customMetadata"],
  });
});

export const getOverview = cache(async () => {
  await requireAdmin();
  const [projectCount, [newInquiries], latest, media] = await Promise.all([
    countProjects(),
    studioDb()
      .select({ total: count() })
      .from(inquiries)
      .where(eq(inquiries.status, "new")),
    getInquiries(1),
    getMedia(),
  ]);
  return {
    projects: projectCount,
    inquiries: newInquiries.total,
    media: media.truncated ? `${media.objects.length}+` : media.objects.length,
    latest: latest.slice(0, 5),
  };
});
