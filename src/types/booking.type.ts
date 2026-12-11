import type { BOOKING_STATUSES } from "@/constants/booking.constant";
import type { StudioActionState } from "@/types/studio.type";

export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export type BookingInputs = {
  name: string;
  email: string;
  phone: string;
  meetingDate: string;
  meetingTime: string;
  timezone: string;
  topic: string;
};

export type BookingActionState<TInputs extends Record<string, string>> =
  StudioActionState<TInputs> & {
    bookedDate?: string;
    bookedTime?: string;
  };

export type BookedSlot = {
  meetingDate: string;
  meetingTime: string;
};

export type BookingDateOption = {
  isoDate: string;
  weekdayShort: string;
  dayNumber: string;
  monthShort: string;
  isOpen: boolean;
};

export type BookingRecord = {
  id: string;
  name: string;
  email: string;
  phone: string;
  meetingDate: string;
  meetingTime: string;
  timezone: string;
  topic: string;
  status: BookingStatus;
  createdAt: number;
};
