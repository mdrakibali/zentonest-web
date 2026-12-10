import { z } from "zod";

export const adminEmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .max(254)
  .pipe(z.email());
export const adminPasswordSchema = z
  .string()
  .min(15, "Use at least 15 characters.")
  .max(128);

export const signInSchema = z.object({
  email: adminEmailSchema,
  password: z.string().min(1).max(128),
});

export const resetPasswordSchema = z
  .object({
    token: z.string().regex(/^[a-f0-9]{64}$/),
    password: adminPasswordSchema,
    confirmation: z.string().max(128),
  })
  .refine((value) => value.password === value.confirmation, {
    path: ["confirmation"],
    message: "Passwords must match.",
  });
