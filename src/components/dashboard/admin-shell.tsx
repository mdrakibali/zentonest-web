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
  Inbox,
  LayoutGrid,
  Wrench,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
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
  const { isMobile, state, toggleSidebar, setOpenMobile } = useSidebar();
  const isCollapsed = !isMobile && state === "collapsed";

  const sections = [
    { links: [overview], label: undefined },
    { links: contentLinks, label: "Website content" },
    { links: workspaceLinks, label: "Studio tools" },
  ];

  return (
    <Sidebar collapsible="icon" className="border-brand-surface-border">
      <SidebarHeader className="flex-row items-center justify-between gap-2 px-4 py-5 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2">
        {isCollapsed ? (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Expand sidebar"
            title="Expand sidebar"
            aria-expanded={false}
            onClick={toggleSidebar}
            className="hover:bg-brand-surface-border focus-visible:ring-sidebar-ring"
          >
            <StudioLogo />
          </Button>
        ) : (
          <>
            <Link
              href="/dashboard"
              className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sidebar-ring"
              onNavigate={() => setOpenMobile(false)}
            >
              <StudioLogo />
              <span className="min-w-0 text-sm font-bold">
                ZentoNest
                <span className="block text-xs font-medium text-brand-surface-muted">
                  Studio admin
                </span>
              </span>
            </Link>
            <SidebarTrigger
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="hidden text-brand-surface-foreground hover:bg-brand-surface-border hover:text-brand-surface-foreground focus-visible:ring-sidebar-ring aria-expanded:bg-transparent aria-expanded:hover:bg-brand-surface-border md:inline-flex"
            />
            <Button
              type="button"
              aria-label="Close sidebar"
              variant="ghost"
              size="icon-sm"
              onClick={() => setOpenMobile(false)}
              className="hover:bg-brand-surface-border hover:text-brand-surface-foreground focus-visible:ring-sidebar-ring md:hidden"
            >
              <X aria-hidden="true" />
            </Button>
          </>
        )}
      </SidebarHeader>
      <SidebarContent className="px-3 pb-5 group-data-[collapsible=icon]:px-2">
        <nav
          aria-label="Admin navigation"
          className="flex flex-col gap-5 group-data-[collapsible=icon]:gap-2"
        >
          {sections.map(({ links, label }) => (
            <div
              key={label ?? overview.label}
              className="flex flex-col gap-1.5"
            >
              {label ? (
                <p className="px-3 text-xs font-semibold text-brand-surface-muted group-data-[collapsible=icon]:hidden">
                  {label}
                </p>
              ) : null}
              <SidebarMenu className="gap-1 group-data-[collapsible=icon]:items-center">
                {links.map(({ href, icon: Icon, label }) => {
                  const active = isCurrentSection(pathname, href);
                  return (
                    <SidebarMenuItem key={href}>
                      <SidebarMenuButton
                        size="lg"
                        className="gap-3 rounded-lg px-3"
                        tooltip={label}
                        isActive={active}
                        render={
                          <Link
                            href={href}
                            aria-current={active ? "page" : undefined}
                            aria-label={label}
                            onNavigate={() => setOpenMobile(false)}
                          />
                        }
                      >
                        <Icon aria-hidden="true" />
                        <span className="group-data-[collapsible=icon]:hidden">
                          {label}
                        </span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </div>
          ))}
        </nav>
      </SidebarContent>
      <SidebarFooter className="gap-2 border-t border-brand-surface-border px-4 py-4 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-2">
        <Link
          href="/"
          aria-label="View website"
          title="View website"
          className="flex h-9 w-fit items-center gap-2 rounded-md px-2 text-sm font-medium text-brand-surface-muted hover:text-brand-surface-foreground focus-visible:outline-2 focus-visible:outline-sidebar-ring group-data-[collapsible=icon]:size-9 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
        >
          <span className="group-data-[collapsible=icon]:hidden">
            View website
          </span>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
        {account}
      </SidebarFooter>
    </Sidebar>
  );
}

function StudioLogo() {
  return (
    <Image
      src="/images/sub-logo.png"
      alt=""
      width={40}
      height={40}
      className="size-10 shrink-0 rounded-lg border border-brand-surface-border group-data-[collapsible=icon]:size-9"
    />
  );
}

export function AdminShell({
  children,
  account,
  sidebarOpen,
}: {
  children: ReactNode;
  account?: ReactNode;
  sidebarOpen: boolean;
}) {
  const pathname = usePathname();
  const section = [...contentLinks, ...workspaceLinks, pipeline, overview].find(
    ({ href }) => isCurrentSection(pathname, href),
  );
  return (
    <SidebarProvider defaultOpen={sidebarOpen}>
      <AdminNavigation account={account} pathname={pathname} />
      <SidebarInset className="min-w-0 bg-muted">
        <header className="flex h-15 items-center gap-3 border-b bg-background px-4 sm:px-7">
          <SidebarTrigger aria-label="Open sidebar" className="md:hidden" />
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
