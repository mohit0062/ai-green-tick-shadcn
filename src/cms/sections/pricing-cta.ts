import type { SectionDef } from "@/lib/cms/schema";

/** Text of the closing banner. Its two buttons keep the shared defaults of CtaSection. */
export const PRICING_CTA_DEFAULTS = {
  title: "Ready to Make Every WhatsApp Conversation Count?",
  paragraphs: [
    { text: "Bring campaigns, customer conversations, automation and AI-powered engagement together with AI GreenTick." },
    { text: "Start building a more connected customer communication experience for your business." },
  ],
  note: "AI GreenTick — One Platform for Smarter WhatsApp Communication.",
};
export type PricingCta = typeof PRICING_CTA_DEFAULTS;

export const pricingCta: SectionDef<PricingCta> = {
  key: "pricing.cta",
  label: "Closing banner",
  page: "Pricing",
  defaults: PRICING_CTA_DEFAULTS,
  fields: [
    { name: "title", type: "text", label: "Title", min: 1, max: 120 },
    { name: "paragraphs", type: "list", label: "Paragraphs", max: 4, fields: [{ name: "text", type: "textarea", label: "Text", min: 1, max: 400 }] },
    { name: "note", type: "text", label: "Small note", min: 1, max: 200 },
  ],
};
