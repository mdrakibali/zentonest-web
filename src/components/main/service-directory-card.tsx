import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { RevealStaggerItem } from "@/components/main/scroll-motion";
import type { PublicService } from "@/types/content.type";

export function ServiceDirectoryCard({ service }: { service: PublicService }) {
  return (
    <RevealStaggerItem as="li" hoverY={-4}>
      <Link
        href={`/services/${service.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-muted">
          <Image
            src={service.image.src}
            alt={service.image.alt}
            fill
            sizes="(min-width: 1152px) 355px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, calc(100vw - 32px)"
            className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]"
          />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5">
          <h2 className="text-xl font-extrabold tracking-tight text-heading">
            {service.title}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {service.menuDescription}
          </p>
          <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-link group-hover:underline">
            Explore service{" "}
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </Link>
    </RevealStaggerItem>
  );
}
