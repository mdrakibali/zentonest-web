"use client";

import { Accordion as Primitive } from "@base-ui/react/accordion";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const Accordion = Primitive.Root;
export const AccordionItem = Primitive.Item;
export const AccordionHeader = Primitive.Header;
export const AccordionTrigger = Primitive.Trigger;

export function AccordionContent({
  className,
  ...props
}: ComponentProps<typeof Primitive.Panel>) {
  return (
    <Primitive.Panel
      className={cn(
        "h-(--accordion-panel-height) overflow-hidden transition-[height,opacity] duration-250 ease-out data-starting-style:h-0 data-starting-style:opacity-0 data-ending-style:h-0 data-ending-style:opacity-0 motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}
