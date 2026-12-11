"use client";

import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Globe,
  Loader2,
  Mail,
  Phone,
  User,
} from "lucide-react";
import {
  useActionState,
  useMemo,
  useState,
  useSyncExternalStore,
  useTransition,
} from "react";

import { handleBookingSubmit } from "@/actions/booking.action";
import { FormAlert } from "@/components/shared/common/form-alert";
import { FormInput } from "@/components/shared/common/form-input";
import { FormTextarea } from "@/components/shared/common/form-textarea";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  BOOKING_STUDIO_TIMEZONE,
  BOOKING_TIME_SLOTS,
} from "@/constants/booking.constant";
import { formatBookingDateLabel, formatSlotLabel } from "@/lib/booking-dates";
import { resolveFieldError } from "@/lib/form-data";
import { cn } from "@/lib/utils";
import type {
  BookedSlot,
  BookingActionState,
  BookingDateOption,
  BookingInputs,
} from "@/types/booking.type";

const BOOKING_INITIAL_STATE: BookingActionState<BookingInputs> = {
  success: false,
};
const emptySubscribe = () => () => {};

function getClientTimezone(): string {
  try {
    return (
      Intl.DateTimeFormat().resolvedOptions().timeZone ||
      BOOKING_STUDIO_TIMEZONE
    );
  } catch {
    return BOOKING_STUDIO_TIMEZONE;
  }
}

