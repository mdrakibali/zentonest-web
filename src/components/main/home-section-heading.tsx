import { Asterisk } from "lucide-react";
import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type HomeSectionHeadingProps = {
  id: string;
  label: string;
  title: ReactNode;
  description?: string;
  variant?: "standard" | "hero" | "brand";
  className?: string;
};

export function HomeSectionHeading({
  id,
  label,
  title,
  description,
  variant = "standard",
  className,
}: HomeSectionHeadingProps) {
  const Heading = variant === "hero" ? "h1" : "h2";
  const onBrandSurface = variant !== "standard";

  return (
    <header
      className={cn(
        "flex min-w-0 flex-col gap-3",
        variant === "brand"
          ? "items-start text-start"
          : "items-center text-center",
        className,
      )}
    >
      <Badge
        variant="outline"
        className={cn(
          "h-auto min-h-7 max-w-full rounded-full px-3 py-1 text-xs font-semibold whitespace-normal",
          onBrandSurface
            ? "border-brand-surface-muted/60 text-brand-surface-accent"
            : "border-link/60 text-link",
        )}
      >
        <Asterisk aria-hidden="true" />
        {label}
      </Badge>

      <Heading
        id={id}
        className={cn(
          "font-extrabold text-balance",
          onBrandSurface ? "text-brand-surface-foreground" : "text-heading",
          variant === "hero"
            ? "max-w-4xl text-[clamp(2.25rem,5.8vw,4.75rem)] leading-[1.02] tracking-[-0.06em]"
            : "max-w-[29ch] text-3xl leading-tight tracking-tight sm:text-5xl",
        )}
      >
        {title}
      </Heading>

      {description && (
        <p
          className={cn(
            "max-w-[53ch] text-sm leading-relaxed text-pretty sm:text-base",
            onBrandSurface
              ? "text-brand-surface-muted"
              : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      )}
    </header>
  );
}
