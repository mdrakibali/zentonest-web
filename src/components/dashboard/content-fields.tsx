import type { ReactNode } from "react";

import { StudioField } from "@/components/shared/studio-fields";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import {
  INDUSTRY_PLACEMENTS,
  SERVICE_GROUPS,
} from "@/constants/content.constant";
import { INDUSTRY_GLYPHS } from "@/constants/industry-glyphs.constant";
import type { ContentEntry } from "@/types/content.type";
import type { StudioActionState } from "@/types/studio.type";

type ContentInputProps = {
  name: string;
  label: string;
  state: StudioActionState;
  defaultValue?: string;
};

export function ContentSelect({
  name,
  label,
  state,
  defaultValue,
  options,
}: ContentInputProps & { options: readonly (string | [string, string])[] }) {
  const error = state.fields?.[name]?.[0];
  return (
    <Field data-invalid={Boolean(error)}>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <select
        id={name}
        name={name}
        defaultValue={state.values?.[name] || defaultValue}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="h-9 w-full cursor-pointer rounded-lg border bg-background px-2.5 text-sm capitalize focus-visible:outline-2 focus-visible:outline-ring"
      >
        {options.map((option) => {
          const [value, text] =
            typeof option === "string" ? [option, option] : option;
          return (
            <option key={value} value={value}>
              {text}
            </option>
          );
        })}
      </select>
      {error ? <FieldError id={`${name}-error`}>{error}</FieldError> : null}
    </Field>
  );
}

function ContentText({
  name,
  label,
  state,
  defaultValue,
  hint,
}: ContentInputProps & { hint?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <StudioField
        name={name}
        label={label}
        state={state}
        defaultValue={defaultValue}
        maxLength={6000}
        multiline
      />
      {hint ? <FieldDescription>{hint}</FieldDescription> : null}
    </div>
  );
}

export function CaseStudyEditorFields({
  state,
  data,
}: {
  state: StudioActionState;
  data?: Extract<ContentEntry, { kind: "case-studies" }>["data"];
}) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <StudioField
          name="category"
          label="Category label"
          state={state}
          defaultValue={data?.category}
          maxLength={120}
        />
        <ContentSelect
          name="format"
          label="Format"
          state={state}
          defaultValue={data?.format ?? "website"}
          options={["website", "application"]}
        />
      </div>
      <StudioField
        name="summary"
        label="Summary"
        state={state}
        defaultValue={data?.summary}
        maxLength={600}
        multiline
      />
      <ContentText
        name="brief"
        label="Project overview"
        state={state}
        defaultValue={data?.brief}
      />
      <ContentText
        name="audience"
        label="Audience"
        state={state}
        defaultValue={data?.audience}
      />
      <ContentText
        name="challenges"
        label="Challenges"
        state={state}
        defaultValue={data?.challenges
          .map(({ title, description }) => `${title} | ${description}`)
          .join("\n")}
        hint="One per line, written as Title | Description."
      />
      <ContentText
        name="approach"
        label="Approach"
        state={state}
        defaultValue={data?.approach}
      />
      <ContentText
        name="features"
        label="Core features"
        state={state}
        defaultValue={data?.features
          .map(({ title, description }) => `${title} | ${description}`)
          .join("\n")}
        hint="One per line, written as Title | Description."
      />
      <ContentText
        name="scope"
        label="Project scope"
        state={state}
        defaultValue={data?.scope.join("\n")}
        hint="One item per line."
      />
      <ContentText
        name="stack"
        label="Tech stack"
        state={state}
        defaultValue={data?.stack
          .map(({ label, tools }) => `${label} | ${tools.join(", ")}`)
          .join("\n")}
        hint="One group per line, written as Group | Tool, Tool."
      />
      <ContentText
        name="validation"
        label="Results or success criteria"
        state={state}
        defaultValue={data?.validation}
      />
    </>
  );
}

export function ServiceEditorFields({
  state,
  data,
}: {
  state: StudioActionState;
  data?: Extract<ContentEntry, { kind: "services" }>["data"];
}) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <StudioField
          name="shortTitle"
          label="Navigation label"
          state={state}
          defaultValue={data?.shortTitle}
          maxLength={60}
        />
        <ContentSelect
          name="group"
          label="Navigation group"
          state={state}
          defaultValue={data?.group ?? "development"}
          options={SERVICE_GROUPS}
        />
      </div>
      <StudioField
        name="menuDescription"
        label="Short description"
        state={state}
        defaultValue={data?.menuDescription}
        maxLength={120}
        multiline
      />
      <ContentText
        name="description"
        label="Service description"
        state={state}
        defaultValue={data?.description}
      />
      <ContentText
        name="capabilities"
        label="Capabilities"
        state={state}
        defaultValue={data?.capabilities.join("\n")}
        hint="One capability per line."
      />
    </>
  );
}

export function IndustryEditorFields({
  state,
  data,
}: {
  state: StudioActionState;
  data?: Extract<ContentEntry, { kind: "industries" }>["data"];
}) {
  const placementOptions = INDUSTRY_PLACEMENTS.map(
    (placement): [string, string] => [
      placement,
      {
        industry: "Industry grid",
        education: "Education website cards",
        featured: "Featured website card",
      }[placement],
    ],
  );

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <ContentSelect
          name="icon"
          label="Icon"
          state={state}
          defaultValue={data?.icon ?? "portfolio"}
          options={Object.keys(INDUSTRY_GLYPHS)}
        />
        <ContentSelect
          name="placement"
          label="Placement"
          state={state}
          defaultValue={data?.placement ?? "industry"}
          options={placementOptions}
        />
      </div>
      <ContentText
        name="description"
        label="Description"
        state={state}
        defaultValue={data?.description}
        hint="Shown on education and featured cards."
      />
    </>
  );
}

export function EditorField({
  children,
  name,
  state,
  label,
}: ContentInputProps & { children: ReactNode }) {
  const error = state.fields?.[name]?.[0];
  return (
    <Field data-invalid={Boolean(error)}>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      {children}
      {error ? <FieldError id={`${name}-error`}>{error}</FieldError> : null}
    </Field>
  );
}
