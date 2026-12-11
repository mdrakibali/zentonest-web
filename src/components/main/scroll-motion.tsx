"use client";

import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { type ReactNode, useRef } from "react";

import { MOTION_EASE } from "@/constants/motion.constant";

type RevealDirection = "up" | "down" | "left" | "right" | "none";

export function RevealBlock({
  children,
  className,
  direction = "up",
  delay = 0,
  distance = 20,
  mode = "scroll",
}: {
  children: ReactNode;
  className?: string;
  direction?: RevealDirection;
  delay?: number;
  distance?: number;
  mode?: "scroll" | "mount";
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const offset = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  }[direction];

  const triggerProps =
    mode === "mount"
      ? {
          initial: { opacity: 0, ...offset },
          animate: { opacity: 1, x: 0, y: 0 },
        }
      : {
          initial: { opacity: 0, ...offset },
          whileInView: { opacity: 1, x: 0, y: 0 },
          viewport: { once: true, amount: 0.2 },
        };

  return (
    <m.div
      className={className}
      {...triggerProps}
      transition={{ duration: 0.58, delay, ease: MOTION_EASE }}
    >
      {children}
    </m.div>
  );
}

export function RevealStagger({
  children,
  className,
  stagger = 0.06,
  delay = 0.04,
  mode = "scroll",
  as = "div",
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  mode?: "scroll" | "mount";
  as?: "div" | "ul" | "ol";
  ariaLabel?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    const StaticTag = as;
    return (
      <StaticTag className={className} aria-label={ariaLabel}>
        {children}
      </StaticTag>
    );
  }

  const Component = as === "ul" ? m.ul : as === "ol" ? m.ol : m.div;
  const triggerProps =
    mode === "mount"
      ? { initial: "hidden" as const, animate: "visible" as const }
      : {
          initial: "hidden" as const,
          whileInView: "visible" as const,
          viewport: { once: true, amount: 0.15 },
        };

  return (
    <Component
      aria-label={ariaLabel}
      className={className}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      {...triggerProps}
    >
      {children}
    </Component>
  );
}

export function RevealStaggerItem({
  children,
  className,
  id,
  as = "div",
  hoverY = 0,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "div" | "li";
  hoverY?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    const StaticTag = as;
    return (
      <StaticTag id={id} className={className}>
        {children}
      </StaticTag>
    );
  }

  const Component = as === "li" ? m.li : m.div;

  return (
    <Component
      id={id}
      className={className}
      variants={{
        hidden: { opacity: 0, y: 20, scale: 0.98 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.52,
            ease: MOTION_EASE,
          },
        },
      }}
      whileHover={
        hoverY !== 0
          ? {
              y: hoverY,
              transition: { type: "spring", stiffness: 360, damping: 24 },
            }
          : undefined
      }
    >
      {children}
    </Component>
  );
}

export function ParallaxMedia({
  children,
  className,
  offset = 14,
  scaleFrom = 1.09,
}: {
  children: ReactNode;
  className?: string;
  offset?: number;
  scaleFrom?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [scaleFrom, 1.05, 1.05],
  );

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={className}>
      <m.div
        style={{ y, scale }}
        className="relative h-full w-full will-change-transform"
      >
        {children}
      </m.div>
    </div>
  );
}
