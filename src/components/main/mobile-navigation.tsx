"use client";

import { ChevronDown, MenuIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { MAIN_NAVIGATION_LINKS } from "@/constants/navigation.constant";

import type { ServiceNavEntry } from "@/types/content.type";

export function MobileNavigation({
  services,
}: {
  services: ServiceNavEntry[];
}) {
  const pathname = usePathname();

  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            aria-label="Open navigation"
            size="icon"
            variant="ghost"
            className="text-brand-surface-foreground hover:bg-brand-surface-border hover:text-brand-surface-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-surface-accent lg:hidden"
          />
        }
      >
        <MenuIcon />
      </SheetTrigger>

      <SheetContent side="right" className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Navigation</SheetTitle>
          <SheetDescription className="sr-only">
            Browse the ZentoNest website.
          </SheetDescription>
        </SheetHeader>
        <nav aria-label="Mobile navigation" className="px-4 pb-4">
          <ul className="grid gap-1">
            <li>
              <details className="group/services">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-md px-3 text-sm font-medium hover:bg-cta hover:text-cta-foreground aria-[current=page]:bg-cta aria-[current=page]:text-cta-foreground focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                  Services
                  <ChevronDown
                    aria-hidden="true"
                    className="size-4 group-open/services:rotate-180"
                  />
                </summary>
                <ul className="ml-3 grid gap-1 border-s border-border pl-2">
                  <li>
                    <SheetClose
                      nativeButton={false}
                      render={
                        <Link
                          href="/services"
                          aria-current={
                            pathname === "/services" ? "page" : undefined
                          }
                          className="block rounded-md px-2 py-2 text-sm font-medium text-link hover:bg-cta hover:text-cta-foreground aria-[current=page]:bg-cta aria-[current=page]:text-cta-foreground"
                        />
                      }
                    >
                      All services
                    </SheetClose>
                  </li>
                  {services.map(({ slug, shortTitle }) => (
                    <li key={slug}>
                      <SheetClose
                        nativeButton={false}
                        render={
                          <Link
                            href={`/services/${slug}`}
                            aria-current={
                              pathname === `/services/${slug}`
                                ? "page"
                                : undefined
                            }
                            className="block rounded-md px-2 py-2 text-sm hover:bg-cta hover:text-cta-foreground aria-[current=page]:bg-cta aria-[current=page]:text-cta-foreground"
                          />
                        }
                      >
                        {shortTitle}
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
            {MAIN_NAVIGATION_LINKS.map(({ href, label }) => (
              <li key={href}>
                <SheetClose
                  nativeButton={false}
                  render={
                    <Link
                      href={href}
                      aria-current={pathname === href ? "page" : undefined}
                      className="flex min-h-11 items-center rounded-md px-3 text-sm font-medium hover:bg-cta hover:text-cta-foreground aria-[current=page]:bg-cta aria-[current=page]:text-cta-foreground focus-visible:outline-2 focus-visible:outline-ring"
                    />
                  }
                >
                  {label}
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
