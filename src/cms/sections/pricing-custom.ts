import type { SectionDef } from "@/lib/cms/schema";

export const PRICING_CUSTOM_DEFAULTS = {
  title: "Need More Than What's Included in Your Plan?",
  text: "As your business grows, your communication requirements may change. AI GreenTick can help you identify the right configuration for your workflows, integrations and messaging requirements.",
  buttonLabel: "Talk to Our Sales Team",
  buttonHref: "/contact",
  cards: [
    { icon: "fa-solid fa-chart-line", title: "Need higher usage limits?", text: "Discuss your expected messaging volume and operational requirements with our team." },
    { icon: "fa-solid fa-plug", title: "Need additional integrations?", text: "Explore how AI GreenTick can connect with your existing business tools." },
    { icon: "fa-solid fa-sliders", title: "Need a customised solution?", text: "Talk to our team about your business requirements." },
  ],
};
export type PricingCustom = typeof PRICING_CUSTOM_DEFAULTS;

export const pricingCustom: SectionDef<PricingCustom> = {
  key: "pricing.custom",
  label: "Custom plans",
  page: "Pricing",
  defaults: PRICING_CUSTOM_DEFAULTS,
  fields: [
    { name: "title", type: "text", label: "Title", min: 1, max: 120 },
    { name: "text", type: "textarea", label: "Paragraph", min: 1, max: 500 },
    { name: "buttonLabel", type: "text", label: "Button label", min: 1, max: 40 },
    { name: "buttonHref", type: "link", label: "Button link" },
    {
      name: "cards",
      type: "list",
      label: "Cards",
      max: 6,
      fields: [
        { name: "icon", type: "text", label: "Icon class (Font Awesome)", min: 1, max: 60 },
        { name: "title", type: "text", label: "Title", min: 1, max: 80 },
        { name: "text", type: "textarea", label: "Text", min: 1, max: 300 },
      ],
    },
  ],
};
