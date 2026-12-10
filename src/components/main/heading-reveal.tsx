"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";

export function HeadingReveal({
  className,
  direction,
  children,
}: {
  className: string;
  direction: "left" | "right" | "top" | "bottom";
  children: ReactNode;
}) {
  const offset = {
    left: { x: [-12, 0] },
    right: { x: [12, 0] },
    top: { y: [-16, 0] },
    bottom: { y: [16, 0] },
  }[direction];

  return (
    <m.header
      className={className}
      initial={false}
      whileInView={offset}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.header>
  );
}
