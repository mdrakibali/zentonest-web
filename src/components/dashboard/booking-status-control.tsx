"use client";

import { Trash2 } from "lucide-react";
import { useState, useTransition } from "react";

import {
  deleteBookingAction,
  updateBookingStatusAction,
} from "@/actions/booking.action";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BOOKING_STATUSES } from "@/constants/booking.constant";
import type { BookingStatus } from "@/types/booking.type";

const STATUS_ITEMS = BOOKING_STATUSES.map((option) => ({
  value: option,
  label: option.charAt(0).toUpperCase() + option.slice(1),
}));

export function BookingStatusControl({
  id,
  currentStatus,
}: {
  id: string;
  currentStatus: BookingStatus;
}) {
  const [status, setStatus] = useState<BookingStatus>(currentStatus);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleStatusChange = (nextStatus: BookingStatus) => {
    setStatus(nextStatus);
    setError(null);

    startTransition(async () => {
      const result = await updateBookingStatusAction(id, nextStatus);
      if (!result.success) {
        setStatus(currentStatus);
        setError(result.message ?? "Could not update status.");
      }
    });
  };

  const handleDelete = () => {
    setError(null);
    startTransition(async () => {
      const result = await deleteBookingAction(id);
      if (!result.success) {
        setError(result.message ?? "Could not remove booking.");
      }
    });
  };

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <Select
          items={STATUS_ITEMS}
          value={status}
          disabled={isPending}
          onValueChange={(next) => {
            if (next) {
              handleStatusChange(next as BookingStatus);
            }
          }}
        >
          <SelectTrigger
            size="sm"
            aria-label="Booking status"
            className="w-28 cursor-pointer capitalize"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {STATUS_ITEMS.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          aria-label="Delete booking"
          title="Delete booking"
          disabled={isPending}
          onClick={handleDelete}
          className="text-muted-foreground hover:text-destructive"
        >
          <Trash2 aria-hidden="true" />
        </Button>
      </div>
      {error ? (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
