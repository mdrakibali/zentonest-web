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

export function DesktopNavigation() {
  const pathname = usePathname();

  return (
    <NavigationMenu
      aria-label="Main navigation"
      align="center"
      className="hidden lg:flex"
    >
      <NavigationMenuList className="gap-0.5 xl:gap-2">
        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={cn(
              "text-brand-surface-foreground hover:bg-brand-surface-border focus:bg-brand-surface-border data-popup-open:bg-brand-surface-border data-popup-open:hover:bg-brand-surface-border data-open:bg-brand-surface-border data-open:hover:bg-brand-surface-border data-open:focus:bg-brand-surface-border focus-visible:outline-brand-surface-accent",
              pathname?.startsWith("/services") && "text-brand-surface-accent",
            )}
          >
            Services
          </NavigationMenuTrigger>
          <NavigationMenuContent className="p-0 motion-reduce:animate-none motion-reduce:transition-none">
            <ServiceMenu />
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
                "h-9 px-2.5 font-medium whitespace-nowrap text-brand-surface-foreground hover:bg-brand-surface-border focus:bg-brand-surface-border focus-visible:outline-brand-surface-accent",
                (pathname === href || pathname?.startsWith(`${href}/`)) &&
                  "text-brand-surface-accent",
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
