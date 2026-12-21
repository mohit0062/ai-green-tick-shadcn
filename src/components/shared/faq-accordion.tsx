"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <Accordion className="w-full space-y-3">
      {items.map((item, idx) => (
        <AccordionItem
          key={idx}
          value={`faq-${idx}`}
          className="rounded-2xl border border-[#e2e8f0] bg-white px-6 py-1 shadow-xs data-[state=open]:border-[#047857]/40"
        >
          <AccordionTrigger className="text-left text-base font-semibold text-[#0f172a] hover:text-[#059669] hover:no-underline py-4">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="text-sm sm:text-[15px] text-[#475569] leading-relaxed pb-4">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
