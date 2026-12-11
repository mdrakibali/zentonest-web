"use client";

import { ClipboardList, CodeXml, Lightbulb, Rocket } from "lucide-react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";

import { MOTION_EASE } from "@/constants/motion.constant";
import { PROCESS_STEPS } from "@/constants/project-process.constant";

const processIcons = {
  discovery: ClipboardList,
  design: Lightbulb,
  development: CodeXml,
  launch: Rocket,
} as const;

export function ProcessTimeline() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto mt-9 max-w-lg md:mt-12 md:max-w-none">
      <m.div
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
        whileInView={shouldReduceMotion ? undefined : { scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, delay: 0.1, ease: MOTION_EASE }}
        className="pointer-events-none hidden origin-left border-t border-dashed border-ring/45 md:absolute md:inset-x-[12.5%] md:top-7 md:block"
      />

      <m.ol
        initial={shouldReduceMotion ? false : "hidden"}
        whileInView={shouldReduceMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.12,
              delayChildren: 0.08,
            },
          },
        }}
        className="relative grid gap-6 md:grid-cols-4 md:gap-0"
      >
        {PROCESS_STEPS.map(({ id, title, description }, index) => {
          const Icon = processIcons[id];

          return (
            <m.li
              key={id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: MOTION_EASE },
                },
              }}
              className="relative grid grid-cols-[3.5rem_minmax(0,1fr)] items-start gap-x-4 before:absolute before:start-7 before:top-14 before:-bottom-6 before:border-s before:border-dashed before:border-ring/40 last:before:hidden md:flex md:flex-col md:items-center md:px-3 md:text-center md:before:hidden lg:px-5"
            >
              <m.span
                variants={{
                  hidden: { scale: 0.72, opacity: 0 },
                  visible: {
                    scale: 1,
                    opacity: 1,
                    transition: {
                      type: "spring",
                      stiffness: 320,
                      damping: 20,
                    },
                  },
                }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        scale: 1.08,
                        rotate: 4,
                        transition: {
                          type: "spring",
                          stiffness: 360,
                          damping: 18,
                        },
                      }
                }
                className="relative grid size-14 place-items-center rounded-full bg-cta text-cta-foreground shadow-xs"
              >
                <Icon aria-hidden="true" className="size-6" />
              </m.span>

              <div className="pt-1 md:pt-4">
                <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Step {index + 1}
                </p>
                <h3 className="mt-1.5 text-lg leading-tight font-bold tracking-tight text-heading lg:text-xl">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">
                  {description}
                </p>
              </div>
            </m.li>
          );
        })}
      </m.ol>
    </div>
  );
}
