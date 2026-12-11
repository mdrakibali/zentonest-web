export const SIDEBAR_COOKIE_NAME = "sidebar_state";

export const MAIN_NAVIGATION_LINKS = [
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
] as const;

export const SERVICE_NAVIGATION_FILTERS = [
  { id: "all", label: "All" },
  { id: "design", label: "Design" },
  { id: "development", label: "Development" },
  { id: "operations", label: "Operations" },
] as const;

export const FOOTER_NAVIGATION = [
  {
    label: "Company",
    links: [
      { href: "/", label: "Home" },
      { href: "/about", label: "About" },
      { href: "/about#process", label: "How we work" },
      { href: "/contact", label: "Contact" },
      { href: "/contact#faq", label: "FAQ" },
    ],
  },
  {
    label: "Explore",
    links: [
      { href: "/services", label: "Services" },
      { href: "/case-studies", label: "Case Studies" },
      { href: "/about#tech-stack", label: "Tech stack" },
    ],
  },
] as const;

export const ADMIN_CONTENT_NAV_LINKS = [
  {
    id: "case-studies",
    href: "/dashboard/content/case-studies",
    label: "Case Studies",
  },
  {
    id: "services",
    href: "/dashboard/content/services",
    label: "Services",
  },
  {
    id: "industries",
    href: "/dashboard/content/industries",
    label: "Industries",
  },
] as const;

export const ADMIN_WORKSPACE_NAV_LINKS = [
  { id: "bookings", href: "/dashboard/bookings", label: "Meetings" },
  { id: "inquiries", href: "/dashboard/inquiries", label: "Inquiries" },
  { id: "settings", href: "/dashboard/settings", label: "Site settings" },
] as const;

export const ADMIN_OVERVIEW_NAV_LINK = {
  id: "overview",
  href: "/dashboard",
  label: "Overview",
} as const;

export const ADMIN_PIPELINE_NAV_LINK = {
  id: "pipeline",
  href: "/dashboard/projects",
  label: "Studio Pipeline",
} as const;
