import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { FormAlert } from "@/components/shared/common/form-alert";
import { FormInput } from "@/components/shared/common/form-input";
import { FormSelect } from "@/components/shared/common/form-select";
import { FormTextarea } from "@/components/shared/common/form-textarea";
import type { StudioActionState } from "@/types/studio.type";

type StudioFieldProps = {
  name: string;
  label: string;
  state: StudioActionState;
  defaultValue?: string;
  maxLength: number;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  icon?: LucideIcon;
  type?: "email" | "text";
  multiline?: boolean;
  hint?: string;
};

export function StudioField({
  name,
  label,
  state,
  defaultValue,
  maxLength,
  required,
  disabled,
  placeholder,
  icon,
  type,
  multiline,
  hint,
}: StudioFieldProps) {
  const attributes = {
    name,
    label,
    defaultValue: state.inputs?.[name] ?? defaultValue ?? "",
    maxLength,
    required,
    disabled,
    placeholder,
    error: state.errors?.[name],
    hint,
  };

  return multiline ? (
    <FormTextarea {...attributes} rows={5} />
  ) : (
    <FormInput {...attributes} type={type} icon={icon} />
  );
}

export function StudioStatusField({
  statuses,
  value,
  disabled,
}: {
  statuses: readonly string[];
  value: string;
  disabled?: boolean;
}) {
  return (
    <FormSelect
      key={value}
      id="status"
      name="status"
      label="Status"
      defaultValue={value}
      disabled={disabled}
      required
      options={statuses.map((status) => ({
        value: status,
        label: status.charAt(0).toUpperCase() + status.slice(1),
      }))}
    />
  );
}

export function StudioFeedback({ state }: { state: StudioActionState }) {
  if (!state.message) {
    return null;
  }

  return (
    <FormAlert
      variant={state.success ? "success" : "error"}
      message={state.message}
    />
  );
}

export function StudioFormActions({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-2">{children}</div>;
}
