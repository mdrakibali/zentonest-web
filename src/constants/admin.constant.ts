export const PROJECT_STATUSES = ["planned", "active", "delivered"] as const;
export const INQUIRY_STATUSES = ["new", "reviewed", "closed"] as const;
export const STUDIO_PAGE_SIZE = 25;
export const PROJECTS_CACHE_TAG = "studio-projects";
export const MAX_MEDIA_BYTES = 5 * 1024 * 1024;
export const MEDIA_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
  "application/pdf",
];
