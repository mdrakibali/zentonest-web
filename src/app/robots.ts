import type { MetadataRoute } from "next";

import { metadataBase } from "@/lib/page-metadata";

export default function robots(): MetadataRoute.Robots {
  const origin = metadataBase?.origin;

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/dashboard",
          "/login",
          "/forgot-password",
          "/reset-password",
          "/api/",
        ],
      },
    ],
    ...(origin ? { sitemap: `${origin}/sitemap.xml` } : {}),
  };
}
