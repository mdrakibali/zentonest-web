import { GitFork } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { HomeSectionHeading } from "@/components/main/home-section-heading";
import { FOOTER_NAVIGATION } from "@/constants/navigation.constant";

export function SiteFooter() {
  return (
    <footer className="bg-brand-surface text-brand-surface-foreground">
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-5 border-b border-brand-surface-border py-10 sm:py-14">
          <HomeSectionHeading
            id="footer-title"
            label="Project planning"
            title="Let’s build something together"
            variant="brand"
          />
        </div>

        <div className="grid gap-8 py-8 sm:grid-cols-[repeat(2,minmax(0,1fr))] sm:py-10 md:grid-cols-[minmax(0,2fr)_repeat(2,minmax(0,1fr))]">
          <div className="sm:col-span-2 md:col-span-1">
            <Link
              href="/"
              className="-ml-2 inline-flex rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-surface-accent"
            >
              <Image
                src="/images/zentonest-wordmark.webp"
                alt="ZentoNest home"
                width={144}
                height={48}
              />
            </Link>
            <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-brand-surface-muted">
              A software design and development studio for startups and growing
              teams.
            </p>
            <a
              href="https://github.com/mdrakibali/zentonest-web"
              aria-label="ZentoNest on GitHub"
              className="mt-3 inline-grid size-9 place-items-center rounded-full border border-brand-surface-border hover:text-brand-surface-accent focus-visible:outline-2 focus-visible:outline-brand-surface-accent"
            >
              <GitFork className="size-4" aria-hidden="true" />
            </a>
          </div>
          {FOOTER_NAVIGATION.map(({ label, links }) => (
            <nav key={label} aria-label={`Footer ${label.toLowerCase()}`}>
              <h3 className="text-sm font-bold">{label}</h3>
              <ul className="mt-2 grid gap-0.5">
                {links.map(({ href, label: linkLabel }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-flex min-h-8 items-center rounded-sm text-sm text-brand-surface-muted hover:text-brand-surface-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-surface-accent"
                    >
                      {linkLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className="border-t border-brand-surface-border py-5 text-xs text-brand-surface-muted">
          © {new Date().getUTCFullYear()} ZentoNest
        </p>
      </div>
    </footer>
  );
}
