"use client";

import { useActionState } from "react";

import { updateInquiry } from "@/actions/studio.action";
import { SubmitButton } from "@/components/shared/common/submit-button";
import {
  StudioFeedback,
  StudioStatusField,
} from "@/components/shared/studio-fields";
import { FieldGroup } from "@/components/ui/field";
import { INQUIRY_STATUSES } from "@/constants/admin.constant";
import type { StudioActionState } from "@/types/studio.type";

const INQUIRY_STATUS_INITIAL_STATE: StudioActionState = { success: false };

export function InquiryStatusForm({
  id,
  status,
}: {
  id: string;
  status: (typeof INQUIRY_STATUSES)[number];
}) {
  const [state, action, pending] = useActionState(
    updateInquiry.bind(null, id),
    INQUIRY_STATUS_INITIAL_STATE,
  );
  return (
    <form action={action} noValidate>
      <FieldGroup>
        <StudioStatusField
          statuses={INQUIRY_STATUSES}
          value={status}
          disabled={pending}
        />
        <StudioFeedback state={state} />
        <SubmitButton
          className="self-start"
          pending={pending}
          label="Save status"
          pendingLabel="Saving…"
        />
      </FieldGroup>
    </form>
  );
}
