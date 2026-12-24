import type { SectionDef } from "@/lib/cms/schema";
import { cardsFields, type CardsData } from "./industry-fields";

/** "Every patient interaction matters": intro text and four cards. */
export const HEALTHCARE_SOLUTION_DEFAULTS: CardsData = {
  pill: "PATIENT COMMUNICATION",
  title: "Every Patient Interaction Matters. Make Each One Count.",
  intro: [
    { text: "A seamless healthcare experience begins long before a patient walks through your doors. From finding the right specialist to booking an appointment and receiving follow-up information, every interaction shapes the patient experience." },
    { text: "AI GreenTick helps healthcare providers simplify these interactions through WhatsApp automation and centralised communication." },
  ],
  cards: [
    { title: "Make Healthcare Services More Accessible", text: "Help patients discover your services, enquire about consultations, and get answers to common questions." },
    { title: "Simplify Appointment Management", text: "Streamline appointment-related communication with automated confirmations, reminders, and schedule updates." },
    { title: "Keep Patients Informed", text: "Share important announcements, service information, and timely updates through WhatsApp." },
    { title: "Strengthen Patient Engagement", text: "Maintain consistent communication with relevant follow-ups, preventive healthcare updates, and future appointment reminders." },
  ],
  summary: "Give patients a more convenient way to connect with your healthcare services.",
};

export const healthcareSolution: SectionDef<CardsData> = {
  key: "healthcare.solution",
  label: "Every patient interaction matters",
  page: "Healthcare",
  defaults: HEALTHCARE_SOLUTION_DEFAULTS,
  fields: cardsFields("Cards", { pill: true }),
};
