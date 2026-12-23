import type { SectionDef } from "@/lib/cms/schema";

/** Nine product cards. Their pictures and layout are fixed in code and follow the card order. The number (01..09) is automatic. */
export const HOME_FEATURES_DEFAULTS = {
  eyebrow: "Explore the platform",
  title: "One Platform. Multiple Tools. A Connected WhatsApp Experience.",
  lead:
    "AI GreenTick brings together the essential tools businesses need to manage WhatsApp communication, marketing and customer engagement.",
  cards: [
    {
      title: "WhatsApp Business API",
      text: "Connect your business to the official WhatsApp Business Platform. Get assistance with account setup, number verification and migration from another provider.",
      link: "Explore WhatsApp Business API",
      href: "/product/whatsapp-api",
    },
    {
      title: "Campaigns & Broadcasts",
      text: "Create WhatsApp campaigns for promotions, launches, announcements and customer updates. Manage your business communication from one campaign workspace.",
      link: "Explore Campaigns & Broadcasts",
      href: "/product/campaigns",
    },
    {
      title: "Shared Team Inbox",
      text: "Manage customer conversations through one shared workspace. Give your team a central place to handle WhatsApp enquiries and customer communication.",
      link: "Explore Shared Team Inbox",
      href: "/product/inbox",
    },
    {
      title: "Chatbot & Flow Builder",
      text: "Build no-code WhatsApp chatbots using drag-and-drop blocks, interactive messages and conditional conversation flows. Add AI-generated responses and human handover when needed.",
      link: "Explore Chatbot & Flow Builder",
      href: "/product/chatbot",
    },
    {
      title: "AI Messages",
      text: "Explore AI-powered messaging capabilities designed to support more intelligent customer interactions and automated responses.",
      link: "Explore AI Messages",
      href: "/book-a-demo",
    },
    {
      title: "Catalogue & Commerce",
      text: "Bring product discovery and customer conversations closer together through WhatsApp catalogue and commerce capabilities.",
      link: "Explore Catalogue & Commerce",
      href: "/book-a-demo",
    },
    {
      title: "Ads Manager",
      text: "Connect customer acquisition with WhatsApp conversations through Click-to-WhatsApp advertising workflows.",
      link: "Explore Ads Manager",
      href: "/book-a-demo",
    },
    {
      title: "Contacts & CRM",
      text: "Organise customer contacts and manage customer information through a centralised workspace.",
      link: "Explore Contacts & CRM",
      href: "/book-a-demo",
    },
    {
      title: "Integrations",
      text: "Connect AI GreenTick with supported business applications and extend your communication workflows.",
      link: "Explore Integrations",
      href: "/book-a-demo",
    },
  ],
  alsoLabel: "Also explore:",
  alsoLinks: [
    { label: "Analytics & Reports", href: "/book-a-demo" },
    { label: "Mobile App", href: "/book-a-demo" },
  ],
  ctaLabel: "Explore All Products",
  ctaHref: "/product/whatsapp-api",
};
export type HomeFeatures = typeof HOME_FEATURES_DEFAULTS;

export const homeFeatures: SectionDef<HomeFeatures> = {
  key: "home.features",
  label: "Product cards",
  page: "Home",
  defaults: HOME_FEATURES_DEFAULTS,
  fields: [
    { name: "eyebrow", type: "text", label: "Eyebrow", min: 1, max: 60 },
    { name: "title", type: "text", label: "Title", min: 1, max: 200 },
    { name: "lead", type: "textarea", label: "Intro paragraph", min: 1, max: 600 },
    {
      name: "cards",
      type: "list",
      label: "Cards (keep 9: each card has its own picture in this order)",
      max: 9,
      fields: [
        { name: "title", type: "text", label: "Title", min: 1, max: 80 },
        { name: "text", type: "textarea", label: "Text", min: 1, max: 400 },
        { name: "link", type: "text", label: "Link label", min: 1, max: 80 },
        { name: "href", type: "link", label: "Link target" },
      ],
    },
    { name: "alsoLabel", type: "text", label: "Extra links, lead-in", min: 1, max: 60 },
    {
      name: "alsoLinks",
      type: "list",
      label: "Extra links",
      max: 4,
      fields: [
        { name: "label", type: "text", label: "Label", min: 1, max: 60 },
        { name: "href", type: "link", label: "Link target" },
      ],
    },
    { name: "ctaLabel", type: "text", label: "Button label", min: 1, max: 60 },
    { name: "ctaHref", type: "link", label: "Button link" },
  ],
};
