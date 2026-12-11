"use client";

import { Loader2 } from "lucide-react";
import { useActionState } from "react";

import { updateInquiry } from "@/actions/studio.action";
import {
  StudioFeedback,
  StudioStatusField,
} from "@/components/shared/studio-fields";
import { Button } from "@/components/ui/button";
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
        <Button
          className="self-start"
          type="submit"
          disabled={pending}
          aria-busy={pending}
        >
          {pending ? (
            <>
              <Loader2
                aria-hidden="true"
                data-icon="inline-start"
                className="animate-spin"
              />
              <span>Saving…</span>
            </>
          ) : (
            <span>Save status</span>
          )}
        </Button>
      </FieldGroup>
    </form>
  );
}
