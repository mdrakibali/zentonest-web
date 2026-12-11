"use client";

import * as m from "motion/react-m";
import Link from "next/link";
import type { ReactNode } from "react";

export function CaseStudyLink({
  slug,
  children,
}: {
  slug: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={`/case-studies/${slug}`}
      className="group/case-card block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <m.div
        className="h-full"
        initial={false}
        whileHover={{
          y: -5,
          transition: { type: "spring", stiffness: 320, damping: 24 },
        }}
        whileTap={{ scale: 0.99 }}
      >
        {children}
      </m.div>
    </Link>
  );
}
