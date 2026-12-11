"use server";

import { SITE_SETTINGS_ID } from "@/constants/content.constant";
import { studioDb } from "@/db/client";
import { siteSettings } from "@/db/schema";
import { refreshSettingsCaches } from "@/lib/cache-revalidation";
import { extractFormStrings } from "@/lib/form-data";
import { requireAdmin } from "@/services/admin-session";
import type { StudioActionState } from "@/types/studio.type";
import { siteSettingsSchema } from "@/validators/settings.validator";

export async function saveSiteSettings(
  _prevState: StudioActionState,
  formData: FormData,
): Promise<StudioActionState> {
  await requireAdmin();

  const values = extractFormStrings(formData);
  const parsed = siteSettingsSchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      message: "",
      errors: parsed.error.flatten().fieldErrors,
      inputs: values,
      timestamp: Date.now(),
    };
  }

  const data = {
    ...parsed.data,
    updatedAt: Date.now(),
  };

  try {
    await studioDb()
      .insert(siteSettings)
      .values({ id: SITE_SETTINGS_ID, ...data })
      .onConflictDoUpdate({
        target: siteSettings.id,
        set: data,
      });
  } catch {
    console.error("Site settings save failed");
    return {
      success: false,
      message: "Could not save site settings. Try again.",
      inputs: values,
      timestamp: Date.now(),
    };
  }

  refreshSettingsCaches();

  return {
    success: true,
    message: "Site settings updated.",
    timestamp: Date.now(),
  };
}
