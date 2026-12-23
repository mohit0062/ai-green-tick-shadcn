import type { SectionDef } from "@/lib/cms/schema";

/** Defaults are the exact text that shipped before the CMS. An empty DB must render identically to this. */
export const PRICING_HERO_DEFAULTS = {
  titleLine1: "WhatsApp Business",
  titleLine2Start: "Pricing",
  titleLine2End: "That Scales",
  titleLine3: "With Your Ambitions",
  paragraph1: "Everything you need to manage, automate and grow customer conversations on WhatsApp.",
  paragraph2:
    "From your first WhatsApp campaign to advanced customer engagement across teams, AI GreenTick brings your business communication tools together in one platform.",
  paragraph3: "Choose a plan that fits your business today. Scale your communication as your business grows.",
  primaryLabel: "Start Free Trial",
  primaryHref: "https://ai-greentick-dashboard-one.vercel.app/signup",
  secondaryLabel: "Talk to Sales",
  secondaryHref: "/contact",
  note: "No separate setup assistance fee. Get help with WhatsApp API onboarding, number verification and migration.",
};
export type PricingHero = typeof PRICING_HERO_DEFAULTS;

export const pricingHero: SectionDef<PricingHero> = {
  key: "pricing.hero",
  label: "Hero",
  page: "Pricing",
  defaults: PRICING_HERO_DEFAULTS,
  fields: [
    { name: "titleLine1", type: "text", label: "Title, line 1", min: 1, max: 120 },
    { name: "titleLine2Start", type: "text", label: "Title, line 2 (before the video)", min: 1, max: 60 },
    { name: "titleLine2End", type: "text", label: "Title, line 2 (after the video)", min: 1, max: 60 },
    { name: "titleLine3", type: "text", label: "Title, line 3", min: 1, max: 120 },
    { name: "paragraph1", type: "textarea", label: "Paragraph 1", min: 1, max: 400 },
    { name: "paragraph2", type: "textarea", label: "Paragraph 2", min: 1, max: 600 },
    { name: "paragraph3", type: "textarea", label: "Paragraph 3", min: 1, max: 400 },
    { name: "primaryLabel", type: "text", label: "Primary button label", min: 1, max: 40 },
    { name: "primaryHref", type: "link", label: "Primary button link" },
    { name: "secondaryLabel", type: "text", label: "Secondary button label", min: 1, max: 40 },
    { name: "secondaryHref", type: "link", label: "Secondary button link" },
    { name: "note", type: "textarea", label: "Note under the buttons", min: 1, max: 300 },
  ],
};
