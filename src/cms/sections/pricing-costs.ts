import type { SectionDef } from "@/lib/cms/schema";

export const PRICING_COSTS_DEFAULTS = {
  title: "Understand Your WhatsApp Messaging Costs",
  text: "Your AI GreenTick subscription and WhatsApp messaging usage are separate components of your overall cost.",
  cards: [
    {
      title: "Platform Subscription",
      text: "Your monthly or yearly subscription gives you access to the AI GreenTick platform according to your selected plan.",
      image: "/assets/img/pricing/platform-subscription.png",
    },
    {
      title: "Messaging Charges",
      text: "Messaging is charged separately according to AI GreenTick's applicable messaging rates and message categories.",
      image: "/assets/img/pricing/messaging-charges.png",
    },
  ],
  categoryHeading: "Message category",
  usageHeading: "What it is used for",
  categories: [
    { name: "Marketing", usage: "Promotions, offers, campaigns and product announcements" },
    { name: "Utility", usage: "Order updates, delivery notifications and transactional messages" },
    { name: "Authentication", usage: "OTPs and account verification" },
    { name: "Service", usage: "Customer-initiated conversations and support replies" },
  ],
};
export type PricingCosts = typeof PRICING_COSTS_DEFAULTS;

export const pricingCosts: SectionDef<PricingCosts> = {
  key: "pricing.costs",
  label: "Messaging costs",
  page: "Pricing",
  defaults: PRICING_COSTS_DEFAULTS,
  fields: [
    { name: "title", type: "text", label: "Title", min: 1, max: 120 },
    { name: "text", type: "textarea", label: "Paragraph", min: 1, max: 400 },
    {
      name: "cards",
      type: "list",
      label: "Cost cards",
      max: 4,
      fields: [
        { name: "title", type: "text", label: "Title", min: 1, max: 80 },
        { name: "text", type: "textarea", label: "Text", min: 1, max: 400 },
        { name: "image", type: "image", label: "Image" },
      ],
    },
    { name: "categoryHeading", type: "text", label: "Table heading, column 1", min: 1, max: 60 },
    { name: "usageHeading", type: "text", label: "Table heading, column 2", min: 1, max: 60 },
    {
      name: "categories",
      type: "list",
      label: "Message categories",
      max: 12,
      fields: [
        { name: "name", type: "text", label: "Category", min: 1, max: 60 },
        { name: "usage", type: "text", label: "What it is used for", min: 1, max: 200 },
      ],
    },
  ],
};
