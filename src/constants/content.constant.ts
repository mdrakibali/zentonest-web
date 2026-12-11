export const CONTENT_KINDS = [
  "case-studies",
  "services",
  "industries",
] as const;
export const CONTENT_STATUSES = ["draft", "published"] as const;
export const SERVICE_GROUPS = ["design", "development", "operations"] as const;
export const INDUSTRY_PLACEMENTS = [
  "industry",
  "education",
  "featured",
] as const;
export const CASE_STUDY_FORMAT_OPTIONS = ["website", "application"] as const;
export const INDUSTRY_PLACEMENT_OPTIONS: [string, string][] = [
  ["industry", "Industry grid"],
  ["education", "Education website cards"],
  ["featured", "Featured website card"],
];
export const SITE_CONTENT_TAG = "site-content";
export const SITE_SETTINGS_TAG = "site-settings";
export const SITE_SETTINGS_ID = "default";

export const CONTENT_SECTION_META = {
  "case-studies": {
    label: "Case Studies",
    singular: "case study",
    editLabel: "case study",
    description:
      "Manage the portfolio stories and cover images shown on the website.",
  },
  services: {
    label: "Services",
    singular: "service",
    editLabel: "service",
    description: "Manage your service pages, descriptions and cover images.",
  },
  industries: {
    label: "Industries",
    singular: "industry",
    editLabel: "industry card",
    description:
      "Manage your industry cards and the logos displayed on the website.",
  },
} as const;

export const DEFAULT_SITE_SETTINGS = {
  phoneDisplay: "01319101179",
  whatsappNumber: "+8801319101179",
  whatsappMessage: "Hi ZentoNest, I'd like to discuss a software project.",
  calendlyUrl: "",
  bookingNote:
    "Pick a convenient 20-minute slot to discuss your product goals, timeline, and budget.",
  responseTime: "Replies within 2 hours (Sun–Thu, 10 AM–8 PM BST)",
  studioEmail: "hello@zentonest.com",
  heroPrimaryCtaLabel: "Start a project",
  heroPrimaryCtaHref: "/contact",
  heroSecondaryCtaLabel: "Explore case studies",
  heroSecondaryCtaHref: "/case-studies",
  facebookUrl:
    process.env.NEXT_PUBLIC_FACEBOOK_URL ||
    "https://www.facebook.com/zentonest",
  linkedinUrl:
    process.env.NEXT_PUBLIC_LINKEDIN_URL ||
    "https://www.linkedin.com/company/zentonest/",
  instagramUrl:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
    "https://www.instagram.com/zentonest/",
  githubUrl: "https://github.com/mdrakibali/zentonest-web",
} as const;
