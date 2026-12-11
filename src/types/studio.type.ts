export type StudioActionState<
  TInputs extends Record<string, string> = Record<string, string>,
> = {
  success: boolean;
  message?: string;
  errors?: Partial<Record<keyof TInputs, string[] | string>>;
  inputs?: Partial<TInputs>;
  timestamp?: number;
};

export type AdminLoginInputs = {
  email: string;
  password: string;
};

export type ForgotPasswordInputs = {
  email: string;
};

export type ResetPasswordInputs = {
  password: string;
  confirmation: string;
};

export type InquiryInputs = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ProjectInputs = {
  name: string;
  client: string;
  description: string;
  status: string;
};
