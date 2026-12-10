"use client";

import { MenuIcon } from "lucide-react";
import Link from "next/link";

import { Button, LinkButton } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type MobileNavigationProps = {
  links: readonly { href: string; label: string }[];
};

export function MobileNavigation({ links }: MobileNavigationProps) {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            aria-label="Open navigation"
            size="icon"
            variant="ghost"
            className="text-brand-surface-foreground hover:bg-brand-surface-border hover:text-brand-surface-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-surface-accent md:hidden"
          />
        }
      >
        <MenuIcon />
      </SheetTrigger>

      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Navigation</SheetTitle>
          <SheetDescription className="sr-only">
            Browse the ZentoNest website.
          </SheetDescription>
        </SheetHeader>
        <nav aria-label="Mobile navigation" className="px-4">
          <ul className="grid gap-1">
            {links.map(({ href, label }) => (
              <li key={href}>
                <SheetClose
                  nativeButton={false}
                  render={
                    <Link
                      href={href}
                      aria-current={href === "/" ? "page" : undefined}
                      className="flex min-h-11 items-center rounded-md px-3 font-semibold hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
                    />
                  }
                >
                  {label}
                </SheetClose>
              </li>
            ))}
            <li className="mt-2">
              <SheetClose
                nativeButton={false}
                render={<LinkButton href="/#services" variant="cta" />}
              >
                Explore services
              </SheetClose>
            </li>
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
