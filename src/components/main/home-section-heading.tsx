import { Asterisk } from "lucide-react";
import type { ReactNode } from "react";

import {
  HeadingBadgeMotion,
  HeadingDescriptionMotion,
  HeadingReveal,
} from "@/components/main/heading-reveal";
import { WaveText } from "@/components/main/wave-text";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type HomeSectionHeadingProps = {
  id: string;
  label: string;
  title: ReactNode;
  description?: string;
  variant?: "standard" | "hero" | "brand";
  level?: 1 | 2;
  align?: "start" | "center";
  className?: string;
};

export function HomeSectionHeading({
  id,
  label,
  title,
  description,
  variant = "standard",
  level = variant === "hero" ? 1 : 2,
  align = variant === "brand" ? "start" : "center",
  className,
}: HomeSectionHeadingProps) {
  const Heading = level === 1 ? "h1" : "h2";
  const onBrandSurface = variant !== "standard";
  const mode = variant === "hero" ? "mount" : "scroll";

  return (
    <HeadingReveal
      mode={mode}
      direction={
        variant === "hero"
          ? "top"
          : variant === "brand"
            ? align === "start"
              ? "right"
              : "bottom"
            : align === "start"
              ? "left"
              : "bottom"
      }
      className={cn(
        "flex min-w-0 flex-col gap-3",
        align === "start"
          ? "items-start text-start"
          : "items-center text-center",
        className,
      )}
    >
      <HeadingBadgeMotion mode={mode}>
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
      </HeadingBadgeMotion>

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
        <WaveText
          mode={mode}
          delay={variant === "hero" ? 0.05 : 0.04}
          stagger={variant === "hero" ? 0.042 : 0.045}
        >
          {title}
        </WaveText>
      </Heading>

      {description && (
        <HeadingDescriptionMotion
          mode={mode}
          delay={variant === "hero" ? 0.28 : 0.18}
        >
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
        </HeadingDescriptionMotion>
      )}
    </HeadingReveal>
  );
}
