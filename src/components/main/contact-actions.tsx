import { ArrowUpRight } from "lucide-react";

import { LinkButton } from "@/components/ui/button";

export function ContactActions() {
  return (
    <LinkButton
      href="/contact"
      variant="cta"
      size="sm"
      className="rounded-full"
    >
      Let’s talk
      <ArrowUpRight aria-hidden="true" />
    </LinkButton>
  );
}
