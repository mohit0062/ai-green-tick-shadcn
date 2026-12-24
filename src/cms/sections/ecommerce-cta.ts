import type { SectionDef } from "@/lib/cms/schema";
import { ctaFields, SIGNUP_URL, text, type CtaData } from "./industry-fields";

/** Closing banner with a small label and two buttons. */
export const ECOMMERCE_CTA_DEFAULTS: CtaData & { eyebrow: string } = {
  eyebrow: "YOUR NEXT CUSTOMER COULD BE ONE CONVERSATION AWAY",
  title: "Ready to Connect Better and Sell More?",
  paragraphs: [
    { text: "Bring customer communication, automation, and engagement together with AI GreenTick. Whether you're managing a local store, running an online business, or scaling a D2C brand, make it easier to reach your customers when it matters." },
  ],
  primaryLabel: "Get Started with AI GreenTick",
  primaryHref: SIGNUP_URL,
  secondaryLabel: "Talk to Our Team",
  secondaryHref: "/contact",
};

export const ecommerceCta: SectionDef<CtaData & { eyebrow: string }> = {
  key: "ecommerce.cta",
  label: "Closing banner",
  page: "E-commerce",
  defaults: ECOMMERCE_CTA_DEFAULTS,
  fields: [text("eyebrow", "Small label above the title", 160), ...ctaFields],
};
