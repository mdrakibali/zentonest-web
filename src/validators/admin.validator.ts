import { z } from "zod";

import {
  ADMIN_PASSWORD_MAX_LENGTH,
  ADMIN_PASSWORD_MIN_LENGTH,
  ADMIN_TOKEN_PATTERN,
} from "@/constants/admin.constant";

export const adminEmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "Please enter your email address.")
  .max(254, "Email address is too long.")
  .pipe(z.email({ error: "Please enter a valid email address." }));

export const adminPasswordSchema = z
  .string()
  .min(1, "Please enter a new password.")
  .min(
    ADMIN_PASSWORD_MIN_LENGTH,
    `Use at least ${ADMIN_PASSWORD_MIN_LENGTH} characters.`,
  )
  .max(
    ADMIN_PASSWORD_MAX_LENGTH,
    `Password must be ${ADMIN_PASSWORD_MAX_LENGTH} characters or fewer.`,
  );

export const signInSchema = z.object({
  email: adminEmailSchema,
  password: z
    .string()
    .min(1, "Please enter your password.")
    .max(
      ADMIN_PASSWORD_MAX_LENGTH,
      `Password must be ${ADMIN_PASSWORD_MAX_LENGTH} characters or fewer.`,
    ),
});

export const resetPasswordSchema = z
  .object({
    token: z.string().regex(ADMIN_TOKEN_PATTERN),
    password: adminPasswordSchema,
    confirmation: z
      .string()
      .min(1, "Please confirm your new password.")
      .max(
        ADMIN_PASSWORD_MAX_LENGTH,
        `Password must be ${ADMIN_PASSWORD_MAX_LENGTH} characters or fewer.`,
      ),
  })
  .refine((value) => value.password === value.confirmation, {
    path: ["confirmation"],
    message: "The passwords do not match. Please check and try again.",
  });
