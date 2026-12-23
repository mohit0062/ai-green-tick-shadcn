import type { SectionDef } from "@/lib/cms/schema";

export const PRICING_FAQ_DEFAULTS = {
  items: [
    { q: "What is included in an AI GreenTick subscription?", a: "Your subscription provides access to AI GreenTick platform capabilities according to your selected plan." },
    {
      q: "Are WhatsApp messaging charges included in the subscription?",
      a: "No. Platform subscription and WhatsApp messaging charges are billed separately. Messaging costs depend on the applicable category and recipient country.",
    },
    {
      q: "Can I use my existing WhatsApp Business number?",
      a: "Yes. You may be able to connect your existing number, subject to WhatsApp and Meta eligibility requirements.",
    },
    {
      q: "Does AI GreenTick charge a setup fee?",
      a: "There is no separate fee for setup assistance provided by the AI GreenTick team. Applicable platform subscription and messaging charges still apply.",
    },
    {
      q: "Can I migrate from another WhatsApp API provider?",
      a: "Yes. Our team can assist with migration, subject to the applicable WhatsApp and Meta requirements.",
    },
    {
      q: "Can I change my subscription plan later?",
      a: "You can contact our team to discuss upgrading or changing your subscription according to the applicable billing and plan terms.",
    },
    { q: "Do you offer monthly and yearly subscriptions?", a: "Yes. AI GreenTick offers monthly and yearly billing options." },
    {
      q: "Do you offer customised plans for larger businesses?",
      a: "For higher messaging volumes, additional requirements or customised workflows, contact our sales team to discuss a suitable solution.",
    },
    {
      q: "Does AI GreenTick provide chatbot and AI automation?",
      a: "AI GreenTick offers visual chatbot flows, conditional automation, AI-generated responses and human-agent handover. Availability and usage limits will depend on the applicable plan.",
    },
    {
      q: "How do I get started?",
      a: "Choose a suitable subscription and start your onboarding process. You can also speak with our team for assistance with account setup and migration.",
    },
  ],
};
export type PricingFaq = typeof PRICING_FAQ_DEFAULTS;

export const pricingFaq: SectionDef<PricingFaq> = {
  key: "pricing.faq",
  label: "FAQ",
  page: "Pricing",
  defaults: PRICING_FAQ_DEFAULTS,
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
