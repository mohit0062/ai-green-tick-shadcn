import type { SectionDef } from "@/lib/cms/schema";

/** Heading and note around the plan cards. The plan cards themselves (shared with Home) stay in src/components/shared/pricing-card.tsx. */
export const PRICING_PLANS_DEFAULTS = {
  title: "Choose the Right Plan for Your Business",
  text: "Whether you're a growing business or managing communication at scale, find a plan that works for your requirements.",
  note: "Prices exclude GST and WhatsApp messaging charges.",
};
export type PricingPlansText = typeof PRICING_PLANS_DEFAULTS;

export const pricingPlans: SectionDef<PricingPlansText> = {
  key: "pricing.plans",
  label: "Plans heading",
  page: "Pricing",
  defaults: PRICING_PLANS_DEFAULTS,
  fields: [
    { name: "title", type: "text", label: "Title", min: 1, max: 120 },
    { name: "text", type: "textarea", label: "Paragraph", min: 1, max: 400 },
    { name: "note", type: "text", label: "Note under the cards", min: 1, max: 200 },
  ],
};
