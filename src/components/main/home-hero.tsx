import Image from "next/image";
import Link from "next/link";

import { SERVICES } from "@/constants/services.constant";

export function HomeHero() {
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
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-brand-surface-muted sm:text-sm">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-brand-surface-accent"
            />
            Software design & development studio
          </p>

          <h1
            id="hero-title"
            className="mt-4 max-w-4xl text-[clamp(2.25rem,5.8vw,4.75rem)] leading-[1.02] font-extrabold tracking-[-0.06em] text-balance"
          >
            We design and build{" "}
            <span className="block text-brand-surface-accent">
              websites, apps & software.
            </span>
          </h1>

          <p className="mt-5 max-w-[53ch] text-sm leading-relaxed text-pretty text-brand-surface-muted sm:text-base">
            ZentoNest helps startups and growing teams take digital products
            from the first prototype to launch and keep them running afterward.
          </p>

          <ul
            aria-label="Services"
            className="mt-6 flex max-w-3xl flex-wrap justify-center gap-2"
          >
            {SERVICES.map(({ id, shortTitle }) => (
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
