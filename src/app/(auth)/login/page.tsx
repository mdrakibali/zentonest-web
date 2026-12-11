import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { AdminAuthCard } from "@/components/auth/admin-auth-card";
import { AdminLoginForm } from "@/components/auth/admin-login-form";
import { hasAdminSession } from "@/services/admin-session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Studio sign-in",
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ reset?: string | string[] }>;
}) {
  if (await hasAdminSession()) redirect("/dashboard");
  const passwordChanged = (await searchParams).reset === "success";

  return (
    <AdminAuthCard
      badge="Admin Workspace"
      title="Studio sign-in"
      description="Sign in to manage the ZentoNest workspace."
      backHref="/"
      backLabel="Back to website"
    >
      <AdminLoginForm passwordChanged={passwordChanged} />
    </AdminAuthCard>
  );
}
