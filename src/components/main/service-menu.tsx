"use client";

import { ArrowRight, CodeXml, LayoutTemplate, Settings2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";
import { SERVICE_NAVIGATION_FILTERS } from "@/constants/navigation.constant";
import { SERVICES } from "@/constants/services.constant";

const serviceIcons = {
  design: LayoutTemplate,
  development: CodeXml,
  operations: Settings2,
};

type ServiceFilter = (typeof SERVICE_NAVIGATION_FILTERS)[number]["id"];

export function ServiceMenu() {
  const [filter, setFilter] = useState<ServiceFilter>("all");
  const services =
    filter === "all"
      ? SERVICES
      : SERVICES.filter(({ group }) => group === filter);
  const filterLabel = SERVICE_NAVIGATION_FILTERS.find(
    ({ id }) => id === filter,
  )?.label;

  return (
    <div className="grid w-[min(calc(var(--container-6xl)-2.5rem),calc(100vw-2.5rem))] grid-cols-[1.55fr_1fr] gap-4 rounded-xl p-3">
      <div className="min-w-0">
        <div
          role="group"
          aria-label="Filter services"
          className="mb-3 flex flex-wrap gap-2"
        >
          {SERVICE_NAVIGATION_FILTERS.map(({ id, label }) => (
            <Button
              key={id}
              type="button"
              size="sm"
              variant="outline"
              aria-controls="navigation-service-list"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className="aria-pressed:border-ring/30 aria-pressed:bg-cta/25 aria-pressed:text-heading"
            >
              {label}
            </Button>
          ))}
        </div>
        <p role="status" className="sr-only">
          Showing {services.length} services for {filterLabel}.
        </p>
        <ul id="navigation-service-list" className="grid gap-1">
          {services.map(({ id, slug, group, shortTitle, menuDescription }) => {
            const Icon = serviceIcons[group];
            return (
              <li key={id}>
                <NavigationMenuLink
                  render={<Link href={`/services/${slug}`} />}
                  className="grid grid-cols-[auto_1fr_auto] items-center gap-2.5 rounded-lg border border-transparent p-2 focus-visible:border-ring"
                >
                  <span className="grid size-8 place-items-center rounded-md bg-cta/20 text-link">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold">{shortTitle}</span>
                    <span className="block text-xs leading-snug text-muted-foreground">
                      {menuDescription}
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 text-muted-foreground"
                  />
                </NavigationMenuLink>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="flex min-w-0 flex-col items-start gap-3 rounded-lg bg-muted p-3">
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
            sizes="280px"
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
