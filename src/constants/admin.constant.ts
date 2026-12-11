export const PROJECT_STATUSES = ["planned", "active", "delivered"] as const;
export const INQUIRY_STATUSES = ["new", "reviewed", "closed"] as const;
export const STUDIO_PAGE_SIZE = 25;
export const PROJECTS_CACHE_TAG = "studio-projects";
export const ADMIN_SESSION_COOKIE_NAME = "zentonest-admin";
export const ADMIN_SESSION_TTL_SECONDS = 8 * 60 * 60;
export const ADMIN_RESET_TTL_MS = 30 * 60 * 1000;
export const ADMIN_TOKEN_PATTERN = /^[a-f0-9]{64}$/;
export const ADMIN_PASSWORD_MIN_LENGTH = 8;
export const ADMIN_PASSWORD_MAX_LENGTH = 128;
export const MAX_MEDIA_BYTES = 5 * 1024 * 1024;
export const MEDIA_TYPES: readonly string[] = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
  "application/pdf",
];

export const RESET_PASSWORD_FIELDS = [
  {
    name: "password",
    label: "New password",
    placeholder: "Create a strong password",
  },
  {
    name: "confirmation",
    label: "Confirm new password",
    placeholder: "Re-enter your new password",
  },
] as const;

export const ADMIN_OVERVIEW_CONTENT_SECTIONS = [
  {
    key: "caseStudies",
    title: "Case Studies",
    href: "/dashboard/content/case-studies",
    image: "/images/case-study-stockroom.webp",
    caption: "Portfolio and project stories",
  },
  {
    key: "services",
    title: "Services",
    href: "/dashboard/content/services",
    image: "/images/service-web-development.webp",
    caption: "Offerings and service pages",
  },
  {
    key: "industries",
    title: "Industries",
    href: "/dashboard/content/industries",
    image: "/images/about-studio.webp",
    caption: "Industry cards and logos",
  },
] as const;
