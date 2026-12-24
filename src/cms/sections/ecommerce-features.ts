import type { SectionDef } from "@/lib/cms/schema";
import { altText, longText, picture, text } from "./industry-fields";

/** "Less manual work": six feature tiles with a dashboard picture. */
export const ECOMMERCE_FEATURES_DEFAULTS = {
  eyebrow: "EVERYTHING YOU NEED TO CONNECT AND SELL",
  title: "Less Manual Work. More Meaningful Conversations.",
  intro: "Supercharge customer communication with enterprise WhatsApp automation and seamless eCommerce integrations.",
  tiles: [
    {
      label: "Meta Cloud API",
      title: "Official WhatsApp Business API",
      text: "Connect your business number and manage messaging templates and delivery from the WABA Manager.",
      points: [] as { text: string }[],
      image: "/assets/img/feature/reference-api.jpg",
      alt: "WABA Manager showing two sample WhatsApp Business accounts",
    },
    {
      label: "Real-time alerts",
      title: "Order notifications",
      text: "Automatically send confirmations, shipping updates, and tracking details on WhatsApp.",
      points: [],
      image: "/assets/img/feature/reference-alerts.jpg",
      alt: "Dashboard inbox showing an order record and WhatsApp confirmation message",
    },
    {
      label: "Multi-agent support",
      title: "Shared team inbox",
      text: "Assign conversations and see who’s handling each customer request.",
      points: [],
      image: "/assets/img/feature/reference-inbox.jpg",
      alt: "Team Inbox showing ticket queues, assignments, and status labels",
    },
    {
      label: "Targeted messaging",
      title: "Campaigns & broadcasts",
      text: "Schedule WhatsApp broadcasts and track delivery and replies after each send.",
      points: [],
      image: "/assets/img/feature/reference-campaign.jpg",
      alt: "Campaigns Overview showing sent, delivered, read, and replied metrics",
    },
    {
      label: "Customer automation",
      title: "Chatbot flow builder",
      text: "Build reply flows that guide customers to order updates or route them to your team.",
      points: [],
      image: "/assets/img/feature/reference-bot.jpg",
      alt: "Chatbot builder showing customer message, new lead, and webhook triggers",
    },
    {
      label: "WhatsApp commerce",
      title: "From catalogue to checkout",
      text: "Share products in WhatsApp and manage the orders that come in.",
      points: [
        { text: "Sync your WhatsApp product catalogue" },
        { text: "Share products and checkout links in chat" },
        { text: "View order and fulfilment status in one place" },
      ],
      image: "/assets/img/feature/reference-shop.jpg",
      alt: "Catalogue Order Management showing revenue, fulfilment, and order status totals",
    },
  ],
};
export type EcommerceFeatures = typeof ECOMMERCE_FEATURES_DEFAULTS;

export const ecommerceFeatures: SectionDef<EcommerceFeatures> = {
  key: "ecommerce.features",
  label: "Less manual work (feature tiles)",
  page: "E-commerce",
  defaults: ECOMMERCE_FEATURES_DEFAULTS,
  fields: [
    text("eyebrow", "Small label above the title", 160),
    text("title", "Section title", 200),
    longText("intro", "Intro paragraph", 400),
    {
      name: "tiles",
      type: "list",
      label: "Feature tiles",
      max: 8,
      fields: [
        text("label", "Small label", 80),
        text("title", "Heading", 120),
        longText("text", "Text", 400),
        {
          name: "points",
          type: "list",
          label: "Bullet points (leave empty for none)",
          max: 6,
          fields: [text("text", "Point", 160)],
        },
        picture("image", "Dashboard picture"),
        altText(),
      ],
    },
  ],
};
