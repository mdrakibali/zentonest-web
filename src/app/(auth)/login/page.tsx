import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Orbit } from "lucide-react";

import { AdminLoginForm } from "@/components/auth/admin-login-form";
import { LinkButton } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { hasAdminSession } from "@/services/admin-session";

export const metadata: Metadata = {
  title: "Studio sign-in",
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  if (await hasAdminSession()) redirect("/dashboard");

  return (
    <main className="grid min-h-svh place-items-center bg-brand-surface px-4 py-10">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <span className="mb-2 grid size-10 place-items-center rounded-xl bg-cta text-cta-foreground">
            <Orbit className="size-5" aria-hidden="true" />
          </span>
          <CardTitle>
            <h1 className="text-2xl font-extrabold tracking-tight">
              Studio sign-in
            </h1>
          </CardTitle>
          <CardDescription>
            Sign in to manage the ZentoNest workspace.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AdminLoginForm />
          <LinkButton href="/" variant="link" className="mt-4 px-0">
            Back to website
          </LinkButton>
        </CardContent>
      </Card>
    </main>
  );
}
