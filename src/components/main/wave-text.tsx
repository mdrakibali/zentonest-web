"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import {
  Children,
  cloneElement,
  Fragment,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";

import { MOTION_EASE } from "@/constants/motion.constant";

type WaveTextProps = {
  children: ReactNode;
  mode?: "scroll" | "mount";
  delay?: number;
  stagger?: number;
  className?: string;
};

function extractPlainText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractPlainText).join("");
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractPlainText(node.props.children);
  }
  return "";
}

function renderWaveSegments(
  node: ReactNode,
  counter: { current: number },
  stagger: number,
  baseDelay: number,
): ReactNode {
  if (node === null || node === undefined || typeof node === "boolean") {
    return null;
  }

  if (typeof node === "string" || typeof node === "number") {
    const tokens = String(node).split(/(\s+)/);
    return tokens.map((token, tokenIndex) => {
      if (!token) {
        return null;
      }
      if (/^\s+$/.test(token)) {
        return token;
      }

      const wordIndex = counter.current;
      counter.current += 1;

      return (
        <span
          key={`w-${wordIndex}-${tokenIndex}`}
          className="inline-block overflow-hidden align-bottom pt-[0.04em] -mt-[0.04em] pb-[0.14em] -mb-[0.14em]"
        >
          <m.span
            className="inline-block origin-bottom-left will-change-transform"
            variants={{
              hidden: {
                y: "110%",
                rotate: 2.5,
                opacity: 0,
              },
              visible: {
                y: "0%",
                rotate: 0,
                opacity: 1,
                transition: {
                  duration: 0.62,
                  delay: baseDelay + wordIndex * stagger,
                  ease: MOTION_EASE,
                },
              },
            }}
          >
            {token}
          </m.span>
        </span>
      );
    });
  }

  if (Array.isArray(node)) {
    return node.map((child, index) => (
      <Fragment key={`arr-${index}`}>
        {renderWaveSegments(child, counter, stagger, baseDelay)}
      </Fragment>
    ));
  }

  if (isValidElement<{ children?: ReactNode; className?: string }>(node)) {
    const element = node as ReactElement<{
      children?: ReactNode;
      className?: string;
    }>;

    if (element.type === Fragment) {
      return Children.map(element.props.children, (child) =>
        renderWaveSegments(child, counter, stagger, baseDelay),
      );
    }

    if (typeof element.type === "string") {
      return cloneElement(
        element,
        undefined,
        renderWaveSegments(element.props.children, counter, stagger, baseDelay),
      );
    }

    return element;
  }

  return node;
}

export function WaveText({
  children,
  mode = "scroll",
  delay = 0,
  stagger = 0.045,
  className,
}: WaveTextProps) {
  const shouldReduceMotion = useReducedMotion();
  const plainText = extractPlainText(children).replace(/\s+/g, " ").trim();

  if (shouldReduceMotion) {
    return <span className={className}>{children}</span>;
  }

  const counter = { current: 0 };
  const segmented = renderWaveSegments(children, counter, stagger, delay);
  const triggerProps =
    mode === "mount"
      ? { initial: "hidden" as const, animate: "visible" as const }
      : {
          initial: "hidden" as const,
          whileInView: "visible" as const,
          viewport: { once: true, amount: 0.25 },
        };

  return (
    <span className={className}>
      {plainText ? <span className="sr-only">{plainText}</span> : null}
      <m.span aria-hidden="true" className="inline" {...triggerProps}>
        {segmented}
      </m.span>
    </span>
  );
}
