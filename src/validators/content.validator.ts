import { z } from "zod";

import {
  CONTENT_KINDS,
  CONTENT_STATUSES,
  INDUSTRY_PLACEMENTS,
  SERVICE_GROUPS,
} from "@/constants/content.constant";
import { INDUSTRY_GLYPHS } from "@/constants/industry-glyphs.constant";

const shortText = z.string().trim().max(120);
const longText = z.string().trim().max(6000);
const list = z.array(shortText).max(20);
const item = z.object({ title: shortText, description: longText });

export const contentKindSchema = z.enum(CONTENT_KINDS);
export const contentSlugSchema = z
  .string()
  .trim()
  .max(80)
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Use lowercase letters, numbers and single hyphens.",
  )
  .refine((slug) => slug !== "new", "Choose a different slug.");
export const contentFieldsSchema = z.object({
  title: shortText.min(1, "Enter a title."),
  slug: contentSlugSchema,
  status: z.enum(CONTENT_STATUSES),
  position: z.coerce.number().int().min(0).max(9999),
  imageAlt: z.string().trim().max(240),
});

export const caseStudyFieldsSchema = z.object({
  format: z.enum(["website", "application"]),
  category: shortText,
  summary: z.string().trim().max(600),
  featured: z.boolean(),
  brief: longText,
  approach: longText,
  audience: longText,
  challenges: z.array(item).max(20),
  features: z.array(item).max(20),
  scope: list,
  stack: z.array(z.object({ label: shortText, tools: list })).max(20),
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
  icon: z.custom<keyof typeof INDUSTRY_GLYPHS>(
    (value) =>
      typeof value === "string" && Object.hasOwn(INDUSTRY_GLYPHS, value),
    "Choose an industry icon.",
  ),
  placement: z.enum(INDUSTRY_PLACEMENTS),
  description: z.string().trim().max(6000),
});

export const publishedCaseStudySchema = caseStudyFieldsSchema.superRefine(
  (data, context) => {
    for (const key of [
      "category",
      "summary",
      "brief",
      "approach",
      "audience",
      "validation",
    ] as const) {
      if (!data[key])
        context.addIssue({
          code: "custom",
          path: [key],
          message: "Complete this field before publishing.",
        });
    }
    for (const key of ["challenges", "features"] as const) {
      if (
        !data[key].length ||
        data[key].some(({ title, description }) => !title || !description)
      ) {
        context.addIssue({
          code: "custom",
          path: [key],
          message: "Add at least one item with a title and a description.",
        });
      }
    }
    if (!data.scope.length)
      context.addIssue({
        code: "custom",
        path: ["scope"],
        message: "Add at least one scope item.",
      });
    if (
      !data.stack.length ||
      data.stack.some(({ label, tools }) => !label || !tools.length)
    ) {
      context.addIssue({
        code: "custom",
        path: ["stack"],
        message: "Add at least one named group with a tool.",
      });
    }
  },
);

export const publishedServiceSchema = serviceFieldsSchema.superRefine(
  (data, context) => {
    for (const key of [
      "shortTitle",
      "menuDescription",
      "description",
      "capabilities",
    ] as const) {
      if (!data[key].length)
        context.addIssue({
          code: "custom",
          path: [key],
          message: "Complete this field before publishing.",
        });
    }
  },
);

export const publishedIndustrySchema = industryFieldsSchema.refine(
  (data) => data.placement === "industry" || data.description.length > 0,
  {
    path: ["description"],
    message: "Add a description before publishing this card.",
  },
);
