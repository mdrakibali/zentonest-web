export const SOCIAL_LINKS = [
  {
    name: "Facebook",
    icon: "/social/facebook.svg",
    href:
      process.env.NEXT_PUBLIC_FACEBOOK_URL ||
      "https://www.facebook.com/zentonest",
  },
  {
    name: "LinkedIn",
    icon: "/social/linkedin.svg",
    href:
      process.env.NEXT_PUBLIC_LINKEDIN_URL ||
      "https://www.linkedin.com/company/zentonest/",
  },
  {
    name: "Instagram",
    icon: "/social/instagram.svg",
    href:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
      "https://www.instagram.com/zentonest/",
  },
  {
    name: "GitHub",
    icon: "/social/github.svg",
    href: "https://github.com/mdrakibali/zentonest-web",
  },
] as const;
