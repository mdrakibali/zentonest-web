import Image from "next/image";

import { FaqItem } from "@/components/main/faq-item";
import { HomeSectionHeading } from "@/components/main/home-section-heading";
import {
  ParallaxMedia,
  RevealStagger,
  RevealStaggerItem,
} from "@/components/main/scroll-motion";
import { Accordion } from "@/components/ui/accordion";
import { FAQ_ITEMS } from "@/constants/faq.constant";

export function HomeFaq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="scroll-mt-6 bg-background py-14 text-foreground sm:py-18 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-start md:gap-x-10 lg:gap-x-14">
        <HomeSectionHeading
          id="faq-title"
          label="Project questions"
          title="Frequently asked questions"
          align="center"
          className="md:col-start-1 md:row-start-1 md:items-start md:text-start"
        />

        <Accordion
          defaultValue={[FAQ_ITEMS[0].question]}
          className="md:col-start-2 md:row-span-2 md:row-start-1"
        >
          <RevealStagger stagger={0.055} className="grid gap-2.5">
            {FAQ_ITEMS.map(({ question, answer }) => (
              <RevealStaggerItem key={question}>
                <FaqItem question={question} answer={answer} />
              </RevealStaggerItem>
            ))}
          </RevealStagger>
        </Accordion>

        <div className="rounded-2xl border border-border bg-muted p-2.5 md:col-start-1 md:row-start-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl md:aspect-[5/6]">
            <ParallaxMedia
              className="h-full w-full"
              offset={12}
              scaleFrom={1.07}
            >
              <Image
                src="/images/faq-studio.webp"
                alt="Two teammates reviewing a software project plan together"
                fill
                sizes="(min-width: 1152px) 460px, (min-width: 768px) 43vw, calc(100vw - 54px)"
                className="object-cover"
              />
            </ParallaxMedia>
          </div>
        </div>
      </div>
    </section>
  );
}
