import { and, count, desc, eq, gte, lte, ne } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { cache } from "react";

import { STUDIO_PAGE_SIZE } from "@/constants/admin.constant";
import { BOOKING_TAG } from "@/constants/booking.constant";
import { studioDb } from "@/db/client";
import { meetingBookings } from "@/db/schema";
import { requireAdmin } from "@/services/admin-session";
import type { BookedSlot, BookingRecord } from "@/types/booking.type";

const readBookedSlots = unstable_cache(
  async (fromDate: string, toDate: string): Promise<BookedSlot[]> => {
    try {
      return await studioDb()
        .select({
          meetingDate: meetingBookings.meetingDate,
          meetingTime: meetingBookings.meetingTime,
        })
        .from(meetingBookings)
        .where(
          and(
            gte(meetingBookings.meetingDate, fromDate),
            lte(meetingBookings.meetingDate, toDate),
            ne(meetingBookings.status, "cancelled"),
          ),
        );
    } catch {
      return [];
    }
  },
  ["public-booked-slots"],
  { tags: [BOOKING_TAG], revalidate: 60 },
);

export const getUpcomingBookedSlots = cache(
  async (fromDate: string, toDate: string): Promise<BookedSlot[]> => {
    return readBookedSlots(fromDate, toDate);
  },
);

export async function getBookedTimesForDate(
  isoDate: string,
): Promise<string[]> {
  try {
    const rows = await studioDb()
      .select({ meetingTime: meetingBookings.meetingTime })
      .from(meetingBookings)
      .where(
        and(
          eq(meetingBookings.meetingDate, isoDate),
          ne(meetingBookings.status, "cancelled"),
        ),
      );
    return rows.map((row) => row.meetingTime);
  } catch {
    return [];
  }
}

export const getBookings = cache(
  async (page: number): Promise<BookingRecord[]> => {
    await requireAdmin();
    return studioDb()
      .select()
      .from(meetingBookings)
      .orderBy(
        desc(meetingBookings.meetingDate),
        desc(meetingBookings.meetingTime),
        desc(meetingBookings.createdAt),
      )
      .limit(STUDIO_PAGE_SIZE + 1)
      .offset((page - 1) * STUDIO_PAGE_SIZE);
  },
);

export const getScheduledBookingCount = cache(async (): Promise<number> => {
  await requireAdmin();
  try {
    const [row] = await studioDb()
      .select({ total: count() })
      .from(meetingBookings)
      .where(eq(meetingBookings.status, "scheduled"));
    return row?.total ?? 0;
  } catch {
    return 0;
  }
});
