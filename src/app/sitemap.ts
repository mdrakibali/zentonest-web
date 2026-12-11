import type { MetadataRoute } from "next";

import { metadataBase } from "@/lib/page-metadata";
import {
  getPublicCaseStudies,
  getPublicServices,
} from "@/services/site-content";

const STATIC_ROUTES = [
  "",
  "/about",
  "/services",
  "/industries",
  "/case-studies",
  "/contact",
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = metadataBase?.origin ?? "https://zentonest.com";
  const [services, studies] = await Promise.all([
    getPublicServices(),
    getPublicCaseStudies(),
  ]);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${origin}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const serviceEntries: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${origin}/services/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const studyEntries: MetadataRoute.Sitemap = studies.map((study) => ({
    url: `${origin}/case-studies/${study.id}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...serviceEntries, ...studyEntries];
}
