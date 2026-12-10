import { ArrowUpRight } from "lucide-react";

import { LinkButton } from "@/components/ui/button";

export function ContactActions() {
  return (
    <LinkButton
      href="/contact"
      variant="cta"
      className="rounded-full px-3 lg:h-9"
    >
      Let’s talk
      <ArrowUpRight aria-hidden="true" data-icon="inline-end" />
    </LinkButton>
  );
}
