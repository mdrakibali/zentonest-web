"use client";

import Link from "next/link";
import { useState } from "react";

import { ServiceMark } from "@/components/main/service-mark";

import { MarqueeTrack } from "@/lib/marquee";
import { cn } from "@/lib/utils";

import type { ServiceNavEntry } from "@/types/content.type";

const serviceLinkClass =
  "inline-flex min-h-8 shrink-0 items-center gap-2.5 rounded-sm text-xs font-bold whitespace-nowrap hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta-foreground sm:text-sm";

export function ServiceMarquee({ services }: { services: ServiceNavEntry[] }) {
  const [isReady, setIsReady] = useState(false);

  return (
    <nav
      aria-label="ZentoNest services"
      className="group/services-marquee flex items-center bg-cta text-cta-foreground"
    >
      <div className="min-w-0 flex-1">
        <div
          className={
            isReady
              ? "motion-safe:sr-only motion-safe:focus-within:not-sr-only"
              : undefined
          }
        >
          <ul className="mx-auto flex max-w-6xl gap-7 no-scrollbar overflow-x-auto px-4 py-2 sm:px-5 lg:justify-between">
            {services.map(({ id, slug, shortTitle }) => (
              <li key={id} className="shrink-0">
                <Link href={`/services/${slug}`} className={serviceLinkClass}>
                  <ServiceMark />
                  {shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div
          aria-hidden="true"
          className="motion-reduce:hidden group-has-[ul:focus-within]/services-marquee:hidden"
        >
          <MarqueeTrack
            autoFill
            onMount={() => setIsReady(true)}
            pauseOnHover
            speed={32}
            className="py-2"
          >
            {services.map(({ id, slug, shortTitle }) => (
              <Link
                key={id}
                href={`/services/${slug}`}
                className={cn(serviceLinkClass, "mx-4 sm:mx-5")}
                onMouseDown={(event) => event.preventDefault()}
                tabIndex={-1}
              >
                <ServiceMark />
                {shortTitle}
              </Link>
            ))}
          </MarqueeTrack>
        </div>
      </div>
    </nav>
  );
}
