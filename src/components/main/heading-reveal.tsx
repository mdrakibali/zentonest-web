"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";

import { MOTION_EASE } from "@/constants/motion.constant";

export function HeadingReveal({
  className,
  direction,
  mode = "scroll",
  children,
}: {
  className: string;
  direction: "left" | "right" | "top" | "bottom";
  mode?: "mount" | "scroll";
  children: ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <header className={className}>{children}</header>;
  }

  const offset = {
    left: { x: -12, y: 0 },
    right: { x: 12, y: 0 },
    top: { x: 0, y: -10 },
    bottom: { x: 0, y: 12 },
  }[direction];

  const triggerProps =
    mode === "mount"
      ? {
          initial: offset,
          animate: { x: 0, y: 0 },
        }
      : {
          initial: offset,
          whileInView: { x: 0, y: 0 },
          viewport: { once: true, amount: 0.25 },
        };

  return (
    <m.header
      className={className}
      {...triggerProps}
      transition={{ duration: 0.55, ease: MOTION_EASE }}
    >
      {children}
    </m.header>
  );
}

export function HeadingBadgeMotion({
  mode = "scroll",
  children,
}: {
  mode?: "mount" | "scroll";
  children: ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <>{children}</>;
  }

  const triggerProps =
    mode === "mount"
      ? {
          initial: { opacity: 0, y: 10, scale: 0.96 },
          animate: { opacity: 1, y: 0, scale: 1 },
        }
      : {
          initial: { opacity: 0, y: 10, scale: 0.96 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          viewport: { once: true, amount: 0.25 },
        };

  return (
    <m.div
      {...triggerProps}
      transition={{ duration: 0.45, ease: MOTION_EASE }}
      className="inline-flex max-w-full"
    >
      {children}
    </m.div>
  );
}

export function HeadingDescriptionMotion({
  mode = "scroll",
  delay = 0.22,
  children,
}: {
  mode?: "mount" | "scroll";
  delay?: number;
  children: ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <>{children}</>;
  }

  const triggerProps =
    mode === "mount"
      ? {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
        }
      : {
          initial: { opacity: 0, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.25 },
        };

  return (
    <m.div
      {...triggerProps}
      transition={{ duration: 0.55, delay, ease: MOTION_EASE }}
      className="max-w-full"
    >
      {children}
    </m.div>
  );
}
