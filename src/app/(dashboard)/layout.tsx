import { LogOut } from "lucide-react";
import type { Metadata } from "next";
import { cookies } from "next/headers";

import { signOut } from "@/actions/admin-session.action";
import { AdminShell } from "@/components/dashboard/admin-shell";
import { Button } from "@/components/ui/button";
import { SIDEBAR_COOKIE_NAME } from "@/constants/navigation.constant";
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
  const sidebarOpen =
    (await cookies()).get(SIDEBAR_COOKIE_NAME)?.value !== "false";

  return (
    <AdminShell
      sidebarOpen={sidebarOpen}
      account={
        <form action={signOut}>
          <Button
            type="submit"
            variant="outline-dark"
            size="sm"
            aria-label="Sign out"
            title="Sign out"
            className="group-data-[collapsible=icon]:size-9 group-data-[collapsible=icon]:p-0"
          >
            <LogOut aria-hidden="true" />
            <span className="group-data-[collapsible=icon]:hidden">
              Sign out
            </span>
          </Button>
        </form>
      }
    >
      {children}
    </AdminShell>
  );
}
