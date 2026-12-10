import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type StatusPageProps = {
  label: string;
  title: string;
  description: string;
  imageSrc: string;
  children: ReactNode;
};

export function StatusPage({
  label,
  title,
  description,
  imageSrc,
  children,
}: StatusPageProps) {
  return (
    <main className="bg-background text-foreground">
      <div className="border-b border-brand-surface-border bg-brand-surface [body:has(#site-header-container)_&]:hidden">
        <div className="mx-auto flex min-h-16 max-w-6xl items-center px-4 sm:px-5">
          <Link
            href="/"
            className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-surface-accent"
          >
            <Image
              src="/images/zentonest-wordmark.webp"
              alt="ZentoNest home"
              width={144}
              height={48}
            />
          </Link>
        </div>
      </div>

      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl content-center items-center gap-8 px-4 py-8 sm:px-5 sm:py-12 md:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1.5 text-sm font-bold text-secondary-foreground">
            <span aria-hidden="true" className="size-2 rounded-full bg-link" />
            {label}
          </p>
          <h1 className="mt-5 max-w-[18ch] text-4xl leading-tight font-extrabold tracking-tight text-balance text-heading sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-sm text-base leading-relaxed text-pretty text-muted-foreground">
            {description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">{children}</div>
        </div>

        <div
          aria-hidden="true"
          className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-brand-surface md:aspect-[5/4]"
        >
          <Image
            src={imageSrc}
            alt=""
            fill
            sizes="(min-width: 1152px) 550px, (min-width: 768px) 50vw, calc(100vw - 32px)"
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 h-1.5 bg-brand-surface-accent" />
        </div>
      </div>
    </main>
  );
}
