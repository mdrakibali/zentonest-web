"use client";

import { ArrowRight, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";
import { SERVICE_NAVIGATION_FILTERS } from "@/constants/navigation.constant";
import {
  SERVICE_FILTER_ICONS,
  SERVICE_MENU_ICONS,
} from "@/constants/service-menu.constant";

import type { ServiceNavEntry } from "@/types/content.type";

type ServiceFilter = (typeof SERVICE_NAVIGATION_FILTERS)[number]["id"];

export function ServiceMenu({ entries }: { entries: ServiceNavEntry[] }) {
  const [filter, setFilter] = useState<ServiceFilter>("all");
  const services =
    filter === "all"
      ? entries
      : entries.filter(({ group }) => group === filter);
  const filterLabel = SERVICE_NAVIGATION_FILTERS.find(
    ({ id }) => id === filter,
  )?.label;

  return (
    <div className="grid w-[min(calc(var(--container-6xl)-2.5rem),calc(100vw-2.5rem))] grid-cols-[1.55fr_1fr] max-h-[min(42rem,calc(100dvh-6rem))] gap-4 overflow-y-auto overscroll-contain rounded-xl p-4 xl:gap-6 xl:p-5">
      <div className="min-w-0">
        <div
          role="group"
          aria-label="Filter services"
          className="mb-4 grid grid-cols-4 gap-2"
        >
          {SERVICE_NAVIGATION_FILTERS.map(({ id, label }) => {
            const Icon = SERVICE_FILTER_ICONS[id];
            return (
              <Button
                key={id}
                type="button"
                size="sm"
                variant="outline"
                aria-controls="navigation-service-list"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
                className="group h-12 justify-start gap-2 rounded-xl px-2 aria-pressed:border-ring/30 aria-pressed:bg-cta/25 aria-pressed:text-heading"
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-secondary text-link group-aria-pressed:bg-cta group-aria-pressed:text-cta-foreground">
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                {label}
              </Button>
            );
          })}
        </div>
        <p role="status" className="sr-only">
          Showing {services.length} services for {filterLabel}.
        </p>
        <ul id="navigation-service-list" className="grid gap-2">
          {services.map(({ id, slug, shortTitle, menuDescription }) => {
            const Icon =
              SERVICE_MENU_ICONS[slug as keyof typeof SERVICE_MENU_ICONS] ??
              SERVICE_FILTER_ICONS.all;
            return (
              <li key={id}>
                <NavigationMenuLink
                  render={<Link href={`/services/${slug}`} />}
                  className="group grid min-h-17 grid-cols-[auto_1fr_auto] items-center gap-3 border border-border px-3 py-2.5 in-data-[slot=navigation-menu-content]:rounded-xl hover:border-link/40 hover:bg-secondary focus-visible:border-ring"
                >
                  <span className="grid size-10 place-items-center rounded-xl border border-link/20 bg-secondary text-link group-hover:bg-cta/30">
                    <Icon
                      aria-hidden="true"
                      className="size-5"
                      strokeWidth={2.3}
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.9375rem] font-bold">
                      {shortTitle}
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                      {menuDescription}
                    </span>
                  </span>
                  <ChevronRight
                    aria-hidden="true"
                    className="size-4 text-link motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                  />
                </NavigationMenuLink>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="flex min-w-0 flex-col items-start gap-3 rounded-xl border border-border bg-card p-4">
        <p className="text-base font-bold text-heading">
          Design through delivery
        </p>
        <p className="text-xs leading-relaxed text-muted-foreground">
          See how we design, build, and support websites, mobile apps, and
          software.
        </p>
        <div className="relative mt-auto aspect-[16/10] w-full overflow-hidden rounded-lg">
          <Image
            src="/images/about-studio.webp"
            alt=""
            fill
            sizes="(min-width: 1152px) 420px, 38vw"
            className="object-cover"
          />
        </div>
        <NavigationMenuLink
          render={<Link href="/services" />}
          className="inline-flex gap-1.5 border border-transparent px-1 font-semibold text-link focus-visible:border-ring"
        >
          View all services
          <ArrowRight aria-hidden="true" className="size-4" />
        </NavigationMenuLink>
      </div>
    </div>
  );
}
