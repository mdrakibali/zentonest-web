import { ArrowUpRight } from "lucide-react";

import { LinkButton } from "@/components/ui/button";

export function ProjectInquiry() {
  return (
    <section className="border-t border-border bg-secondary px-4 py-10 text-secondary-foreground sm:px-5 sm:py-14">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Have a project in mind?
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed sm:text-base">
            Tell us what you want to build and where you need help.
          </p>
        </div>
        <LinkButton href="/contact" variant="cta" className="rounded-full">
          Discuss your project <ArrowUpRight aria-hidden="true" />
        </LinkButton>
      </div>
    </section>
  );
}
