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
