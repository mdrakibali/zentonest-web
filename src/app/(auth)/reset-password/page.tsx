import type { Metadata } from "next";

import { AdminAuthCard } from "@/components/auth/admin-auth-card";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = {
  title: "Reset password",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function ResetPasswordPage() {
  return (
    <AdminAuthCard
      badge="New Credentials"
      title="Reset your password"
      description="Choose a strong new password for your studio admin account."
      backHref="/login"
      backLabel="Back to sign-in"
    >
      <ResetPasswordForm />
    </AdminAuthCard>
  );
}
