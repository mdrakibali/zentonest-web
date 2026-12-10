"use client";

import Image from "next/image";
import { useActionState } from "react";

import { saveContent } from "@/actions/content.action";
import {
  CaseStudyEditorFields,
  ContentSelect,
  EditorField,
  IndustryEditorFields,
  ServiceEditorFields,
} from "@/components/dashboard/content-fields";
import { StudioFeedback, StudioField } from "@/components/shared/studio-fields";
import { Button, LinkButton } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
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
  const imageError = state.fields?.image?.[0];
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
                <EditorField name="slug" label="URL slug" state={state}>
                  <Input
                    id="slug"
                    name="slug"
                    maxLength={80}
                    defaultValue={state.values?.slug ?? entry?.slug}
                    readOnly={Boolean(entry)}
                    required
                    aria-describedby={
                      state.fields?.slug ? "slug-error" : undefined
                    }
                    aria-invalid={Boolean(state.fields?.slug)}
                  />
                </EditorField>
                <ContentSelect
                  name="status"
                  label="Visibility"
                  state={state}
                  defaultValue={entry?.status ?? "draft"}
                  options={CONTENT_STATUSES}
                />
                <EditorField
                  name="position"
                  label="Display order"
                  state={state}
                >
                  <Input
                    id="position"
                    name="position"
                    type="number"
                    min={0}
                    max={9999}
                    defaultValue={
                      state.values?.position ?? entry?.position ?? 100
                    }
                    required
                    aria-describedby={
                      state.fields?.position ? "position-error" : undefined
                    }
                    aria-invalid={Boolean(state.fields?.position)}
                  />
                </EditorField>
                {kind === "case-studies" ? (
                  <Field orientation="horizontal">
                    <input
                      type="checkbox"
                      name="featured"
                      id="featured"
                      className="size-4 cursor-pointer accent-cta"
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
                <EditorField
                  name="image"
                  label={
                    image ? `Replace ${assetLabel}` : `Upload ${assetLabel}`
                  }
                  state={state}
                >
                  <Input
                    id="image"
                    name="image"
                    type="file"
                    accept={MEDIA_TYPES.filter((type) =>
                      type.startsWith("image/"),
                    ).join(",")}
                    aria-describedby={
                      imageError ? "image-error" : "image-formats"
                    }
                    aria-invalid={Boolean(imageError)}
                  />
                  <FieldDescription id="image-formats">
                    {kind === "industries"
                      ? "Optional. A square image works best. "
                      : null}
                    JPEG, PNG, WebP, AVIF or GIF. Up to 5 MB.
                  </FieldDescription>
                </EditorField>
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
