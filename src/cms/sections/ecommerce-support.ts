import type { SectionDef } from "@/lib/cms/schema";
import { cardList, longText, text } from "./industry-fields";

/** "From setup to first campaign, we're here to help": four help cards and a closing line. */
export const ECOMMERCE_SUPPORT_DEFAULTS = {
  eyebrow: "DEDICATED SUPPORT & ONBOARDING",
  title: "From Setup to First Campaign, We're Here to Help.",
  intro: "Getting started with a new platform shouldn't feel like another full-time job. With AI GreenTick, you get a team that helps you understand the platform, get set up, and make the most of its capabilities.",
  cards: [
    { title: "Guided Setup", text: "Get assistance setting up the platform and configuring the features relevant to your business." },
    { title: "Help When You Need It", text: "Get guidance from a team that can explain the platform and help you navigate its capabilities." },
    { title: "Simple for Non-Technical Users", text: "Use an intuitive interface to manage campaigns, customer conversations, and automations without needing to be a technical expert." },
    { title: "Room to Grow", text: "Start with the capabilities your business needs today and explore more as your customer communication evolves." },
  ],
  footer: "You focus on your business. We'll help you get comfortable with the platform.",
};
export type EcommerceSupport = typeof ECOMMERCE_SUPPORT_DEFAULTS;

export const ecommerceSupport: SectionDef<EcommerceSupport> = {
  key: "ecommerce.support",
  label: "Help and support",
  page: "E-commerce",
  defaults: ECOMMERCE_SUPPORT_DEFAULTS,
  fields: [
    text("eyebrow", "Small label above the title", 160),
    text("title", "Section title", 200),
    longText("intro", "Intro paragraph", 500),
    cardList("cards", "Help cards", 8),
    text("footer", "Closing line", 200),
  ],
};
