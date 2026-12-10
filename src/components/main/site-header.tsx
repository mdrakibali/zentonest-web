import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { MobileNavigation } from "@/components/main/mobile-navigation";
import { LinkButton } from "@/components/ui/button";

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/#studio", label: "Studio" },
  { href: "/#about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-brand-surface-border/60 bg-brand-surface text-brand-surface-foreground">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-5 md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-surface-accent md:justify-self-start"
        >
          <Image
            src="/images/zentonest-wordmark.webp"
            alt="ZentoNest home"
            width={144}
            height={48}
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navigationLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={href === "/" ? "page" : undefined}
                  className="inline-flex min-h-10 items-center rounded-md text-sm font-semibold text-brand-surface-muted transition-colors hover:text-brand-surface-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-surface-accent aria-[current=page]:text-brand-surface-accent"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <LinkButton
          href="/#services"
          variant="cta"
          size="sm"
          className="hidden h-9 rounded-full px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-surface-accent md:inline-flex md:justify-self-end"
        >
          Explore services
          <ArrowUpRightIcon data-icon="inline-end" />
        </LinkButton>

        <MobileNavigation links={navigationLinks} />
      </div>
    </header>
  );
}
