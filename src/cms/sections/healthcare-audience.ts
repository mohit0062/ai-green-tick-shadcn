import type { SectionDef } from "@/lib/cms/schema";
import { cardsFields, type CardsData } from "./industry-fields";

/** "Tailored communication for every healthcare provider": six provider types. */
export const HEALTHCARE_AUDIENCE_DEFAULTS: CardsData = {
  pill: "INDUSTRY USE CASES",
  title: "Tailored Communication for Every Healthcare Provider",
  intro: [{ text: "Whether you operate an independent clinic, a diagnostic centre, or a multi-location healthcare organisation, AI GreenTick helps simplify patient communication." }],
  cards: [
    { title: "Hospitals & Multi-Speciality Centres", text: "Manage general enquiries, share department information, communicate appointment updates, and streamline routine patient interactions." },
    { title: "Clinics & Private Practitioners", text: "Respond to consultation enquiries, share clinic information, send appointment reminders, and maintain consistent communication with patients." },
    { title: "Dental Clinics", text: "Simplify consultation enquiries, communicate appointment schedules, and send timely reminders to help patients stay on track with their visits." },
    { title: "Diagnostic Centres & Laboratories", text: "Communicate test-related instructions, booking information, and report availability notifications through organised messaging workflows." },
    { title: "Wellness & Preventive Healthcare Centres", text: "Promote wellness programs, preventive health check-ups, and new services while keeping interested audiences informed." },
    { title: "Telehealth & Online Healthcare Providers", text: "Manage service enquiries, guide patients through administrative processes, and communicate consultation-related updates through WhatsApp." },
  ],
  summary: "",
};

export const healthcareAudience: SectionDef<CardsData> = {
  key: "healthcare.audience",
  label: "Who it is for",
  page: "Healthcare",
  defaults: HEALTHCARE_AUDIENCE_DEFAULTS,
  fields: cardsFields("Provider types", { pill: true }),
};
