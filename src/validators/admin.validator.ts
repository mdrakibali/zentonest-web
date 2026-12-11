import { z } from "zod";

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
  .min(15, "Use at least 15 characters.")
  .max(128, "Password must be 128 characters or fewer.");

export const signInSchema = z.object({
  email: adminEmailSchema,
  password: z
    .string()
    .min(1, "Please enter your password.")
    .max(128, "Password must be 128 characters or fewer."),
});

export const resetPasswordSchema = z
  .object({
    token: z.string().regex(/^[a-f0-9]{64}$/),
    password: adminPasswordSchema,
    confirmation: z
      .string()
      .min(1, "Please confirm your new password.")
      .max(128, "Password must be 128 characters or fewer."),
  })
  .refine((value) => value.password === value.confirmation, {
    path: ["confirmation"],
    message: "The passwords do not match. Please check and try again.",
  });
