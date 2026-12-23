import type { SectionDef } from "@/lib/cms/schema";

export const BOOKADEMO_CTA_DEFAULTS = {
  title: "Ready to See AI GreenTick in Action?",
  paragraphs: [{ text: "Discover a smarter way to manage customer conversations, automate communication and grow your business on WhatsApp." }],
  primaryLabel: "Book Your Personalised Demo",
  primaryHref: "#demo-form",
  secondaryLabel: "Start Free Trial",
  secondaryHref: "https://ai-greentick-dashboard-one.vercel.app/signup",
};
export type BookADemoCta = typeof BOOKADEMO_CTA_DEFAULTS;

export const bookademoCta: SectionDef<BookADemoCta> = {
  key: "bookademo.cta",
  label: "Closing banner",
  page: "Book a Demo",
  defaults: BOOKADEMO_CTA_DEFAULTS,
  fields: [
    { name: "title", type: "text", label: "Title", min: 1, max: 120 },
    { name: "paragraphs", type: "list", label: "Paragraphs", max: 4, fields: [{ name: "text", type: "textarea", label: "Text", min: 1, max: 400 }] },
    { name: "primaryLabel", type: "text", label: "Primary button label", min: 1, max: 40 },
    { name: "primaryHref", type: "link", label: "Primary button link" },
    { name: "secondaryLabel", type: "text", label: "Secondary button label", min: 1, max: 40 },
    { name: "secondaryHref", type: "link", label: "Secondary button link" },
  ],
};
