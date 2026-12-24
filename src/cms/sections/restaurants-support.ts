import type { SectionDef } from "@/lib/cms/schema";
import { cardsFields, type CardsData } from "./industry-fields";

/** "Get started without the technical headache": four help cards. */
export const RESTAURANTS_SUPPORT_DEFAULTS: CardsData = {
  pill: "",
  title: "Get Started Without the Technical Headache.",
  intro: [
    { text: "You don't need to be a technology expert to improve how your food business communicates." },
    { text: "AI GreenTick combines an intuitive platform with guided onboarding and dedicated support to help you get started." },
  ],
  cards: [
    { title: "Guided Onboarding", text: "Understand the platform and identify the features most relevant to your business." },
    { title: "Setup Assistance", text: "Get help configuring your account and setting up suitable communication workflows." },
    { title: "Dedicated Support", text: "Work with a team that can explain the platform, answer your questions, and guide you through its features." },
    { title: "Easy-to-Use Dashboard", text: "Manage campaigns, conversations, contacts, and automations through a simple, accessible interface." },
  ],
  summary: "You focus on serving your customers. We'll help you get comfortable with the technology.",
};

export const restaurantsSupport: SectionDef<CardsData> = {
  key: "restaurants.support",
  label: "Help and support",
  page: "Restaurants",
  defaults: RESTAURANTS_SUPPORT_DEFAULTS,
  fields: cardsFields("Help cards", { pill: true }),
};
