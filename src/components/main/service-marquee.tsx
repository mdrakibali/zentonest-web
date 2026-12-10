"use client";

import Link from "next/link";
import { useState } from "react";
import Marquee from "react-fast-marquee";

import { SERVICES } from "@/constants/services.constant";
import { cn } from "@/lib/utils";

// vinext SSR can wrap the package's CommonJS default export.
const MarqueeTrack =
  "default" in Marquee ? (Marquee.default as typeof Marquee) : Marquee;

const serviceLinkClass =
  "inline-flex min-h-8 shrink-0 items-center gap-2.5 rounded-sm text-xs font-bold whitespace-nowrap hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta-foreground sm:text-sm";

function ServiceMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="size-3.5 shrink-0"
    >
      <path
        d="M12 3.5v17M4.64 7.75l14.72 8.5M4.64 16.25l14.72-8.5"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ServiceMarquee() {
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
          <ul className="mx-auto flex max-w-6xl gap-7 overflow-x-auto px-4 py-2 sm:px-5 lg:justify-between">
            {SERVICES.map(({ id, shortTitle }) => (
              <li key={id} className="shrink-0">
                <Link href={`#${id}`} className={serviceLinkClass}>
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
            {SERVICES.map(({ id, shortTitle }) => (
              <Link
                key={id}
                href={`#${id}`}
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
