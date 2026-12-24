import type { SectionDef } from "@/lib/cms/schema";
import { cardsFields, type CardsData } from "./industry-fields";

/** "Make customer communication work smarter": six cards for IT companies. */
export const AGENCIES_TECHNOLOGY_DEFAULTS: CardsData = {
  pill: "",
  title: "Make Customer Communication Work Smarter.",
  intro: [
    { text: "From software enquiries to onboarding updates and customer support, technology businesses manage conversations at every stage of the customer relationship." },
    { text: "AI GreenTick helps IT companies simplify routine communication and manage customer interactions more efficiently." },
  ],
  cards: [
    { title: "Manage Sales Enquiries", text: "Respond to prospective customers, share service information, and follow up with businesses exploring your solutions." },
    { title: "Automate Customer Onboarding Communication", text: "Create workflows for routine welcome messages, onboarding instructions, and relevant updates, depending on your business process." },
    { title: "Streamline Customer Support", text: "Use automated responses for common questions and bring customer conversations into a shared team inbox." },
    { title: "Communicate Product & Service Updates", text: "Share important announcements, new service information, maintenance notices, and other relevant updates with appropriate audiences." },
    { title: "Simplify Appointment & Demo Follow-Ups", text: "Keep prospects informed about scheduled demonstrations, consultations, and next steps through timely communication." },
    { title: "Maintain Customer Relationships", text: "Reconnect with existing customers to share relevant product updates, new capabilities, and service announcements." },
  ],
  summary: "Spend less time coordinating routine messages and more time delivering value to your customers.",
};

export const agenciesTechnology: SectionDef<CardsData> = {
  key: "agencies.technology",
  label: "For IT companies",
  page: "Agencies",
  defaults: AGENCIES_TECHNOLOGY_DEFAULTS,
  fields: cardsFields("Cards", { pill: true }),
};
