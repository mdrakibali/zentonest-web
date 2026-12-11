"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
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
import { MOTION_SPRING } from "@/constants/motion.constant";
import { MAIN_NAVIGATION_LINKS } from "@/constants/navigation.constant";
import { cn } from "@/lib/utils";

import type { ServiceNavEntry } from "@/types/content.type";

const headerNavItemClass =
  "relative h-9 rounded-md bg-transparent! px-3 text-sm font-medium whitespace-nowrap text-brand-surface-foreground/85 transition-colors hover:bg-transparent! hover:text-brand-surface-accent focus:bg-transparent! focus:text-brand-surface-accent data-active:bg-transparent! data-active:hover:bg-transparent! data-active:focus:bg-transparent! focus-visible:outline-brand-surface-accent after:pointer-events-none after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-brand-surface-accent hover:after:scale-x-100 motion-safe:after:transition-transform motion-safe:after:duration-200";

function NavActiveIndicator() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <m.span
      aria-hidden="true"
      layoutId={shouldReduceMotion ? undefined : "desktop-nav-active-bar"}
      transition={MOTION_SPRING}
      className="pointer-events-none absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-brand-surface-accent"
    />
  );
}

export function DesktopNavigation({
  services,
}: {
  services: ServiceNavEntry[];
}) {
  const pathname = usePathname();
  const isServicesActive =
    pathname === "/services" || pathname?.startsWith("/services/");

  return (
    <NavigationMenu
      aria-label="Main navigation"
      align="center"
      anchor={() => document.getElementById("site-header-container")}
      className="hidden lg:flex"
      positionerClassName="hidden lg:block"
    >
      <NavigationMenuList className="gap-1 xl:gap-2">
        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={cn(
              headerNavItemClass,
              "cursor-pointer data-popup-open:bg-transparent! data-popup-open:text-brand-surface-accent data-popup-open:hover:bg-transparent! data-popup-open:focus:bg-transparent! data-popup-open:after:scale-x-100 data-open:bg-transparent! data-open:text-brand-surface-accent data-open:hover:bg-transparent! data-open:focus:bg-transparent! data-open:after:scale-x-100",
              isServicesActive &&
                "font-semibold text-brand-surface-accent after:opacity-0",
            )}
          >
            <span>Services</span>
            {isServicesActive ? <NavActiveIndicator /> : null}
          </NavigationMenuTrigger>
          <NavigationMenuContent className="p-0 motion-reduce:animate-none motion-reduce:transition-none">
            <ServiceMenu entries={services} />
          </NavigationMenuContent>
        </NavigationMenuItem>
        {MAIN_NAVIGATION_LINKS.map(({ href, label }) => {
          const isActive =
            pathname === href || pathname?.startsWith(`${href}/`);

          return (
            <NavigationMenuItem key={href}>
              <NavigationMenuLink
                render={
                  <Link
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                  />
                }
                className={cn(
                  headerNavItemClass,
                  isActive &&
                    "font-semibold text-brand-surface-accent after:opacity-0",
                )}
              >
                <span>{label}</span>
                {isActive ? <NavActiveIndicator /> : null}
              </NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
