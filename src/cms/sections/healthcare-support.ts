import type { SectionDef } from "@/lib/cms/schema";
import { cardsFields, type CardsData } from "./industry-fields";

/** "Advanced communication technology, made simple": four help cards. */
export const HEALTHCARE_SUPPORT_DEFAULTS: CardsData = {
  pill: "ONBOARDING & SUPPORT",
  title: "Advanced Communication Technology, Made Simple.",
  intro: [
    { text: "Adopting a new technology platform shouldn't mean adding complexity to your daily operations." },
    { text: "AI GreenTick combines an intuitive dashboard with dedicated onboarding and setup assistance, making it easier for healthcare businesses to get started." },
  ],
  cards: [
    { title: "Guided Onboarding", text: "Understand the platform, explore its capabilities, and identify the features that best suit your communication requirements." },
    { title: "Dedicated Setup Assistance", text: "Get support with account configuration and setting up relevant communication workflows." },
    { title: "Expert Guidance", text: "Work with a dedicated team that helps you navigate the platform and make the most of its features." },
    { title: "Easy-to-Use Dashboard", text: "Manage campaigns, conversations, contacts, and automations through a simple interface—without requiring advanced technical expertise." },
  ],
  summary: "We make technology easier to adopt, so your team can focus on what matters most.",
};

export const healthcareSupport: SectionDef<CardsData> = {
  key: "healthcare.support",
  label: "Help and support",
  page: "Healthcare",
  defaults: HEALTHCARE_SUPPORT_DEFAULTS,
  fields: cardsFields("Help cards", { pill: true }),
};