export function MeetingScheduler({
  dates,
  initialBookedSlots,
  bookingNote,
}: {
  dates: BookingDateOption[];
  initialBookedSlots: BookedSlot[];
  bookingNote?: string;
}) {
  const firstOpenDate =
    dates.find((option) => option.isOpen)?.isoDate ?? dates[0]?.isoDate ?? "";

  const [selectedDate, setSelectedDate] = useState(firstOpenDate);
  const [selectedTime, setSelectedTime] = useState("");
  const visitorTimezone = useSyncExternalStore(
    emptySubscribe,
    getClientTimezone,
    () => BOOKING_STUDIO_TIMEZONE,
  );
  const [bookedMap, setBookedMap] = useState<Record<string, string[]>>(() => {
    const initial: Record<string, string[]> = {};
    for (const slot of initialBookedSlots) {
      initial[slot.meetingDate] ??= [];
      initial[slot.meetingDate].push(slot.meetingTime);
    }
    return initial;
  });

  const [isLoadingSlots, startSlotTransition] = useTransition();
  const [state, formAction, isPending] = useActionState(
    async (
      prevState: BookingActionState<BookingInputs>,
      formData: FormData,
    ) => {
      const nextState = await handleBookingSubmit(prevState, formData);
      if (nextState.success) {
        setSelectedTime("");
      }
      return nextState;
    },
    BOOKING_INITIAL_STATE,
  );

  const bookedForSelectedDate = useMemo(() => {
    const times = new Set(bookedMap[selectedDate] ?? []);
    if (
      state.success &&
      state.bookedDate === selectedDate &&
      state.bookedTime
    ) {
      times.add(state.bookedTime);
    }
    return times;
  }, [bookedMap, selectedDate, state]);

  const handleSelectDate = (isoDate: string) => {
    setSelectedDate(isoDate);
    setSelectedTime("");

    startSlotTransition(async () => {
      try {
        const response = await fetch(
          `/api/bookings/slots?date=${encodeURIComponent(isoDate)}`,
          { cache: "no-store" },
        );
        if (!response.ok) {
          return;
        }
        const data = (await response.json()) as {
          date?: string;
          bookedTimes?: string[];
        };
        if (data.date && Array.isArray(data.bookedTimes)) {
          setBookedMap((prev) => ({
            ...prev,
            [data.date as string]: data.bookedTimes as string[],
          }));
        }
      } catch {
        // Keep existing cached slots when offline or request fails.
      }
    });
  };

  return (
    <div className="grid gap-6 rounded-2xl border border-border bg-card p-5 sm:p-7 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
      <div className="flex flex-col gap-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-link">
              <CalendarDays aria-hidden="true" className="size-3.5" />
              20-min discovery call
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <Globe aria-hidden="true" className="size-3.5" />
              Studio hours: Sun–Thu (GMT+6)
            </span>
          </div>
          {bookingNote ? (
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {bookingNote}
            </p>
          ) : null}
        </div>

        <div>
          <p className="text-sm font-bold text-heading">1. Choose a date</p>
          <div
            role="radiogroup"
            aria-label="Meeting date"
            className="mt-2.5 grid grid-cols-4 gap-2 sm:grid-cols-7"
          >
            {dates.map(
              ({ isoDate, weekdayShort, dayNumber, monthShort, isOpen }) => {
                const isSelected = selectedDate === isoDate;

                return (
                  <Button
                    key={isoDate}
                    type="button"
                    variant="ghost"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={!isOpen || isPending}
                    onClick={() => handleSelectDate(isoDate)}
                    className={cn(
                      "h-auto flex-col items-center rounded-xl border px-2 py-2.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-45",
                      isSelected
                        ? "border-link bg-brand-surface text-brand-surface-foreground hover:bg-brand-surface hover:text-brand-surface-foreground"
                        : isOpen
                          ? "border-border bg-background text-heading hover:border-link/60 hover:bg-secondary/70"
                          : "border-border/60 bg-muted/50 text-muted-foreground",
                    )}
                  >
                    <span
                      className={cn(
                        "text-[0.6875rem] font-semibold uppercase",
                        isSelected
                          ? "text-brand-surface-accent"
                          : "text-muted-foreground",
                      )}
                    >
                      {weekdayShort}
                    </span>
                    <span className="mt-0.5 text-base font-extrabold tabular-nums">
                      {dayNumber}
                    </span>
                    <span className="text-[0.6875rem] opacity-80">
                      {isOpen ? monthShort : "Closed"}
                    </span>
                  </Button>
                );
              },
            )}
          </div>
          {resolveFieldError(state.errors?.meetingDate) ? (
            <p
              role="alert"
              className="mt-2 text-xs font-medium text-destructive"
            >
              {resolveFieldError(state.errors?.meetingDate)}
            </p>
          ) : null}
        </div>

        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-bold text-heading">
              2. Pick a time ({formatBookingDateLabel(selectedDate)})
            </p>
            {isLoadingSlots ? (
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Loader2 aria-hidden="true" className="size-3 animate-spin" />
                Checking slots…
              </span>
            ) : null}
          </div>

          <div
            role="radiogroup"
            aria-label="Meeting time slot"
            className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3"
          >
            {BOOKING_TIME_SLOTS.map(({ id, label }) => {
              const isBooked = bookedForSelectedDate.has(id);
              const isSelected = selectedTime === id && !isBooked;

              return (
                <Button
                  key={id}
                  type="button"
                  variant="ghost"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={isBooked || isPending}
                  onClick={() => setSelectedTime(id)}
                  className={cn(
                    "h-auto justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-sm font-semibold whitespace-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-45",
                    isSelected
                      ? "border-cta bg-cta text-cta-foreground hover:bg-cta hover:text-cta-foreground"
                      : isBooked
                        ? "border-border bg-muted text-muted-foreground line-through"
                        : "border-border bg-background text-heading hover:border-link/60 hover:bg-secondary/70",
                  )}
                >
                  <Clock aria-hidden="true" className="size-3.5 shrink-0" />
                  <span>{isBooked ? `${label} · Booked` : label}</span>
                </Button>
              );
            })}
          </div>
          {resolveFieldError(state.errors?.meetingTime) ? (
            <p
              role="alert"
              className="mt-2 text-xs font-medium text-destructive"
            >
              {resolveFieldError(state.errors?.meetingTime)}
            </p>
          ) : null}
        </div>
      </div>

      <div className="border-t border-border pt-5 lg:border-s lg:border-t-0 lg:ps-8 lg:pt-0">
        {state.success ? (
          <div className="flex h-full flex-col justify-center rounded-xl border border-link/30 bg-secondary p-5 text-secondary-foreground">
            <CheckCircle2 aria-hidden="true" className="size-8 text-link" />
            <h3 className="mt-3 text-xl font-extrabold text-heading">
              Meeting confirmed
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {state.message}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              We’ll reach out on your email or phone/WhatsApp with the call link
              before the session.
            </p>
          </div>
        ) : (
          <form action={formAction} noValidate className="flex flex-col gap-4">
            <div className="rounded-xl bg-secondary px-3.5 py-2.5 text-xs font-semibold text-secondary-foreground">
              {selectedTime
                ? `Selected: ${formatBookingDateLabel(selectedDate)} · ${formatSlotLabel(selectedTime)} (Dhaka)`
                : `Selected date: ${formatBookingDateLabel(selectedDate)} — choose a time slot`}
            </div>

            <Input type="hidden" name="meetingDate" value={selectedDate} />
            <Input type="hidden" name="meetingTime" value={selectedTime} />
            <Input type="hidden" name="timezone" value={visitorTimezone} />
            <div hidden>
              <FormInput
                name="website"
                label="Website"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <FieldGroup>
              <FormInput
                id="booking-name"
                name="name"
                label="Your name"
                icon={User}
                defaultValue={state.inputs?.name}
                placeholder="Rahim Uddin"
                autoComplete="name"
                maxLength={120}
                required
                error={state.errors?.name}
                disabled={isPending}
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <FormInput
                  id="booking-email"
                  name="email"
                  type="email"
                  label="Email"
                  icon={Mail}
                  defaultValue={state.inputs?.email}
                  placeholder="you@company.com"
                  autoComplete="email"
                  maxLength={254}
                  required
                  error={state.errors?.email}
                  disabled={isPending}
                />
                <FormInput
                  id="booking-phone"
                  name="phone"
                  label="Phone / WhatsApp"
                  icon={Phone}
                  defaultValue={state.inputs?.phone}
                  placeholder="01XXXXXXXXX"
                  autoComplete="tel"
                  maxLength={30}
                  required
                  error={state.errors?.phone}
                  disabled={isPending}
                />
              </div>

              <FormTextarea
                id="booking-topic"
                name="topic"
                label="What would you like to discuss? (optional)"
                rows={3}
                defaultValue={state.inputs?.topic}
                placeholder="Website redesign, mobile app MVP, or custom workflow..."
                maxLength={500}
                error={state.errors?.topic}
                disabled={isPending}
              />
            </FieldGroup>

            {!state.success && state.message ? (
              <FormAlert message={state.message} />
            ) : null}

            <Button
              type="submit"
              variant="cta"
              size="lg"
              className="rounded-full"
              disabled={isPending}
              aria-busy={isPending}
            >
              {isPending ? (
                <>
                  <Loader2
                    aria-hidden="true"
                    data-icon="inline-start"
                    className="animate-spin"
                  />
                  <span>Booking meeting…</span>
                </>
              ) : (
                <span>Confirm meeting</span>
              )}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
