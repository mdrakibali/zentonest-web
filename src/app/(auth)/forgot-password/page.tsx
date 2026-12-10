import type { Metadata } from "next";

import { AdminAuthCard } from "@/components/auth/admin-auth-card";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot password",
  robots: { index: false, follow: false },
};

export default function ForgotPasswordPage() {
  return (
    <AdminAuthCard
      title="Forgot password?"
      description="Enter your studio email address to request a reset link."
      backHref="/login"
      backLabel="Back to sign-in"
    >
      <ForgotPasswordForm />
    </AdminAuthCard>
  );
}
