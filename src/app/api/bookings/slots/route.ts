import { NextResponse } from "next/server";

import { getBookedTimesForDate } from "@/services/bookings";
import { bookingDateSchema } from "@/validators/booking.validator";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = bookingDateSchema.safeParse(searchParams.get("date") ?? "");

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid date parameter." },
      { status: 400 },
    );
  }

  const bookedTimes = await getBookedTimesForDate(parsed.data);

  return NextResponse.json(
    { date: parsed.data, bookedTimes },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
