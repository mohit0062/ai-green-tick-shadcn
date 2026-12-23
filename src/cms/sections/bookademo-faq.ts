import type { SectionDef } from "@/lib/cms/schema";

export const BOOKADEMO_FAQ_DEFAULTS = {
  items: [
    { q: "How long does the demo take?", a: "Our team will coordinate the demo duration and schedule with you." },
    { q: "Is the product demo free?", a: "Yes. You can request a product demonstration without purchasing a subscription." },
    { q: "Do I need an existing WhatsApp Business API account?", a: "No. You can explore AI GreenTick even if you haven't set up WhatsApp Business API yet." },
    { q: "Can you help us migrate from another provider?", a: "Yes. Our team can assist with migration, subject to WhatsApp and Meta requirements." },
    {
      q: "Can the demo be customised for my business?",
      a: "Yes. Share your business requirements in the form so our team can focus the walkthrough on the capabilities most relevant to you.",
    },
    { q: "What happens after I submit the form?", a: "Our team will contact you to coordinate a suitable demo time." },
  ],
};
export type BookADemoFaq = typeof BOOKADEMO_FAQ_DEFAULTS;

export const bookademoFaq: SectionDef<BookADemoFaq> = {
  key: "bookademo.faq",
  label: "FAQ",
  page: "Book a Demo",
  defaults: BOOKADEMO_FAQ_DEFAULTS,
  fields: [
    {
      name: "items",
      type: "list",
      label: "Questions",
      max: 30,
      fields: [
        { name: "q", type: "text", label: "Question", min: 1, max: 200 },
        { name: "a", type: "textarea", label: "Answer", min: 1, max: 1000 },
      ],
    },
  ],
};
