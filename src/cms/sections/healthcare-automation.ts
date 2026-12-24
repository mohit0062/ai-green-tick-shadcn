import type { SectionDef } from "@/lib/cms/schema";
import { cardsFields, type CardsData } from "./industry-fields";

/** "Automate routine communication": six cards. */
export const HEALTHCARE_AUTOMATION_DEFAULTS: CardsData = {
  pill: "AUTOMATION & EFFICIENCY",
  title: "Automate Routine Communication. Focus More on Patient Care.",
  intro: [
    { text: "Your team has more important responsibilities than manually answering repetitive enquiries and sending individual reminders." },
    { text: "With AI GreenTick, healthcare providers can automate everyday communication and make patient interactions more efficient." },
  ],
  cards: [
    { title: "Appointment Confirmations", text: "Automatically communicate appointment details and confirmations to help patients stay informed." },
    { title: "Consultation Reminders", text: "Send timely reminders before scheduled consultations to help reduce missed appointments." },
    { title: "Service & Clinic Updates", text: "Keep patients informed about operating hours, new services, schedule changes, and important announcements." },
    { title: "Frequently Asked Questions", text: "Use automated conversations to address common questions about consultations, services, locations, and timings." },
    { title: "Post-Consultation Communication", text: "Schedule relevant follow-ups and future appointment reminders to maintain continuity in patient engagement." },
    { title: "Health Awareness Campaigns", text: "Share preventive healthcare information, screening initiatives, and service announcements with relevant opted-in audiences." },
  ],
  summary: "Create a more efficient communication process without compromising the personal touch.",
};

export const healthcareAutomation: SectionDef<CardsData> = {
  key: "healthcare.automation",
  label: "Automate routine communication",
  page: "Healthcare",
  defaults: HEALTHCARE_AUTOMATION_DEFAULTS,
  fields: cardsFields("Cards", { pill: true }),
};
