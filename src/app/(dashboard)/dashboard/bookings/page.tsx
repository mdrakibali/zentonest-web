import { AdminHeading } from "@/components/dashboard/admin-heading";
import { BookingStatusControl } from "@/components/dashboard/booking-status-control";
import {
  StudioPagination,
  studioPage,
} from "@/components/dashboard/studio-pagination";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { STUDIO_PAGE_SIZE } from "@/constants/admin.constant";
import { formatBookingDateLabel, formatSlotLabel } from "@/lib/booking-dates";
import { getBookings } from "@/services/bookings";

export default async function BookingsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const page = studioPage((await searchParams).page);
  const bookings = await getBookings(page);

  return (
    <>
      <AdminHeading
        title="Meetings"
        description="Manage discovery calls scheduled from the public Contact page."
      />
      <Card>
        <CardContent>
          {bookings.length ? (
            <Table aria-label="Scheduled meetings">
              <TableHeader>
                <TableRow>
                  <TableHead>Date & time</TableHead>
                  <TableHead>Visitor</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Topic</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bookings.slice(0, STUDIO_PAGE_SIZE).map((booking) => (
                  <TableRow key={booking.id}>
                    <TableCell className="whitespace-nowrap">
                      <p className="font-semibold text-heading">
                        {formatBookingDateLabel(booking.meetingDate)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatSlotLabel(booking.meetingTime)} · Dhaka
                      </p>
                    </TableCell>
                    <TableCell className="max-w-44 whitespace-normal wrap-anywhere">
                      <p className="font-semibold">{booking.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {booking.timezone}
                      </p>
                    </TableCell>
                    <TableCell className="max-w-48 whitespace-normal wrap-anywhere">
                      <p className="text-sm">{booking.phone}</p>
                      <p className="text-xs text-muted-foreground">
                        {booking.email}
                      </p>
                    </TableCell>
                    <TableCell className="max-w-64 whitespace-normal wrap-anywhere">
                      {booking.topic ? (
                        <p className="text-sm text-muted-foreground">
                          {booking.topic}
                        </p>
                      ) : (
                        <Badge variant="secondary">General call</Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <BookingStatusControl
                        id={booking.id}
                        currentStatus={booking.status}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="py-4 text-sm text-muted-foreground">
              {page === 1
                ? "New meeting bookings will appear here."
                : "No meetings on this page."}
            </p>
          )}
        </CardContent>
      </Card>
      <StudioPagination
        path="/dashboard/bookings"
        page={page}
        more={bookings.length > STUDIO_PAGE_SIZE}
      />
    </>
  );
}
