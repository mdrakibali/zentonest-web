import Link from "next/link";

import { AdminHeading } from "@/components/dashboard/admin-heading";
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
import { getInquiries } from "@/services/studio";

export default async function InquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const page = studioPage((await searchParams).page);
  const inquiries = await getInquiries(page);

  return (
    <>
      <AdminHeading
        title="Inquiries"
        description="Review briefs submitted through the public contact form."
      />
      <Card>
        <CardContent>
          {inquiries.length ? (
            <Table aria-label="Project inquiries">
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Sender</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inquiries.slice(0, STUDIO_PAGE_SIZE).map((inquiry) => (
                  <TableRow key={inquiry.id}>
                    <TableCell className="max-w-48 whitespace-normal wrap-anywhere">
                      <Link
                        href={`/dashboard/inquiries/${inquiry.id}`}
                        className="font-semibold text-link hover:underline"
                      >
                        {inquiry.subject}
                      </Link>
                    </TableCell>
                    <TableCell className="max-w-48 whitespace-normal wrap-anywhere">
                      {inquiry.name}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          inquiry.status === "new" ? "default" : "secondary"
                        }
                        className="capitalize"
                      >
                        {inquiry.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="py-4 text-sm text-muted-foreground">
              {page === 1
                ? "New contact briefs will appear here."
                : "No inquiries on this page."}
            </p>
          )}
        </CardContent>
      </Card>
      <StudioPagination
        path="/dashboard/inquiries"
        page={page}
        more={inquiries.length > STUDIO_PAGE_SIZE}
      />
    </>
  );
}
