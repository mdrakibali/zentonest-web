"use client";

import { Loader2 } from "lucide-react";
import { useActionState } from "react";

import { saveSiteSettings } from "@/actions/settings.action";
import { FormAlert } from "@/components/shared/common/form-alert";
import { StudioFeedback, StudioField } from "@/components/shared/studio-fields";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import type { SiteSettings } from "@/types/content.type";
import type { StudioActionState } from "@/types/studio.type";

const SETTINGS_INITIAL_STATE: StudioActionState = { success: false };

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  const [state, action, pending] = useActionState(
    saveSiteSettings,
    SETTINGS_INITIAL_STATE,
  );

  return (
    <form action={action} noValidate className="flex flex-col gap-5">
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Booking & Direct Contact</CardTitle>
            <CardDescription>
              Configure Calendly, WhatsApp, direct phone, and response time
              shown on the Contact page.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <StudioField
                name="calendlyUrl"
                label="Calendly meeting URL"
                state={state}
                defaultValue={settings.calendlyUrl}
                maxLength={300}
                hint="Example: https://calendly.com/zentonest/20min — leave blank to route visitors to the brief form or WhatsApp."
              />
              <StudioField
                name="bookingNote"
                label="Meeting booking note"
                state={state}
                defaultValue={settings.bookingNote}
                maxLength={240}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <StudioField
                  name="phoneDisplay"
                  label="Direct phone number"
                  state={state}
                  defaultValue={settings.phoneDisplay}
                  maxLength={40}
                  hint="Shown as clickable call button (e.g. 01319101179)."
                />
                <StudioField
                  name="whatsappNumber"
                  label="WhatsApp number"
                  state={state}
                  defaultValue={settings.whatsappNumber}
                  maxLength={40}
                  hint="Include country code or 01XXXXXXXXX (e.g. +8801319101179)."
                />
              </div>
              <StudioField
                name="whatsappMessage"
                label="Default WhatsApp message"
                state={state}
                defaultValue={settings.whatsappMessage}
                maxLength={300}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <StudioField
                  name="studioEmail"
                  label="Studio email"
                  type="email"
                  state={state}
                  defaultValue={settings.studioEmail}
                  maxLength={120}
                />
                <StudioField
                  name="responseTime"
                  label="Response time note"
                  state={state}
                  defaultValue={settings.responseTime}
                  maxLength={160}
                />
              </div>
            </FieldGroup>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-5">
          <Card>
            <CardHeader>
              <CardTitle>Hero Call-to-Action Buttons</CardTitle>
              <CardDescription>
                Customize the primary and secondary action buttons in the home
                hero section.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <div className="grid gap-4 sm:grid-cols-2">
                  <StudioField
                    name="heroPrimaryCtaLabel"
                    label="Primary button label"
                    state={state}
                    defaultValue={settings.heroPrimaryCtaLabel}
                    maxLength={40}
                    required
                  />
                  <StudioField
                    name="heroPrimaryCtaHref"
                    label="Primary button link"
                    state={state}
                    defaultValue={settings.heroPrimaryCtaHref}
                    maxLength={200}
                    required
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <StudioField
                    name="heroSecondaryCtaLabel"
                    label="Secondary button label"
                    state={state}
                    defaultValue={settings.heroSecondaryCtaLabel}
                    maxLength={40}
                  />
                  <StudioField
                    name="heroSecondaryCtaHref"
                    label="Secondary button link"
                    state={state}
                    defaultValue={settings.heroSecondaryCtaHref}
                    maxLength={200}
                  />
                </div>
              </FieldGroup>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Social Profiles</CardTitle>
              <CardDescription>
                Footer social links shown across all public pages. Leave blank
                to mark as unavailable.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <div className="grid gap-4 sm:grid-cols-2">
                  <StudioField
                    name="facebookUrl"
                    label="Facebook URL"
                    state={state}
                    defaultValue={settings.facebookUrl}
                    maxLength={300}
                  />
                  <StudioField
                    name="linkedinUrl"
                    label="LinkedIn URL"
                    state={state}
                    defaultValue={settings.linkedinUrl}
                    maxLength={300}
                  />
                  <StudioField
                    name="instagramUrl"
                    label="Instagram URL"
                    state={state}
                    defaultValue={settings.instagramUrl}
                    maxLength={300}
                  />
                  <StudioField
                    name="githubUrl"
                    label="GitHub URL"
                    state={state}
                    defaultValue={settings.githubUrl}
                    maxLength={300}
                  />
                </div>
              </FieldGroup>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex flex-col items-start gap-3">
        <StudioFeedback state={state} />
        {Object.keys(state.errors ?? {}).length > 0 ? (
          <FormAlert message="Check the highlighted fields before saving." />
        ) : null}
        <Button
          type="submit"
          variant="cta"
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
            <span>Save settings</span>
          )}
        </Button>
      </div>
    </form>
  );
}
