"use client";

import Image from "next/image";
import { useActionState } from "react";

import { saveContent } from "@/actions/content.action";
import {
  CaseStudyEditorFields,
  ContentSelect,
  IndustryEditorFields,
  ServiceEditorFields,
} from "@/components/dashboard/content-fields";
import { FormInput } from "@/components/shared/common/form-input";
import { StudioFeedback, StudioField } from "@/components/shared/studio-fields";
import { Button, LinkButton } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { MEDIA_TYPES } from "@/constants/admin.constant";
import { CONTENT_STATUSES } from "@/constants/content.constant";
import type { ContentEntry, ContentKind } from "@/types/content.type";

export function ContentEditor({
  kind,
  entry,
  image,
}: {
  kind: ContentKind;
  entry?: ContentEntry;
  image?: { src: string; alt: string };
}) {
  const [state, action, pending] = useActionState(
    saveContent.bind(null, kind, entry?.slug ?? null, entry?.revision ?? null),
    {},
  );
  const assetLabel = kind === "industries" ? "logo" : "cover";

  return (
    <form action={action} className="flex flex-col gap-4">
      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <Card>
          <CardHeader>
            <CardTitle>Content</CardTitle>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <StudioField
                name="title"
                label="Title"
                state={state}
                defaultValue={entry?.title}
                maxLength={120}
                required
              />
              {kind === "case-studies" ? (
                <CaseStudyEditorFields
                  state={state}
                  data={entry?.kind === kind ? entry.data : undefined}
                />
              ) : null}
              {kind === "services" ? (
                <ServiceEditorFields
                  state={state}
                  data={entry?.kind === kind ? entry.data : undefined}
                />
              ) : null}
              {kind === "industries" ? (
                <IndustryEditorFields
                  state={state}
                  data={entry?.kind === kind ? entry.data : undefined}
                />
              ) : null}
            </FieldGroup>
          </CardContent>
        </Card>
        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Publishing</CardTitle>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <FormInput
                  name="slug"
                  label="URL slug"
                  error={state.fields?.slug?.[0]}
                  maxLength={80}
                  defaultValue={state.values?.slug ?? entry?.slug}
                  readOnly={Boolean(entry)}
                  required
                />
                <ContentSelect
                  name="status"
                  label="Visibility"
                  state={state}
                  defaultValue={entry?.status ?? "draft"}
                  options={CONTENT_STATUSES}
                />
                <FormInput
                  name="position"
                  label="Display order"
                  error={state.fields?.position?.[0]}
                  type="number"
                  min={0}
                  max={9999}
                  defaultValue={
                    state.values?.position ?? entry?.position ?? 100
                  }
                  required
                />
                {kind === "case-studies" ? (
                  <Field orientation="horizontal">
                    <Checkbox
                      value="on"
                      name="featured"
                      id="featured"
                      className="cursor-pointer"
                      defaultChecked={
                        state.values
                          ? state.values.featured === "on"
                          : entry?.kind === kind && entry.data.featured
                      }
                    />
                    <FieldLabel htmlFor="featured">
                      Feature on home page
                    </FieldLabel>
                  </Field>
                ) : null}
              </FieldGroup>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>
                {kind === "industries" ? "Industry logo" : "Cover image"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                {image ? (
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={320}
                    height={180}
                    className={
                      kind === "industries"
                        ? "size-20 rounded-lg border bg-secondary object-contain p-2"
                        : "aspect-video w-full rounded-lg object-cover"
                    }
                  />
                ) : null}
                <FormInput
                  name="image"
                  type="file"
                  label={
                    image ? `Replace ${assetLabel}` : `Upload ${assetLabel}`
                  }
                  error={state.fields?.image?.[0]}
                  accept={MEDIA_TYPES.filter((type) =>
                    type.startsWith("image/"),
                  ).join(",")}
                  hint={`${kind === "industries" ? "Optional. A square image works best. " : ""}JPEG, PNG, WebP, AVIF or GIF. Up to 5 MB.`}
                />
                <StudioField
                  name="imageAlt"
                  label="Image alt text"
                  state={state}
                  defaultValue={entry?.imageAlt}
                  maxLength={240}
                />
              </FieldGroup>
            </CardContent>
          </Card>
          <div className="flex flex-col items-start gap-3">
            <StudioFeedback state={state} />
            {Object.keys(state.fields ?? {}).length > 0 ? (
              <p role="alert" className="text-sm text-destructive">
                Check the highlighted fields before saving.
              </p>
            ) : null}
            <div className="flex flex-wrap gap-2">
              <Button type="submit" variant="cta" disabled={pending}>
                {pending ? "Saving…" : "Save changes"}
              </Button>
              <LinkButton href={`/dashboard/content/${kind}`} variant="outline">
                Cancel
              </LinkButton>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
