import type { SectionDef } from "@/lib/cms/schema";
import { cardsFields, type CardsData } from "./industry-fields";

/** "Powerful automation, without the technical complexity": four help cards. */
export const AGENCIES_SUPPORT_DEFAULTS: CardsData = {
  pill: "",
  title: "Powerful Automation. Without the Technical Complexity.",
  intro: [
    { text: "You shouldn't need a dedicated technical team just to manage everyday customer communication." },
    { text: "AI GreenTick combines an intuitive dashboard with guided onboarding and dedicated support to make getting started easier." },
  ],
  cards: [
    { title: "Guided Onboarding", text: "Understand the platform and identify the capabilities most relevant to your business." },
    { title: "Setup Assistance", text: "Get help configuring your account and setting up suitable communication workflows." },
    { title: "Dedicated Support", text: "Work with a team that can explain the platform, answer questions, and guide you through its features." },
    { title: "Simple to Manage", text: "Manage campaigns, conversations, contacts, and automations through an accessible interface without requiring advanced technical expertise." },
  ],
  summary: "We help you get started, so you can focus on growing your business and serving your clients.",
};

export const agenciesSupport: SectionDef<CardsData> = {
  key: "agencies.support",
  label: "Help and support",
  page: "Agencies",
  defaults: AGENCIES_SUPPORT_DEFAULTS,
  fields: cardsFields("Help cards", { pill: true }),
};
