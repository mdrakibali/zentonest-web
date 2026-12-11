"use server";

import { env } from "cloudflare:workers";
import { eq } from "drizzle-orm";
import { revalidatePath, updateTag } from "next/cache";

import { BOOKING_TAG } from "@/constants/booking.constant";
import { studioDb } from "@/db/client";
import { meetingBookings } from "@/db/schema";
import {
  formatBookingDateLabel,
  formatSlotLabel,
  isBookableDate,
} from "@/lib/booking-dates";
import { extractFormStrings } from "@/lib/form-data";
import { requestClientKey, requireAdmin } from "@/services/admin-session";
import type {
  BookingActionState,
  BookingInputs,
  BookingStatus,
} from "@/types/booking.type";
import {
  bookingSchema,
  bookingStatusSchema,
} from "@/validators/booking.validator";
import { recordIdSchema } from "@/validators/studio.validator";

function refreshBookingPaths() {
  updateTag(BOOKING_TAG);
  revalidatePath("/contact");
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/bookings");
}

export async function handleBookingSubmit(
  _prevState: BookingActionState<BookingInputs>,
  formData: FormData,
): Promise<BookingActionState<BookingInputs>> {
  const values = extractFormStrings(formData);
  if (values.website) {
    return {
      success: true,
      message: "Your meeting request has been recorded.",
      timestamp: Date.now(),
    };
  }

  const parsed = bookingSchema.safeParse({
    ...values,
    timezone: values.timezone || "Asia/Dhaka",
  });
  if (!parsed.success) {
    return {
      success: false,
      message: "",
      errors: parsed.error.flatten().fieldErrors,
      inputs: values,
      timestamp: Date.now(),
    };
  }

  if (!isBookableDate(parsed.data.meetingDate)) {
    return {
      success: false,
      message: "",
      errors: {
        meetingDate: ["Please pick an open studio day (Sun–Thu)."],
      },
      inputs: values,
      timestamp: Date.now(),
    };
  }

  try {
    const { success } = await env.INQUIRY_LIMIT.limit({
      key: await requestClientKey(),
    });
    if (!success) {
      return {
        success: false,
        message: "Too many requests. Please wait a minute and try again.",
        inputs: values,
        timestamp: Date.now(),
      };
    }

    await studioDb().insert(meetingBookings).values({
      id: crypto.randomUUID(),
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      meetingDate: parsed.data.meetingDate,
      meetingTime: parsed.data.meetingTime,
      timezone: parsed.data.timezone,
      topic: parsed.data.topic,
      status: "scheduled",
      createdAt: Date.now(),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    const isSlotConflict =
      message.includes("UNIQUE") ||
      message.includes("meeting_bookings_active_slot_idx");

    if (isSlotConflict) {
      return {
        success: false,
        message:
          "That time slot was just booked by someone else. Please pick another slot.",
        errors: {
          meetingTime: ["This time slot is already booked."],
        },
        inputs: values,
        timestamp: Date.now(),
      };
    }

    console.error("Meeting booking save failed");
    return {
      success: false,
      message: "Could not schedule the meeting right now. Please try again.",
      inputs: values,
      timestamp: Date.now(),
    };
  }

  refreshBookingPaths();

  return {
    success: true,
    message: `Meeting booked for ${formatBookingDateLabel(parsed.data.meetingDate)} at ${formatSlotLabel(parsed.data.meetingTime)} (Dhaka time).`,
    bookedDate: parsed.data.meetingDate,
    bookedTime: parsed.data.meetingTime,
    timestamp: Date.now(),
  };
}

export async function updateBookingStatusAction(
  id: string,
  status: BookingStatus,
): Promise<{ success: boolean; message?: string }> {
  await requireAdmin();
  if (
    !recordIdSchema.safeParse(id).success ||
    !bookingStatusSchema.safeParse(status).success
  ) {
    return { success: false, message: "Invalid booking status request." };
  }

  try {
    const [updated] = await studioDb()
      .update(meetingBookings)
      .set({ status })
      .where(eq(meetingBookings.id, id))
      .returning({ id: meetingBookings.id });

    if (!updated) {
      return { success: false, message: "Booking not found." };
    }
  } catch {
    console.error("Booking status update failed");
    return { success: false, message: "Could not update booking status." };
  }

  refreshBookingPaths();
  return { success: true };
}

export async function deleteBookingAction(
  id: string,
): Promise<{ success: boolean; message?: string }> {
  await requireAdmin();
  if (!recordIdSchema.safeParse(id).success) {
    return { success: false, message: "Invalid booking ID." };
  }

  try {
    await studioDb().delete(meetingBookings).where(eq(meetingBookings.id, id));
  } catch {
    console.error("Booking delete failed");
    return { success: false, message: "Could not delete booking." };
  }

  refreshBookingPaths();
  return { success: true };
}
