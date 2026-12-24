import type { SectionDef } from "@/lib/cms/schema";
import { ctaFields, SIGNUP_URL, type CtaData } from "./industry-fields";

/** Closing banner with two buttons. */
export const EDUCATION_CTA_DEFAULTS: CtaData = {
  title: "Ready to Make Student Communication Simpler?",
  paragraphs: [
    { text: "Spend less time managing repetitive messages and more time growing your education business." },
    { text: "With AI GreenTick, you can engage prospective students, organise enquiries, automate communication, and build better connections throughout the student journey." },
  ],
  primaryLabel: "Get Started with AI GreenTick",
  primaryHref: SIGNUP_URL,
  secondaryLabel: "Talk to Our Team",
  secondaryHref: "/contact",
};

export const educationCta: SectionDef<CtaData> = {
  key: "education.cta",
  label: "Closing banner",
  page: "Education",
  defaults: EDUCATION_CTA_DEFAULTS,
  fields: ctaFields,
};
