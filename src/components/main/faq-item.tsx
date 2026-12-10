import { Minus, Plus } from "lucide-react";

import {
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type FaqItemProps = {
  question: string;
  answer: string;
};

export function FaqItem({ question, answer }: FaqItemProps) {
  return (
    <AccordionItem
      value={question}
      className="group/faq rounded-xl border border-border bg-card text-card-foreground"
    >
      <AccordionHeader>
        <AccordionTrigger className="flex w-full text-start min-h-15 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-3 text-sm leading-snug font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:px-5 sm:text-base [&::-webkit-details-marker]:hidden">
          {question}
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-full bg-cta/30 text-heading transition-colors group-data-open/faq:bg-primary group-data-open/faq:text-primary-foreground motion-reduce:transition-none"
          >
            <Plus className="size-4 group-data-open/faq:hidden" />
            <Minus className="hidden size-4 group-data-open/faq:block" />
          </span>
        </AccordionTrigger>
      </AccordionHeader>
      <AccordionContent>
        <div className="mx-4 border-t border-border py-3 sm:mx-5 sm:py-4">
          <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
            {answer}
          </p>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
