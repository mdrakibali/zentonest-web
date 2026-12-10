import type { LucideIcon } from "lucide-react";

export function IndustryIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-link">
      <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
    </span>
  );
}
