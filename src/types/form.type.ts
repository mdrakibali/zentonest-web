import type { ComponentProps, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export type FormInputProps = Omit<ComponentProps<"input">, "size"> & {
  label?: string;
  error?: string;
  hint?: string;
  icon?: LucideIcon;
  rightSlot?: ReactNode;
};

export type FormSelectOption = {
  value: string;
  label: string;
};

export type FormSelectProps = {
  id: string;
  name: string;
  label: string;
  placeholder?: string;
  options: readonly FormSelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
};

export type FormTextareaProps = ComponentProps<"textarea"> & {
  label?: string;
  error?: string;
  hint?: string;
};

export type FormAlertProps = {
  variant?: "error" | "success";
  message?: string | null;
  actionLabel?: string;
  actionHref?: string;
};
