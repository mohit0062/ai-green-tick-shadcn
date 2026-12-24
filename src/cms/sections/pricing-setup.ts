import type { SectionDef } from "@/lib/cms/schema";

export const PRICING_SETUP_DEFAULTS = {
  title: "Get Started Without the Setup Hassle",
  text: "Getting started with WhatsApp Business API doesn't have to be complicated.",
  steps: [
    { icon: "fa-solid fa-link", title: "Connect your number", text: "Connect your existing WhatsApp Business number or explore a new number." },
    { icon: "fa-solid fa-user-check", title: "Verify your business", text: "Complete the required WhatsApp Business verification." },
    { icon: "fa-solid fa-gear", title: "Configure your workflows", text: "Configure your account and communication workflows." },
    { icon: "fa-solid fa-comments", title: "Start conversations", text: "Start managing customer conversations from AI GreenTick." },
  ],
  calloutTitle: "Already using another WhatsApp API provider?",
  calloutText: "Our team can assist with migration, subject to WhatsApp and Meta requirements.",
  feeText: "No separate setup assistance fee.",
  buttonLabel: "Start Your Setup",
  buttonHref: "https://ai-greentick-dashboard-one.vercel.app/signup",
};
export type PricingSetup = typeof PRICING_SETUP_DEFAULTS;

export const pricingSetup: SectionDef<PricingSetup> = {
  key: "pricing.setup",
  label: "Setup steps",
  page: "Pricing",
  defaults: PRICING_SETUP_DEFAULTS,
  fields: [
    { name: "title", type: "text", label: "Title", min: 1, max: 120 },
    { name: "text", type: "textarea", label: "Paragraph", min: 1, max: 300 },
    {
      name: "steps",
      type: "list",
      label: "Steps (numbers 01, 02... are added automatically)",
      max: 9,
      fields: [
        { name: "icon", type: "text", label: "Icon class (Font Awesome)", min: 1, max: 60 },
        { name: "title", type: "text", label: "Title", min: 1, max: 80 },
        { name: "text", type: "textarea", label: "Text", min: 1, max: 300 },
      ],
    },
    { name: "calloutTitle", type: "text", label: "Migration box title", min: 1, max: 120 },
    { name: "calloutText", type: "textarea", label: "Migration box text", min: 1, max: 300 },
    { name: "feeText", type: "text", label: "Migration box tick line", min: 1, max: 120 },
    { name: "buttonLabel", type: "text", label: "Button label", min: 1, max: 40 },
    { name: "buttonHref", type: "link", label: "Button link" },
  ],
};
