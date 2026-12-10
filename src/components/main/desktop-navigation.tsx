"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { ServiceMenu } from "@/components/main/service-menu";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { MAIN_NAVIGATION_LINKS } from "@/constants/navigation.constant";
import { cn } from "@/lib/utils";

import type { ServiceNavEntry } from "@/types/content.type";

export function DesktopNavigation({
  services,
}: {
  services: ServiceNavEntry[];
}) {
  const pathname = usePathname();

  return (
    <NavigationMenu
      aria-label="Main navigation"
      align="center"
      anchor={() => document.getElementById("site-header-container")}
      className="hidden lg:flex"
      positionerClassName="hidden lg:block"
    >
      <NavigationMenuList className="gap-0.5 xl:gap-2">
        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={cn(
              "cursor-pointer text-brand-surface-foreground hover:bg-brand-surface-accent hover:text-cta-foreground focus:bg-brand-surface-accent focus:text-cta-foreground data-popup-open:bg-brand-surface-accent data-popup-open:text-cta-foreground data-popup-open:hover:bg-brand-surface-accent data-open:bg-brand-surface-accent data-open:text-cta-foreground data-open:hover:bg-brand-surface-accent data-open:focus:bg-brand-surface-accent focus-visible:outline-brand-surface-accent",
              (pathname === "/services" ||
                pathname?.startsWith("/services/")) &&
                "bg-brand-surface-accent text-cta-foreground",
            )}
          >
            Services
          </NavigationMenuTrigger>
          <NavigationMenuContent className="p-0 motion-reduce:animate-none motion-reduce:transition-none">
            <ServiceMenu entries={services} />
          </NavigationMenuContent>
        </NavigationMenuItem>
        {MAIN_NAVIGATION_LINKS.map(({ href, label }) => (
          <NavigationMenuItem key={href}>
            <NavigationMenuLink
              render={
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                />
              }
              className={cn(
                "h-9 px-2.5 font-medium whitespace-nowrap text-brand-surface-foreground hover:bg-brand-surface-accent hover:text-cta-foreground focus:bg-brand-surface-accent focus:text-cta-foreground focus-visible:outline-brand-surface-accent",
                (pathname === href || pathname?.startsWith(`${href}/`)) &&
                  "bg-brand-surface-accent text-cta-foreground",
              )}
            >
              {label}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
