import { z } from "zod";

import { INQUIRY_STATUSES, PROJECT_STATUSES } from "@/constants/admin.constant";

export const recordIdSchema = z.uuid();
export const projectSchema = z.object({
  name: z.string().trim().min(1, "Enter a project name.").max(120),
  client: z.string().trim().max(120),
  description: z.string().trim().max(4000),
  status: z.enum(PROJECT_STATUSES),
});

export const inquirySchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(120),
  email: z
    .string()
    .trim()
    .max(254)
    .pipe(z.email({ error: "Enter a valid email address." })),
  subject: z.string().trim().min(1, "Enter a subject.").max(160),
  message: z.string().trim().min(10, "Enter at least 10 characters.").max(4000),
});

export const inquiryStatusSchema = z.enum(INQUIRY_STATUSES);
