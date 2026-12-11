"use client";

import { Loader2, Mail, User } from "lucide-react";
import { useActionState } from "react";

import { submitInquiry } from "@/actions/studio.action";
import { FormInput } from "@/components/shared/common/form-input";
import { StudioFeedback, StudioField } from "@/components/shared/studio-fields";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import type { InquiryInputs, StudioActionState } from "@/types/studio.type";

const INQUIRY_INITIAL_STATE: StudioActionState<InquiryInputs> = {
  success: false,
};

export function ContactInquiryForm() {
  const [state, action, pending] = useActionState(
    submitInquiry,
    INQUIRY_INITIAL_STATE,
  );

  return (
    <form action={action} noValidate>
      <FieldGroup>
        <div className="grid gap-4 sm:grid-cols-2">
          <StudioField
            name="name"
            label="Name"
            icon={User}
            placeholder="Your name"
            state={state}
            disabled={pending}
            maxLength={120}
            required
          />
          <StudioField
            name="email"
            label="Email"
            icon={Mail}
            placeholder="you@company.com"
            state={state}
            disabled={pending}
            type="email"
            maxLength={254}
            required
          />
        </div>
        <StudioField
          name="subject"
          label="Subject"
          placeholder="New web app, redesign, or product MVP"
          state={state}
          disabled={pending}
          maxLength={160}
          required
        />
        <StudioField
          name="message"
          label="Project brief"
          placeholder="Share what you're building, timeline, and key goals..."
          state={state}
          disabled={pending}
          maxLength={4000}
          multiline
          required
        />
        <div hidden>
          <FormInput
            name="website"
            label="Website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        <StudioFeedback state={state} />
        <Button
          type="submit"
          variant="cta"
          size="lg"
          className="self-start rounded-full px-6"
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
              <span>Sending…</span>
            </>
          ) : (
            <span>Send brief</span>
          )}
        </Button>
      </FieldGroup>
    </form>
  );
}
