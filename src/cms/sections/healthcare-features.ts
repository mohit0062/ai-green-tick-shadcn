import type { SectionDef } from "@/lib/cms/schema";
import { featuresFields, type FeaturesData } from "./industry-fields";

/** "Everything you need": six feature cards, each with a dashboard picture. */
export const HEALTHCARE_FEATURES_DEFAULTS: FeaturesData = {
  pill: "KEY CAPABILITIES",
  title: "Everything You Need to Manage Patient Communication",
  intro: [{ text: "Bring everyday healthcare communication into one platform. Reduce repetitive administrative work and help your team stay connected with patients." }],
  cards: [
    {
      title: "Automated Appointment Reminders",
      text: "Reduce missed appointments with timely WhatsApp reminders and confirmations. Keep patients informed about upcoming consultations, appointment changes, and scheduling updates.",
      image: "/assets/img/feature/healthcare-feature-reminders.gif",
      alt: "Dashboard opens the appointment reminder campaign and zooms in on its setup",
    },
    {
      title: "AI-Powered Patient Enquiries",
      text: "Provide quick responses to frequently asked questions about your services, consultation timings, clinic locations, and other essential information through automated conversations.",
      image: "/assets/img/feature/healthcare-feature-chatbot.webp",
      alt: "Patient enquiry chatbot dashboard for clinic hours and consultation questions",
    },
    {
      title: "Streamlined Patient Follow-Ups",
      text: "Stay connected with patients after consultations through scheduled follow-up communication, appointment reminders, and relevant service updates.",
      image: "/assets/img/feature/healthcare-feature-followups.webp",
      alt: "Appointment Desk conversation about rescheduling and follow-up",
    },
    {
      title: "WhatsApp Campaigns & Broadcasts",
      text: "Promote new healthcare services, announce health check-up packages, share awareness initiatives, and communicate relevant updates with opted-in audiences.",
      image: "/assets/img/feature/healthcare-feature-campaigns.webp",
      alt: "WhatsApp campaign dashboard with sample clinic broadcasts",
    },
    {
      title: "Centralised Patient Conversations",
      text: "Manage incoming enquiries through a shared team inbox. Enable your reception, administration, and support teams to handle conversations more efficiently.",
      image: "/assets/img/feature/healthcare-feature-inbox.webp",
      alt: "Shared inbox with clinic team queues and the Appointment Desk",
    },
    {
      title: "Automated Communication Workflows",
      text: "Create automated workflows for repetitive enquiries, reminders, and routine communication. Save administrative time while maintaining consistent patient engagement.",
      image: "/assets/img/feature/healthcare-feature-workflows.gif",
      alt: "Dashboard filters automation templates and shows a patient follow-up template",
    },
  ],
  summary: "",
};

export const healthcareFeatures: SectionDef<FeaturesData> = {
  key: "healthcare.features",
  label: "Key capabilities (feature cards)",
  page: "Healthcare",
  defaults: HEALTHCARE_FEATURES_DEFAULTS,
  fields: featuresFields({ pill: true }),
};
