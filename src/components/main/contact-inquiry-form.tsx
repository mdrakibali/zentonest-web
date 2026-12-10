"use client";

import { useActionState } from "react";

import { submitInquiry } from "@/actions/studio.action";
import { FormInput } from "@/components/shared/common/form-input";
import { StudioFeedback, StudioField } from "@/components/shared/studio-fields";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";

export function ContactInquiryForm() {
  const [state, action, pending] = useActionState(submitInquiry, {});
  return (
    <form action={action}>
      <FieldGroup>
        <div className="grid gap-4 sm:grid-cols-2">
          <StudioField
            name="name"
            label="Name"
            state={state}
            maxLength={120}
            required
          />
          <StudioField
            name="email"
            label="Email"
            state={state}
            type="email"
            maxLength={254}
            required
          />
        </div>
        <StudioField
          name="subject"
          label="Subject"
          state={state}
          maxLength={160}
          required
        />
        <StudioField
          name="message"
          label="Project brief"
          state={state}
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
        <Button type="submit" className="self-start" disabled={pending}>
          {pending ? "Sending…" : "Send brief"}
        </Button>
      </FieldGroup>
    </form>
  );
}
