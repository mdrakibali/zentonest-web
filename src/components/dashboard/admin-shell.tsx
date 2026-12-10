"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Building2,
  FilePenLine,
  FolderKanban,
  Images,
  Inbox,
  LayoutGrid,
  Wrench,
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

const contentLinks = [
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
];

const workspaceLinks = [
  { href: "/dashboard/inquiries", label: "Inquiries", icon: Inbox },
  { href: "/dashboard/media", label: "Media Library", icon: Images },
];

const overview = { href: "/dashboard", label: "Overview", icon: LayoutGrid };
const pipeline = {
  href: "/dashboard/projects",
  label: "Studio Pipeline",
  icon: FolderKanban,
};

function isCurrentSection(pathname: string, href: string) {
  return (
    pathname === href ||
    (href !== overview.href && pathname.startsWith(`${href}/`))
  );
}

function AdminNavigation({
  account,
  pathname,
}: {
  account?: ReactNode;
  pathname: string;
}) {
  const { setOpenMobile } = useSidebar();

  const sections = [
    { links: [overview], label: undefined },
    { links: contentLinks, label: "Website content" },
    { links: workspaceLinks, label: "Studio tools" },
  ];

  return (
    <Sidebar className="border-brand-surface-border">
      <SidebarHeader className="px-5 py-5">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sidebar-ring"
          onClick={() => setOpenMobile(false)}
        >
          <Image
            src="/images/sub-logo.png"
            alt=""
            width={42}
            height={42}
            className="size-10 shrink-0 rounded-lg border border-brand-surface-border"
          />
          <span className="text-sm font-bold">
            ZentoNest
            <span className="block text-xs font-medium text-brand-surface-muted">
              Studio admin
            </span>
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="px-3 pb-5">
        <nav aria-label="Admin navigation" className="flex flex-col gap-5">
          {sections.map(({ links, label }) => (
            <div
              key={label ?? overview.label}
              className="flex flex-col gap-1.5"
            >
              {label ? (
                <p className="px-3 text-xs font-semibold text-brand-surface-muted">
                  {label}
                </p>
              ) : null}
              <SidebarMenu className="gap-1">
                {links.map(({ href, icon: Icon, label }) => {
                  const active = isCurrentSection(pathname, href);
                  return (
                    <SidebarMenuItem key={href}>
                      <SidebarMenuButton
                        size="lg"
                        className="gap-3 rounded-lg px-3"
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
                        <span>{label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </div>
          ))}
        </nav>
      </SidebarContent>
      <SidebarFooter className="gap-2 border-t border-brand-surface-border px-4 py-4">
        <Link
          href="/"
          className="flex h-9 w-fit items-center gap-2 rounded-md px-2 text-sm font-medium text-brand-surface-muted hover:text-brand-surface-foreground focus-visible:outline-2 focus-visible:outline-sidebar-ring"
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
  const pathname = usePathname();
  const section = [...contentLinks, ...workspaceLinks, pipeline, overview].find(
    ({ href }) => isCurrentSection(pathname, href),
  );
  return (
    <SidebarProvider>
      <AdminNavigation account={account} pathname={pathname} />
      <SidebarInset className="min-w-0 bg-muted">
        <header className="flex h-15 items-center gap-3 border-b bg-background px-4 sm:px-7">
          <SidebarTrigger />
          <div className="flex min-w-0 items-center gap-2 text-sm">
            <span className="text-muted-foreground">Studio</span>
            <span className="text-muted-foreground" aria-hidden="true">
              /
            </span>
            <span className="truncate font-semibold">
              {section?.label ?? "Dashboard"}
            </span>
          </div>
        </header>
        <div className="mx-auto w-full max-w-7xl px-4 py-7 sm:px-8 sm:py-9">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
