import { z } from "zod";

import { CONTENT_KINDS, CONTENT_STATUSES, INDUSTRY_PLACEMENTS, SERVICE_GROUPS } from "@/constants/content.constant";
import { INDUSTRY_GLYPHS } from "@/constants/industry-glyphs.constant";

const shortText = z.string().trim().min(1, "Fill in this field.").max(120);
const longText = z.string().trim().min(1, "Fill in this field.").max(6000);
const list = z.array(shortText).min(1, "Add at least one item.").max(20);
const item = z.object({ title: shortText, description: longText });

export const contentKindSchema = z.enum(CONTENT_KINDS);
export const contentSlugSchema = z.string().trim().max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens.").refine((slug) => slug !== "new", "Choose a different slug.");
export const contentFieldsSchema = z.object({
  title: shortText,
  slug: contentSlugSchema,
  status: z.enum(CONTENT_STATUSES),
  position: z.coerce.number().int().min(0).max(9999),
  imageAlt: z.string().trim().max(240),
});

export const caseStudyFieldsSchema = z.object({
  format: z.enum(["website", "application"]),
  category: shortText,
  summary: z.string().trim().min(1, "Write a short summary.").max(600),
  featured: z.boolean(),
  brief: longText,
  approach: longText,
  audience: longText,
  challenges: z.array(item).min(1, "Add at least one challenge.").max(20),
  features: z.array(item).min(1, "Add at least one feature.").max(20),
  scope: list,
  stack: z.array(z.object({ label: shortText, tools: list })).min(1, "Add at least one stack group.").max(20),
  validation: longText,
});

export const serviceFieldsSchema = z.object({
  group: z.enum(SERVICE_GROUPS),
  shortTitle: shortText.max(60),
  menuDescription: shortText,
  description: longText,
  capabilities: list,
});

export const industryFieldsSchema = z.object({
  icon: z.custom<keyof typeof INDUSTRY_GLYPHS>((value) => typeof value === "string" && Object.hasOwn(INDUSTRY_GLYPHS, value), "Choose an industry icon."),
  placement: z.enum(INDUSTRY_PLACEMENTS),
  description: z.string().trim().max(6000),
}).refine((data) => data.placement === "industry" || data.description.length > 0, {
  path: ["description"],
  message: "Add a description for this card.",
});
