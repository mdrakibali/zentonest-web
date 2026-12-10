import Image from "next/image";
import Link from "next/link";

import { HomeSectionHeading } from "@/components/main/home-section-heading";


import type { ServiceNavEntry } from "@/types/content.type";

export function HomeHero({ services }: { services: ServiceNavEntry[] }) {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate bg-background pb-10 text-brand-surface-foreground sm:pb-14"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 bottom-20 -z-10 bg-brand-surface sm:bottom-32 lg:bottom-40"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <div className="flex flex-col items-center px-1 pt-12 pb-10 text-center sm:pt-16 sm:pb-12 lg:pt-20">
          <HomeSectionHeading
            id="hero-title"
            label="Software design & development studio"
            title={
              <>
                We design and build{" "}
                <span className="block text-brand-surface-accent">
                  websites, apps & software.
                </span>
              </>
            }
            description="ZentoNest helps startups and growing teams take digital products from the first prototype to launch and keep them running afterward."
            variant="hero"
          />

          <ul
            aria-label="Services"
            className="mt-6 flex max-w-3xl flex-wrap justify-center gap-2"
          >
            {services.map(({ id, shortTitle }) => (
              <li key={id}>
                <Link
                  href={`#${id}`}
                  className="inline-flex min-h-8 items-center rounded-full border border-brand-surface-border px-3 py-1.5 text-xs font-medium transition-colors hover:border-brand-surface-accent hover:text-brand-surface-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-surface-accent sm:px-4"
                >
                  {shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div
          id="studio"
          className="relative aspect-[4/3] scroll-mt-4 overflow-hidden rounded-2xl bg-brand-surface ring-1 ring-brand-surface-border/60 sm:aspect-[21/10]"
        >
          <Image
            src="/images/studio-hero.webp"
            alt="Two designers collaborating at a monitor in a studio"
            fill
            sizes="(min-width: 1152px) 1112px, (min-width: 640px) calc(100vw - 40px), calc(100vw - 32px)"
            preload
            className="object-cover object-[65%_50%] sm:object-center"
          />
        </div>
      </div>
    </section>
  );
}
