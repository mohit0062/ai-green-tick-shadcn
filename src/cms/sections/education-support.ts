import type { SectionDef } from "@/lib/cms/schema";
import { cardsFields, type CardsData } from "./industry-fields";

/** "Technology should make your work easier": four help cards. */
export const EDUCATION_SUPPORT_DEFAULTS: CardsData = {
  pill: "",
  title: "Technology Should Make Your Work Easier, Not Harder.",
  intro: [
    { text: "You don't need another complicated tool to manage." },
    { text: "AI GreenTick is designed to make WhatsApp communication easier for businesses, including teams without technical expertise." },
  ],
  cards: [
    { title: "Guided Onboarding", text: "Get help understanding the platform and identifying the features relevant to your institution." },
    { title: "Setup Assistance", text: "Receive assistance with configuring your account and getting started with your communication workflows." },
    { title: "Dedicated Support", text: "Have a team available to explain the platform and guide you through its capabilities." },
    { title: "Simple to Manage", text: "Use an intuitive dashboard to manage broadcasts, conversations, contacts, and automations." },
  ],
  summary: "We'll help you get started, so you can focus on your students and your business.",
};

export const educationSupport: SectionDef<CardsData> = {
  key: "education.support",
  label: "Help and support",
  page: "Education",
  defaults: EDUCATION_SUPPORT_DEFAULTS,
  fields: cardsFields("Help cards", { pill: true }),
};
