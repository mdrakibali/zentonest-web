import {
  addDays,
  format,
  formatDistanceToNowStrict,
  isValid,
  parseISO,
} from "date-fns";

import {
  BOOKING_LOOKAHEAD_DAYS,
  BOOKING_OPEN_WEEKDAYS,
  BOOKING_STUDIO_TIMEZONE,
  BOOKING_TIME_SLOTS,
} from "@/constants/booking.constant";
import type { BookedSlot, BookingDateOption } from "@/types/booking.type";

const dhakaIsoFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: BOOKING_STUDIO_TIMEZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function getStudioTodayIso(now = new Date()): string {
  return dhakaIsoFormatter.format(now);
}

export function addDaysToIso(isoDate: string, days: number): string {
  const parsed = parseISO(`${isoDate}T00:00:00Z`);
  if (!isValid(parsed)) {
    return isoDate;
  }
  return addDays(parsed, days).toISOString().slice(0, 10);
}

export function getUpcomingBookingDates(
  todayIso = getStudioTodayIso(),
): BookingDateOption[] {
  const options: BookingDateOption[] = [];
  const baseDate = parseISO(`${todayIso}T00:00:00Z`);

  // Start from tomorrow so same-day last-minute slots are avoided cleanly.
  for (let offset = 1; offset <= BOOKING_LOOKAHEAD_DAYS; offset += 1) {
    const date = addDays(baseDate, offset);
    const isoDate = date.toISOString().slice(0, 10);
    const utcDate = new Date(
      date.getUTCFullYear(),
      date.getUTCMonth(),
      date.getUTCDate(),
    );

    options.push({
      isoDate,
      weekdayShort: format(utcDate, "EEE"),
      dayNumber: format(utcDate, "d"),
      monthShort: format(utcDate, "MMM"),
      isOpen: BOOKING_OPEN_WEEKDAYS.has(date.getUTCDay()),
    });
  }

  return options;
}

export function isBookableDate(isoDate: string): boolean {
  return getUpcomingBookingDates().some(
    (option) => option.isoDate === isoDate && option.isOpen,
  );
}

export function formatBookingDateLabel(isoDate: string): string {
  const parsed = parseISO(isoDate);
  if (!isValid(parsed)) {
    return isoDate;
  }
  return format(parsed, "EEE, MMM d");
}

export function formatSlotLabel(slotId: string): string {
  return BOOKING_TIME_SLOTS.find((slot) => slot.id === slotId)?.label ?? slotId;
}

export function formatRelativeTimestamp(timestamp: number): string {
  const date = new Date(timestamp);
  if (!isValid(date)) {
    return "";
  }
  return formatDistanceToNowStrict(date, { addSuffix: true });
}

export function getBrowserTimezone(): string {
  try {
    return (
      Intl.DateTimeFormat().resolvedOptions().timeZone ||
      BOOKING_STUDIO_TIMEZONE
    );
  } catch {
    return BOOKING_STUDIO_TIMEZONE;
  }
}

export function groupBookedSlotsByDate(
  slots: BookedSlot[],
): Record<string, string[]> {
  const grouped: Record<string, string[]> = {};
  for (const slot of slots) {
    grouped[slot.meetingDate] ??= [];
    grouped[slot.meetingDate].push(slot.meetingTime);
  }
  return grouped;
}
