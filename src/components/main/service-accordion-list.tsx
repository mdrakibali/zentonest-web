"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import {
  RevealStagger,
  RevealStaggerItem,
} from "@/components/main/scroll-motion";
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { PublicService } from "@/types/content.type";

export function ServiceAccordionList({
  services,
}: {
  services: PublicService[];
}) {
  const [openItems, setOpenItems] = useState<string[]>([]);

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.slice(1);
      if (hash && services.some((service) => service.id === hash)) {
        setOpenItems([hash]);
      }
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [services]);

  return (
    <Accordion value={openItems} onValueChange={setOpenItems}>
      <RevealStagger as="ul" stagger={0.07} className="grid gap-3 sm:gap-4">
        {services.map(
          ({ id, slug, title, capabilities, description, image }) => (
            <RevealStaggerItem
              key={id}
              as="li"
              id={id}
              className="scroll-mt-20"
            >
              <Card
                size="sm"
                className="bg-muted py-0 motion-safe:transition-colors hover:border-link/45"
              >
                <AccordionItem value={id} className="group/service">
                  <AccordionHeader>
                    <AccordionTrigger
                      aria-labelledby={`${id}-title`}
                      className="grid w-full cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 rounded-[inherit] p-3 text-start focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring sm:grid-cols-[minmax(9rem,28%)_minmax(0,1fr)_auto] sm:gap-x-5 sm:p-4 lg:gap-x-8 lg:px-6"
                    >
                      <span className="relative col-span-2 block aspect-[23/10] overflow-hidden rounded-lg sm:col-span-1">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(min-width: 1152px) 300px, (min-width: 640px) 28vw, calc(100vw - 58px)"
                          className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover/service:scale-[1.04]"
                        />
                      </span>

                      <span className="min-w-0">
                        <span
                          id={`${id}-title`}
                          className="block font-heading text-lg leading-tight font-bold tracking-tight text-heading sm:text-xl lg:text-2xl"
                        >
                          {title}
                        </span>
                        <span className="mt-2 flex flex-wrap gap-1.5 sm:mt-3">
                          {capabilities.map((capability) => (
                            <Badge key={capability} variant="secondary">
                              {capability}
                            </Badge>
                          ))}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className="grid size-9 shrink-0 place-items-center rounded-full bg-cta text-cta-foreground transition-all group-hover/service:scale-105 group-hover/service:bg-cta/85 motion-reduce:transition-none sm:size-10"
                      >
                        <ArrowRight className="size-4 transition-transform group-data-open/service:rotate-90 motion-reduce:transition-none" />
                      </span>
                    </AccordionTrigger>
                  </AccordionHeader>
                  <AccordionContent>
                    <div className="space-y-2 border-t border-border px-4 py-3 leading-relaxed text-muted-foreground sm:px-5 sm:py-4 lg:px-6">
                      <p>{description}</p>
                      <Link
                        href={`/services/${slug}`}
                        className="inline-flex items-center gap-1.5 font-semibold text-link underline-offset-4 hover:underline"
                      >
                        Explore this service
                        <ArrowRight aria-hidden="true" className="size-4" />
                      </Link>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Card>
            </RevealStaggerItem>
          ),
        )}
      </RevealStagger>
    </Accordion>
  );
}
