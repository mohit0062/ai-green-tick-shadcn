import type { SectionDef } from "@/lib/cms/schema";
import { cardsFields, type CardsData } from "./industry-fields";

/** "Deliver more value through every client conversation": six cards for marketing agencies. */
export const AGENCIES_AUDIENCE_DEFAULTS: CardsData = {
  pill: "",
  title: "Deliver More Value Through Every Client Conversation.",
  intro: [{ text: "Extend your marketing services beyond clicks and impressions. Help businesses engage prospective customers, nurture leads, and maintain meaningful conversations throughout the customer journey." }],
  cards: [
    { title: "Generate Leads Through WhatsApp", text: "Use Click-to-WhatsApp campaigns to bring interested prospects directly into conversations with your clients' businesses." },
    { title: "Automate Lead Follow-Ups", text: "Create workflows that help businesses respond to enquiries and follow up with prospective customers more consistently." },
    { title: "Run Targeted Campaigns", text: "Use WhatsApp broadcasts to communicate promotions, product launches, events, and other relevant updates to opted-in audiences." },
    { title: "Simplify Client Communication", text: "Help businesses manage customer enquiries through a shared inbox, making it easier for teams to coordinate responses." },
    { title: "Reduce Repetitive Work", text: "Use chatbots and automated workflows to handle common questions and routine interactions." },
    { title: "Support Long-Term Customer Engagement", text: "Help clients stay connected with their audiences through timely updates, follow-ups, and re-engagement campaigns." },
  ],
  summary: "Give your clients more ways to turn customer interest into meaningful business outcomes.",
};

export const agenciesAudience: SectionDef<CardsData> = {
  key: "agencies.audience",
  label: "For marketing agencies",
  page: "Agencies",
  defaults: AGENCIES_AUDIENCE_DEFAULTS,
  fields: cardsFields("Cards", { pill: true }),
};
