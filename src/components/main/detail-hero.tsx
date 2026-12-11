import { ArrowDown, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ParallaxMedia, RevealBlock } from "@/components/main/scroll-motion";
import { WaveText } from "@/components/main/wave-text";

type DetailHeroProps = {
  parent: { href: string; label: string };
  title: string;
  description: string;
  image: { src: string; alt: string };
  jumpLink: { href: string; label: string };
};

export function DetailHero({
  parent,
  title,
  description,
  image,
  jumpLink,
}: DetailHeroProps) {
  return (
    <header className="relative isolate px-4 pt-10 sm:px-5 sm:pt-16">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[82%] bg-brand-surface"
      />
      <div className="mx-auto max-w-5xl">
        <RevealBlock mode="mount" direction="down" distance={10}>
          <nav
            aria-label="Breadcrumb"
            className="text-sm text-brand-surface-muted"
          >
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li>
                <Link
                  href="/"
                  className="hover:text-brand-surface-accent hover:underline"
                >
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <ChevronRight aria-hidden="true" className="size-3" />
                <Link
                  href={parent.href}
                  className="hover:text-brand-surface-accent hover:underline"
                >
                  {parent.label}
                </Link>
              </li>
              <li
                className="flex items-center gap-2 text-brand-surface-foreground"
                aria-current="page"
              >
                <ChevronRight aria-hidden="true" className="size-3" />
                Details
              </li>
            </ol>
          </nav>
        </RevealBlock>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-balance text-brand-surface-foreground sm:text-6xl">
              <WaveText mode="mount" delay={0.04} stagger={0.045}>
                {title}
              </WaveText>
            </h1>
            <RevealBlock mode="mount" delay={0.2} distance={14}>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-pretty text-brand-surface-muted sm:text-base">
                {description}
              </p>
            </RevealBlock>
          </div>
          <RevealBlock mode="mount" delay={0.26} distance={12}>
            <Link
              href={jumpLink.href}
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-brand-surface-border px-4 text-sm font-semibold text-brand-surface-foreground transition-colors hover:border-brand-surface-accent hover:text-brand-surface-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-surface-accent"
            >
              {jumpLink.label}
              <ArrowDown
                aria-hidden="true"
                className="size-4 text-brand-surface-accent motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5"
              />
            </Link>
          </RevealBlock>
        </div>
        <div className="relative mt-7 aspect-[16/9] overflow-hidden rounded-2xl border border-brand-surface-border bg-muted ring-4 ring-brand-surface-border/20 sm:mt-10 sm:rounded-3xl">
          <ParallaxMedia className="h-full w-full" offset={14} scaleFrom={1.07}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 1024px, calc(100vw - 32px)"
              className="object-cover"
            />
          </ParallaxMedia>
        </div>
      </div>
    </header>
  );
}
