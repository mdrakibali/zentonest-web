import { z } from "zod";

import { INQUIRY_STATUSES, PROJECT_STATUSES } from "@/constants/admin.constant";

export const recordIdSchema = z.uuid();

export const projectSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter a project name.")
    .max(120, "Project name must be 120 characters or fewer."),
  client: z
    .string()
    .trim()
    .max(120, "Client name must be 120 characters or fewer."),
  description: z
    .string()
    .trim()
    .max(4000, "Description must be 4000 characters or fewer."),
  status: z.enum(PROJECT_STATUSES, {
    error: "Please choose a valid project status.",
  }),
});

export const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "Email address is too long.")
    .pipe(z.email({ error: "Please enter a valid email address." })),
  subject: z
    .string()
    .trim()
    .min(1, "Please enter a subject.")
    .max(160, "Subject must be 160 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(1, "Please describe your project.")
    .min(10, "Please enter at least 10 characters.")
    .max(4000, "Message must be 4000 characters or fewer."),
});

export const inquiryStatusSchema = z.enum(INQUIRY_STATUSES);
