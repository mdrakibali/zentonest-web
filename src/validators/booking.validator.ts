import { z } from "zod";

import {
  BOOKING_STATUSES,
  BOOKING_TIME_SLOTS,
} from "@/constants/booking.constant";

const VALID_TIME_IDS = BOOKING_TIME_SLOTS.map((slot) => slot.id) as [
  (typeof BOOKING_TIME_SLOTS)[number]["id"],
  ...(typeof BOOKING_TIME_SLOTS)[number]["id"][],
];

export const bookingDateSchema = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid meeting date.");

export const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .min(2, "Name must be at least 2 characters.")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address.")
    .max(254, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone or WhatsApp number.")
    .regex(
      /^[+\d\s()-]{6,30}$/,
      "Please enter a valid phone or WhatsApp number.",
    ),
  meetingDate: bookingDateSchema,
  meetingTime: z.enum(VALID_TIME_IDS, {
    error: "Please select an available time slot.",
  }),
  timezone: z.string().trim().min(1).max(80),
  topic: z
    .string()
    .trim()
    .max(500, "Project notes must be 500 characters or fewer."),
});

export const bookingStatusSchema = z.enum(BOOKING_STATUSES);
