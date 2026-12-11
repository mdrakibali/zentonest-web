export const BOOKING_STATUSES = [
  "scheduled",
  "completed",
  "cancelled",
] as const;

export const BOOKING_STATUS_OPTIONS = BOOKING_STATUSES.map((option) => ({
  value: option,
  label: option.charAt(0).toUpperCase() + option.slice(1),
}));

export const BOOKING_TIME_SLOTS = [
  { id: "10:00", label: "10:00 AM" },
  { id: "11:30", label: "11:30 AM" },
  { id: "14:00", label: "2:00 PM" },
  { id: "16:00", label: "4:00 PM" },
  { id: "19:30", label: "7:30 PM" },
] as const;

export const BOOKING_STUDIO_TIMEZONE = "Asia/Dhaka";
export const BOOKING_TAG = "meeting-bookings";
export const BOOKING_LOOKAHEAD_DAYS = 14;
// Sunday (0) through Thursday (4) are studio working days in Dhaka.
export const BOOKING_OPEN_WEEKDAYS = new Set<number>([0, 1, 2, 3, 4]);
