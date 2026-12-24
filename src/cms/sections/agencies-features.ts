import type { SectionDef } from "@/lib/cms/schema";
import { featuresFields, type FeaturesData } from "./industry-fields";

/** "Everything you need": six feature cards, each with a dashboard picture. */
export const AGENCIES_FEATURES_DEFAULTS: FeaturesData = {
  pill: "",
  title: "Everything You Need to Manage Customer Conversations.",
  intro: [{ text: "Bring campaigns, customer engagement, and automation together with AI GreenTick." }],
  cards: [
    {
      title: "WhatsApp Campaigns & Broadcasts",
      text: "Communicate product launches, promotional offers, events, and business updates to opted-in audiences.",
      image: "/assets/img/feature/agency-campaigns.gif",
      alt: "Dashboard opens the WhatsApp broadcast setup",
    },
    {
      title: "Chatbots & Automated Responses",
      text: "Answer common questions and guide customers through predefined conversation flows without requiring a team member to handle every interaction manually.",
      image: "/assets/img/feature/agency-chatbot.webp",
      alt: "Chatbot builder and available response actions",
    },
    {
      title: "Workflow Automation",
      text: "Automate repetitive communication and follow-up processes to help your team work more efficiently.",
      image: "/assets/img/feature/agency-workflows.webp",
      alt: "Dashboard templates for lead qualification and customer support",
    },
    {
      title: "Shared Team Inbox",
      text: "Bring customer conversations into one place, helping teams manage incoming enquiries and coordinate responses.",
      image: "/assets/img/feature/agency-inbox.webp",
      alt: "Client Success inbox with a product demo enquiry",
    },
    {
      title: "Contact Management",
      text: "Organise contacts and prepare relevant audiences for targeted customer communication.",
      image: "/assets/img/feature/agency-contacts.webp",
      alt: "Contact management panel with audience filters",
    },
    {
      title: "Customer Engagement",
      text: "Stay connected with prospects and existing customers through timely messages, follow-ups, and relevant updates.",
      image: "/assets/img/feature/agency-engagement.gif",
      alt: "Client Success inbox opens a demo enquiry and shows the follow-up conversation",
    },
  ],
  summary: "",
};

export const agenciesFeatures: SectionDef<FeaturesData> = {
  key: "agencies.features",
  label: "Everything you need (feature cards)",
  page: "Agencies",
  defaults: AGENCIES_FEATURES_DEFAULTS,
  fields: featuresFields({ pill: true }),
};
