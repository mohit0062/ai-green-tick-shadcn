"use client";

import * as React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FaqSection } from "@/components/home/faq-section";
import { cn } from "@/lib/utils";

export type FaqItem = { q: string; a: React.ReactNode };

/**
 * Original sastik-frontend FAQ section (image left, accordion right) built on the
 * shadcn Accordion. Single-open with the first item open, like the original jQuery accordion.
 */
export function LegacyFaq({ items }: { items: FaqItem[]; className?: string; titleClassName?: string }) {
  return <FaqSection items={items} />;
}

/**
 * The original `.accordion_box` list (jQuery accordion) on the shadcn Accordion.
 * Single-open, first item open.
 */
export function LegacyAccordion({ items, className }: { items: FaqItem[]; className?: string }) {
  const [open, setOpen] = React.useState<number[]>([0]);

  return (
    <Accordion
      value={open}
      onValueChange={(v) => setOpen((v as number[]).slice(-1))}
      className={cn("accordion_box clearfix list-unstyled", className)}
    >
      {items.map((f, i) => {
        const isOpen = open.includes(i);
        return (
          <AccordionItem key={f.q} value={i} className={cn("accordion block", isOpen && "active-block")}>
            <AccordionTrigger
              className={cn(
                "acc-btn w-full items-center rounded-none border-0 hover:no-underline focus-visible:ring-0 **:data-[slot=accordion-trigger-icon]:hidden",
                isOpen && "active"
              )}
            >
              {f.q}
              <span className="arrow" aria-hidden="true">
                <span />
              </span>
            </AccordionTrigger>
            <AccordionContent className="content h-(--accordion-panel-height) pb-0">{f.a}</AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
