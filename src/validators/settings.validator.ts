import { z } from "zod";

const optionalHttpsUrl = z
  .string()
  .trim()
  .max(300)
  .refine(
    (value) => value === "" || /^https:\/\/[^\s]+$/i.test(value),
    "Enter a valid https:// URL or leave blank.",
  );

const ctaHrefSchema = z
  .string()
  .trim()
  .min(1, "Enter a link target.")
  .max(200)
  .refine(
    (value) => /^(\/|https:\/\/)/i.test(value),
    "Use an internal path like /contact or an https:// URL.",
  );

export const siteSettingsSchema = z.object({
  phoneDisplay: z
    .string()
    .trim()
    .max(40)
    .refine(
      (value) => value === "" || /^[+\d\s()-]{6,30}$/.test(value),
      "Enter a valid phone number or leave blank.",
    ),
  whatsappNumber: z
    .string()
    .trim()
    .max(40)
    .refine(
      (value) => value === "" || /^[+\d\s()-]{6,30}$/.test(value),
      "Enter a valid WhatsApp number or leave blank.",
    ),
  whatsappMessage: z.string().trim().max(300),
  calendlyUrl: optionalHttpsUrl,
  bookingNote: z.string().trim().max(240),
  responseTime: z.string().trim().max(160),
  studioEmail: z
    .string()
    .trim()
    .max(120)
    .refine(
      (value) => value === "" || z.email().safeParse(value).success,
      "Enter a valid email address or leave blank.",
    ),
  heroPrimaryCtaLabel: z
    .string()
    .trim()
    .min(1, "Enter a button label.")
    .max(40),
  heroPrimaryCtaHref: ctaHrefSchema,
  heroSecondaryCtaLabel: z.string().trim().max(40),
  heroSecondaryCtaHref: z
    .string()
    .trim()
    .max(200)
    .refine(
      (value) => value === "" || /^(\/|https:\/\/)/i.test(value),
      "Use an internal path like /case-studies or an https:// URL.",
    ),
  facebookUrl: optionalHttpsUrl,
  linkedinUrl: optionalHttpsUrl,
  instagramUrl: optionalHttpsUrl,
  githubUrl: optionalHttpsUrl,
});
