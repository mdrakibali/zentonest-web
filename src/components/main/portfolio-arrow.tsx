import { ArrowUpRight } from "lucide-react";

export function PortfolioArrow() {
  return (
    <span
      aria-hidden="true"
      className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-cta text-cta-foreground group-hover:bg-brand-surface group-hover:text-brand-surface-foreground group-focus-visible:bg-brand-surface group-focus-visible:text-brand-surface-foreground motion-safe:transition-colors sm:size-12"
    >
      <ArrowUpRight className="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:translate-x-0.5 motion-safe:group-focus-visible:-translate-y-0.5" />
    </span>
  );
}
