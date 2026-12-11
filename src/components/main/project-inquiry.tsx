import { ArrowUpRight } from "lucide-react";

import { RevealBlock } from "@/components/main/scroll-motion";
import { WaveText } from "@/components/main/wave-text";
import { LinkButton } from "@/components/ui/button";

export function ProjectInquiry() {
  return (
    <section className="border-t border-border bg-secondary px-4 py-10 text-secondary-foreground sm:px-5 sm:py-14">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            <WaveText>Have a project in mind?</WaveText>
          </h2>
          <RevealBlock delay={0.14} distance={12}>
            <p className="mt-2 max-w-xl text-sm leading-relaxed sm:text-base">
              Tell us what you want to build and where you need help.
            </p>
          </RevealBlock>
        </div>
        <RevealBlock delay={0.2} distance={12}>
          <LinkButton href="/contact" variant="cta" className="rounded-full">
            Discuss your project <ArrowUpRight aria-hidden="true" />
          </LinkButton>
        </RevealBlock>
      </div>
    </section>
  );
}
