import type { Metadata } from "next";

import { signOut } from "@/actions/admin-session.action";
import { AdminShell } from "@/components/dashboard/admin-shell";
import { Button } from "@/components/ui/button";
import { requireAdmin } from "@/services/admin-session";
import type { DashboardLayoutProps } from "@/types/layout.type";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Studio admin",
  robots: { index: false, follow: false },
};

export default async function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  await requireAdmin();
  return (
    <AdminShell
      account={
        <form action={signOut}>
          <Button type="submit" variant="outline-dark" size="sm">
            Sign out
          </Button>
        </form>
      }
    >
      {children}
    </AdminShell>
  );
}
