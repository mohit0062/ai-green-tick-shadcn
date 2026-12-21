"use client";

import * as React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export type FaqItem = { question: string; answer: React.ReactNode };

/** The site's FAQ list (shadcn Accordion, one item open at a time). */
export function FaqList({ items, defaultOpen = 0, className }: { items: FaqItem[]; defaultOpen?: number | null; className?: string }) {
  return (
    <Accordion defaultValue={defaultOpen === null ? [] : [defaultOpen]} className={cn("gap-3", className)}>
      {items.map((item, i) => (
        <AccordionItem
          key={i}
          value={i}
          className="rounded-2xl border border-line bg-white px-5 transition-colors not-last:border-b data-open:border-teal/40 data-open:shadow-card sm:px-6"
        >
          <AccordionTrigger className="py-5 font-heading text-base font-bold text-heading hover:text-brand hover:no-underline sm:text-lg **:data-[slot=accordion-trigger-icon]:mt-1 **:data-[slot=accordion-trigger-icon]:text-teal">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="pb-5 text-[15px] leading-relaxed text-body">{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
