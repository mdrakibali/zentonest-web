import { notFound } from "next/navigation";

import { removeInquiry } from "@/actions/studio.action";
import { AdminHeading } from "@/components/dashboard/admin-heading";
import { DeleteRecord } from "@/components/dashboard/delete-record";
import { InquiryStatusForm } from "@/components/dashboard/inquiry-status-form";
import { LinkButton } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { requireAdmin } from "@/services/admin-session";
import { getInquiry } from "@/services/studio";
import { formatRelativeTimestamp } from "@/lib/booking-dates";
import { recordIdSchema } from "@/validators/studio.validator";

export default async function InquiryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  if (!recordIdSchema.safeParse(id).success) notFound();
  const inquiry = await getInquiry(id);
  if (!inquiry) notFound();

  return (
    <>
      <AdminHeading
        title="Inquiry details"
        description="Read the brief and update its review status."
        action={
          <LinkButton href="/dashboard/inquiries" variant="outline">
            Back to inquiries
          </LinkButton>
        }
      />
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <Card>
          <CardHeader>
            <CardTitle className="wrap-anywhere">{inquiry.subject}</CardTitle>
            <CardDescription className="wrap-anywhere">
              {inquiry.name} ·{" "}
              <a
                className="text-link hover:underline"
                href={`mailto:${encodeURIComponent(inquiry.email)}`}
              >
                {inquiry.email}
              </a>
              {inquiry.createdAt
                ? ` · ${formatRelativeTimestamp(inquiry.createdAt)}`
                : ""}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed wrap-anywhere whitespace-pre-wrap">
              {inquiry.message}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <InquiryStatusForm key={id} id={id} status={inquiry.status} />
          </CardContent>
          <CardFooter className="border-t pt-4">
            <DeleteRecord
              action={removeInquiry.bind(null, id)}
              label="inquiry"
            />
          </CardFooter>
        </Card>
      </div>
    </>
  );
}
