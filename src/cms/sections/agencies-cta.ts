import type { SectionDef } from "@/lib/cms/schema";
import { ctaFields, SIGNUP_URL, type CtaData } from "./industry-fields";

/** Closing banner with two buttons. */
export const AGENCIES_CTA_DEFAULTS: CtaData = {
  title: "Ready to Make Every Conversation Count?",
  paragraphs: [
    { text: "Help your clients engage leads more effectively, or make customer communication simpler across your own technology business." },
    { text: "With AI GreenTick, bring WhatsApp messaging, customer engagement, and automation together in one easy-to-use platform." },
  ],
  primaryLabel: "Get Started with AI GreenTick",
  primaryHref: SIGNUP_URL,
  secondaryLabel: "Talk to Our Team",
  secondaryHref: "/contact",
};

export const agenciesCta: SectionDef<CtaData> = {
  key: "agencies.cta",
  label: "Closing banner",
  page: "Agencies",
  defaults: AGENCIES_CTA_DEFAULTS,
  fields: ctaFields,
};
