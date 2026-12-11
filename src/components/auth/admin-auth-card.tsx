import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";

import { LinkButton } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type AdminAuthCardProps = {
  badge?: string;
  title: string;
  description: string;
  backHref: string;
  backLabel: string;
  children: ReactNode;
};

export function AdminAuthCard({
  badge,
  title,
  description,
  backHref,
  backLabel,
  children,
}: AdminAuthCardProps) {
  return (
    <main className="relative grid min-h-svh place-items-center overflow-hidden bg-brand-surface px-4 py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(171,206,62,0.14),transparent_70%)]"
      />
      <Card className="relative w-full max-w-md border border-border/80 shadow-2xl shadow-black/25 sm:[--card-spacing:--spacing(7)]">
        <CardHeader className="gap-2.5 pb-2">
          <div className="mb-2 flex items-center justify-between gap-3">
            <div className="w-fit rounded-lg bg-brand-surface px-3 py-1.5">
              <Image
                src="/images/zentonest-wordmark.webp"
                alt="ZentoNest"
                width={120}
                height={40}
              />
            </div>
            {badge ? (
              <span className="inline-flex items-center rounded-full border border-border bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
                {badge}
              </span>
            ) : null}
          </div>
          <CardTitle>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {title}
            </h1>
          </CardTitle>
          <CardDescription className="text-sm leading-relaxed">
            {description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {children}
          <div className="mt-5 border-t border-border/70 pt-4">
            <LinkButton
              href={backHref}
              variant="link"
              className="h-auto gap-1.5 px-0 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>{backLabel}</span>
            </LinkButton>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
