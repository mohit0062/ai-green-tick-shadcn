import type { SectionDef } from "@/lib/cms/schema";
import { featuresFields, type FeaturesData } from "./industry-fields";

/** "One platform for student communication": six feature cards, each with a dashboard picture. */
export const EDUCATION_FEATURES_DEFAULTS: FeaturesData = {
  pill: "EVERYTHING YOUR EDUCATION BUSINESS NEEDS",
  title: "One Platform for Student Communication",
  intro: [],
  cards: [
    {
      title: "WhatsApp Campaigns & Broadcasts",
      text: "Promote new courses, announce upcoming batches, share webinar invitations, and communicate important updates with your audience.",
      image: "/assets/img/feature/edu-campaigns-retina.gif",
      alt: "WhatsApp Campaigns & Broadcasts dashboard preview",
    },
    {
      title: "AI Chatbot & Automated Replies",
      text: "Handle common questions about your courses and business with automated conversations, helping students get information without waiting for a team member.",
      image: "/assets/img/feature/edu-chatbot-retina.webp",
      alt: "AI Chatbot & Automated Replies dashboard preview",
    },
    {
      title: "Automated Workflows",
      text: "Create workflows for routine replies, follow-ups, and other repetitive communication tasks, reducing the need for manual intervention.",
      image: "/assets/img/feature/edu-workflows-retina.gif",
      alt: "Automated Workflows dashboard preview",
    },
    {
      title: "Shared Team Inbox",
      text: "Bring student enquiries into one place. Help your admissions counsellors and support team manage conversations and coordinate responses.",
      image: "/assets/img/feature/edu-inbox-retina.webp",
      alt: "Shared Team Inbox dashboard preview",
    },
    {
      title: "WhatsApp Flows",
      text: "Collect information through interactive forms within WhatsApp. Make it easier for prospective students to share their details and express interest in a course.",
      image: "/assets/img/feature/edu-flows-retina.webp",
      alt: "WhatsApp Flows dashboard preview",
    },
    {
      title: "Contact Management",
      text: "Organise your contacts, use labels, and prepare relevant audiences for communication and targeted broadcasts.",
      image: "/assets/img/feature/edu-contacts-cursor.gif",
      alt: "Contacts dashboard opening the filter panel and zooming in on filter options",
    },
  ],
  summary: "Less time spent managing messages. More time spent helping students.",
};

export const educationFeatures: SectionDef<FeaturesData> = {
  key: "education.features",
  label: "One platform (feature cards)",
  page: "Education",
  defaults: EDUCATION_FEATURES_DEFAULTS,
  fields: featuresFields({ pill: true }),
};
