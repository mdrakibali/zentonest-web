import Image from "next/image";
import Link from "next/link";

import { HomeSectionHeading } from "@/components/main/home-section-heading";
import {
  RevealStagger,
  RevealStaggerItem,
} from "@/components/main/scroll-motion";
import { SocialLinks } from "@/components/main/social-links";
import { FOOTER_NAVIGATION } from "@/constants/navigation.constant";
import { getSiteSettings } from "@/services/site-settings";

export async function SiteFooter() {
  const settings = await getSiteSettings();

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

        <RevealStagger
          stagger={0.08}
          className="grid gap-8 py-8 sm:grid-cols-[repeat(2,minmax(0,1fr))] sm:py-10 md:grid-cols-[minmax(0,2fr)_repeat(2,minmax(0,1fr))]"
        >
          <RevealStaggerItem className="sm:col-span-2 md:col-span-1">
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
            <SocialLinks urls={settings} />
          </RevealStaggerItem>
          {FOOTER_NAVIGATION.map(({ label, links }) => (
            <RevealStaggerItem key={label}>
              <nav aria-label={`Footer ${label.toLowerCase()}`}>
                <h3 className="text-sm font-bold">{label}</h3>
                <ul className="mt-2 grid gap-0.5">
                  {links.map(({ href, label: linkLabel }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="inline-flex min-h-8 items-center rounded-sm text-sm text-brand-surface-muted transition-colors hover:text-brand-surface-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-surface-accent"
                      >
                        {linkLabel}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </RevealStaggerItem>
          ))}
        </RevealStagger>

        <p className="border-t border-brand-surface-border py-5 text-xs text-brand-surface-muted">
          © {new Date().getUTCFullYear()} ZentoNest
        </p>
      </div>
    </footer>
  );
}
