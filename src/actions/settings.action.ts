"use server";

import { revalidatePath, updateTag } from "next/cache";

import {
  SITE_SETTINGS_ID,
  SITE_SETTINGS_TAG,
} from "@/constants/content.constant";
import { studioDb } from "@/db/client";
import { siteSettings } from "@/db/schema";
import { requireAdmin } from "@/services/admin-session";
import type { StudioActionState } from "@/types/studio.type";
import { siteSettingsSchema } from "@/validators/settings.validator";

export async function saveSiteSettings(
  _state: StudioActionState,
  form: FormData,
): Promise<StudioActionState> {
  await requireAdmin();

  const values = Object.fromEntries(
    Array.from(form).flatMap(([key, value]) =>
      typeof value === "string" && !key.startsWith("$ACTION")
        ? [[key, value]]
        : [],
    ),
  ) as Record<string, string>;

  const parsed = siteSettingsSchema.safeParse(values);
  if (!parsed.success) {
    return {
      fields: parsed.error.flatten().fieldErrors,
      values,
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
      error: "Could not save site settings. Try again.",
      values,
    };
  }

  updateTag(SITE_SETTINGS_TAG);
  revalidatePath("/", "layout");
  revalidatePath("/contact");
  revalidatePath("/dashboard/settings");

  return {
    success: "Site settings updated.",
  };
}
