import type { SectionDef } from "@/lib/cms/schema";

/** Heading, buttons and note. The four plan cards come from the shared plan list (pricing page, part B2b). */
export const HOME_PRICING_DEFAULTS = {
  title: "The Right WhatsApp Tools for Every Stage of Your Business.",
  paragraph1:
    "Choose a subscription plan that fits your business requirements and access the communication tools you need to engage customers, manage conversations and automate workflows.",
  paragraph2:
    "Whether you're starting with WhatsApp Business API or managing communication at a larger scale, AI GreenTick gives your business a connected platform to grow with.",
  primaryLabel: "Explore Pricing",
  primaryHref: "/pricing",
  secondaryLabel: "Talk to Sales",
  secondaryHref: "/contact",
  noteBefore: "Prices exclude GST. WhatsApp messages are bought separately from your plan. See the",
  noteLink: "pricing page",
  noteHref: "/pricing",
  noteAfter: "for message rates.",
};
export type HomePricing = typeof HOME_PRICING_DEFAULTS;

export const homePricing: SectionDef<HomePricing> = {
  key: "home.pricing",
  label: "Pricing intro",
  page: "Home",
  defaults: HOME_PRICING_DEFAULTS,
  fields: [
    { name: "title", type: "text", label: "Title", min: 1, max: 200 },
    { name: "paragraph1", type: "textarea", label: "Paragraph 1", min: 1, max: 500 },
    { name: "paragraph2", type: "textarea", label: "Paragraph 2", min: 1, max: 500 },
    { name: "primaryLabel", type: "text", label: "First button label", min: 1, max: 40 },
    { name: "primaryHref", type: "link", label: "First button link" },
    { name: "secondaryLabel", type: "text", label: "Second button label", min: 1, max: 40 },
    { name: "secondaryHref", type: "link", label: "Second button link" },
    { name: "noteBefore", type: "text", label: "Note, text before the link", min: 1, max: 300 },
    { name: "noteLink", type: "text", label: "Note, link text", min: 1, max: 60 },
    { name: "noteHref", type: "link", label: "Note, link target" },
    { name: "noteAfter", type: "text", label: "Note, text after the link", min: 1, max: 200 },
  ],
};
