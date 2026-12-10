"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  FolderKanban,
  FilePenLine,
  Building2,
  Wrench,
  Images,
  Inbox,
  LayoutGrid,
  Orbit,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutGrid },
  {
    href: "/dashboard/content/case-studies",
    label: "Case Studies",
    icon: FilePenLine,
  },
  { href: "/dashboard/content/services", label: "Services", icon: Wrench },
  {
    href: "/dashboard/content/industries",
    label: "Industries",
    icon: Building2,
  },
  { href: "/dashboard/projects", label: "Studio pipeline", icon: FolderKanban },
  { href: "/dashboard/inquiries", label: "Inquiries", icon: Inbox },
  { href: "/dashboard/media", label: "Media library", icon: Images },
];

function AdminNavigation({ account }: { account?: ReactNode }) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  return (
    <Sidebar>
      <SidebarHeader className="px-4 py-5">
        <Link
          href="/dashboard"
          className="flex items-center gap-3"
          onClick={() => setOpenMobile(false)}
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-cta text-cta-foreground">
            <Orbit className="size-5" aria-hidden="true" />
          </span>
          <span className="text-sm font-extrabold">
            ZentoNest
            <span className="block text-xs font-medium opacity-70">
              Studio admin
            </span>
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="px-3">
        <SidebarMenu aria-label="Studio navigation">
          {links.map(({ href, icon: Icon, label }) => {
            const active =
              pathname === href ||
              (href !== "/dashboard" && pathname.startsWith(href + "/"));
            return (
              <SidebarMenuItem key={href}>
                <SidebarMenuButton
                  isActive={active}
                  render={
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpenMobile(false)}
                    />
                  }
                >
                  <Icon aria-hidden="true" />
                  {label}
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="gap-3 border-t px-4 py-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs font-semibold hover:underline"
        >
          View website <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
        {account}
      </SidebarFooter>
    </Sidebar>
  );
}

export function AdminShell({
  children,
  account,
}: {
  children: ReactNode;
  account?: ReactNode;
}) {
  return (
    <SidebarProvider>
      <AdminNavigation account={account} />
      <SidebarInset className="min-w-0">
        <header className="flex h-14 items-center gap-3 border-b px-4 sm:px-7">
          <SidebarTrigger />
          <span className="text-sm font-bold">Studio workspace</span>
        </header>
        <div className="mx-auto w-full max-w-6xl px-4 py-7 sm:px-7 sm:py-10">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
