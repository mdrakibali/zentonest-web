"use client";

import {
  domMax,
  LazyMotion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";

import { MOTION_EASE } from "@/constants/motion.constant";

function ScrollProgressBar() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <m.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-brand-surface-accent/90"
      style={{ scaleX }}
    />
  );
}

export function HomeMotion({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domMax}>
      <MotionConfig
        reducedMotion="user"
        transition={{ duration: 0.55, ease: MOTION_EASE }}
      >
        <ScrollProgressBar />
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
