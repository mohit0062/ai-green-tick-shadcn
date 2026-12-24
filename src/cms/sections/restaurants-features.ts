import type { SectionDef } from "@/lib/cms/schema";
import { featuresFields, type FeaturesData } from "./industry-fields";

/** "Everything you need": six feature cards, each with a dashboard picture. */
export const RESTAURANTS_FEATURES_DEFAULTS: FeaturesData = {
  pill: "",
  title: "Everything You Need to Keep Your Food Business Connected",
  intro: [{ text: "From customer enquiries to repeat-order campaigns, manage everyday communication through one easy-to-use platform." }],
  cards: [
    {
      title: "WhatsApp Campaigns & Broadcasts",
      text: "Promote new dishes, announce seasonal menus, share special offers, and let customers know about exciting additions to your menu.",
      image: "/assets/img/feature/restaurant-campaigns.gif",
      alt: "Campaign dashboard opens the setup for a new WhatsApp broadcast",
    },
    {
      title: "Automated Customer Responses",
      text: "Answer frequently asked questions about your menu, business hours, location, delivery options, and other essential information through automated conversations.",
      image: "/assets/img/feature/restaurant-chatbot.webp",
      alt: "Chatbot Manager dashboard showing automated reply tools",
    },
    {
      title: "Order-Related Notifications",
      text: "Keep customers informed with relevant order confirmations, preparation updates, delivery notifications, and other transactional messages where supported by your setup.",
      image: "/assets/img/feature/restaurant-orders.webp",
      alt: "Food Ordering dashboard showing order management",
    },
    {
      title: "Chatbots & Automated Workflows",
      text: "Automate repetitive conversations and guide customers through predefined interactions, helping your team manage enquiries more efficiently.",
      image: "/assets/img/feature/restaurant-workflows.webp",
      alt: "Dashboard chatbot templates for common customer workflows",
    },
    {
      title: "Shared Team Inbox",
      text: "Bring customer conversations into one place so your team can manage enquiries, respond efficiently, and coordinate customer support.",
      image: "/assets/img/feature/restaurant-inbox.webp",
      alt: "Restaurant support team coordinating a pickup enquiry in the shared inbox",
    },
    {
      title: "Customer Engagement & Follow-Ups",
      text: "Reconnect with existing customers through relevant offers, new menu announcements, feedback requests, and repeat-order campaigns.",
      image: "/assets/img/feature/restaurant-engagement.webp",
      alt: "Campaign dashboard showing sample restaurant promotions and broadcast performance",
    },
  ],
  summary: "",
};

export const restaurantsFeatures: SectionDef<FeaturesData> = {
  key: "restaurants.features",
  label: "Everything you need (feature cards)",
  page: "Restaurants",
  defaults: RESTAURANTS_FEATURES_DEFAULTS,
  fields: featuresFields({ pill: true }),
};
