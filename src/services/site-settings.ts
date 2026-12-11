import { eq } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { cache } from "react";

import {
  DEFAULT_SITE_SETTINGS,
  SITE_SETTINGS_ID,
  SITE_SETTINGS_TAG,
} from "@/constants/content.constant";
import { studioDb } from "@/db/client";
import { siteSettings } from "@/db/schema";
import { requireAdmin } from "@/services/admin-session";
import type { SiteSettings } from "@/types/content.type";

function mapRow(
  row: typeof siteSettings.$inferSelect | undefined,
): SiteSettings {
  if (!row) {
    return { ...DEFAULT_SITE_SETTINGS };
  }

  return {
    phoneDisplay: row.phoneDisplay,
    whatsappNumber: row.whatsappNumber,
    whatsappMessage: row.whatsappMessage,
    calendlyUrl: row.calendlyUrl,
    bookingNote: row.bookingNote,
    responseTime: row.responseTime,
    studioEmail: row.studioEmail,
    heroPrimaryCtaLabel: row.heroPrimaryCtaLabel,
    heroPrimaryCtaHref: row.heroPrimaryCtaHref,
    heroSecondaryCtaLabel: row.heroSecondaryCtaLabel,
    heroSecondaryCtaHref: row.heroSecondaryCtaHref,
    facebookUrl: row.facebookUrl,
    linkedinUrl: row.linkedinUrl,
    instagramUrl: row.instagramUrl,
    githubUrl: row.githubUrl,
  };
}

const readSiteSettings = unstable_cache(
  async (): Promise<SiteSettings> => {
    try {
      const [row] = await studioDb()
        .select()
        .from(siteSettings)
        .where(eq(siteSettings.id, SITE_SETTINGS_ID))
        .limit(1);

      return mapRow(row);
    } catch {
      return { ...DEFAULT_SITE_SETTINGS };
    }
  },
  ["public-site-settings"],
  { tags: [SITE_SETTINGS_TAG], revalidate: 300 },
);

export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  return readSiteSettings();
});

export const getAdminSiteSettings = cache(async (): Promise<SiteSettings> => {
  await requireAdmin();
  try {
    const [row] = await studioDb()
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.id, SITE_SETTINGS_ID))
      .limit(1);

    return mapRow(row);
  } catch {
    return { ...DEFAULT_SITE_SETTINGS };
  }
});
