import type { SectionDef } from "@/lib/cms/schema";
import { ctaFields, SIGNUP_URL, type CtaData } from "./industry-fields";

/** Closing banner with two buttons. */
export const HEALTHCARE_CTA_DEFAULTS: CtaData = {
  title: "Better Healthcare Communication Starts Here.",
  paragraphs: [
    { text: "Make patient interactions more convenient, simplify administrative communication, and build stronger connections with the people you serve." },
    { text: "With AI GreenTick, bring WhatsApp communication and automation together to create more efficient healthcare experiences." },
  ],
  primaryLabel: "Get Started with AI GreenTick",
  primaryHref: SIGNUP_URL,
  secondaryLabel: "Talk to Our Team",
  secondaryHref: "/contact",
};

export const healthcareCta: SectionDef<CtaData> = {
  key: "healthcare.cta",
  label: "Closing banner",
  page: "Healthcare",
  defaults: HEALTHCARE_CTA_DEFAULTS,
  fields: ctaFields,
};
