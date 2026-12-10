import type { ReactNode } from "react";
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
  title: string;
  description: string;
  backHref: string;
  backLabel: string;
  children: ReactNode;
};

export function AdminAuthCard({
  title,
  description,
  backHref,
  backLabel,
  children,
}: AdminAuthCardProps) {
  return (
    <main className="grid min-h-svh place-items-center bg-brand-surface px-4 py-10">
      <Card className="w-full max-w-md sm:[--card-spacing:--spacing(7)]">
        <CardHeader>
          <div className="mb-3 w-fit mx-auto rounded-lg bg-brand-surface px-3 py-1.5">
            <Image
              src="/images/zentonest-wordmark.webp"
              alt="ZentoNest"
              width={120}
              height={40}
            />
          </div>
          <CardTitle>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {title}
            </h1>
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          {children}
          <LinkButton href={backHref} variant="link" className="mt-4 px-0">
            {backLabel}
          </LinkButton>
        </CardContent>
      </Card>
    </main>
  );
}
