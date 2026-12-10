"use client";

import { useActionState } from "react";

import { updateInquiry } from "@/actions/studio.action";
import { INQUIRY_STATUSES } from "@/constants/admin.constant";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import {
  StudioFeedback,
  StudioStatusField,
} from "@/components/shared/studio-fields";

export function InquiryStatusForm({
  id,
  status,
}: {
  id: string;
  status: (typeof INQUIRY_STATUSES)[number];
}) {
  const [state, action, pending] = useActionState(
    updateInquiry.bind(null, id),
    {},
  );
  return (
    <form action={action}>
      <FieldGroup>
        <StudioStatusField statuses={INQUIRY_STATUSES} value={status} />
        <StudioFeedback state={state} />
        <Button className="self-start" type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save status"}
        </Button>
      </FieldGroup>
    </form>
  );
}
