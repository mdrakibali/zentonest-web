import { revalidatePath, updateTag } from "next/cache";

import { PROJECTS_CACHE_TAG } from "@/constants/admin.constant";
import { BOOKING_TAG } from "@/constants/booking.constant";
import {
  SITE_CONTENT_TAG,
  SITE_SETTINGS_TAG,
} from "@/constants/content.constant";
import type { ContentKind } from "@/types/content.type";

export function refreshProjectCaches(id?: string) {
  updateTag(PROJECTS_CACHE_TAG);
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/projects");
  if (id) {
    revalidatePath(`/dashboard/projects/${id}`);
  }
}

export function refreshInquiryCaches(id?: string) {
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/inquiries");
  if (id) {
    revalidatePath(`/dashboard/inquiries/${id}`);
  }
}

export function refreshBookingCaches() {
  updateTag(BOOKING_TAG);
  revalidatePath("/contact");
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/bookings");
}

export function refreshContentCaches(kind: ContentKind) {
  updateTag(SITE_CONTENT_TAG);
  if (kind === "services") {
    revalidatePath("/", "layout");
  } else {
    revalidatePath("/");
    revalidatePath(`/${kind}`);
    if (kind === "case-studies") {
      revalidatePath("/case-studies/[slug]", "page");
    }
  }
  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/content/${kind}`);
}

export function refreshSettingsCaches() {
  updateTag(SITE_SETTINGS_TAG);
  revalidatePath("/", "layout");
  revalidatePath("/contact");
  revalidatePath("/dashboard/settings");
}
