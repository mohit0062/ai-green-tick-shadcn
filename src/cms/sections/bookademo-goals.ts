import type { SectionDef } from "@/lib/cms/schema";

export const BOOKADEMO_GOALS_DEFAULTS = {
  title: "A Demo That Starts With Your Business Goals.",
  text: "Every business uses WhatsApp differently. Your demo should reflect what you're actually trying to solve.",
  cards: [
    { icon: "fa-solid fa-paper-plane", title: "For Marketing Teams", text: "Explore campaigns, broadcasts and customer engagement workflows." },
    {
      icon: "fa-solid fa-handshake",
      title: "For Sales Teams",
      text: "See how automated conversations and organised customer interactions can support lead management.",
    },
    { icon: "fa-solid fa-headset", title: "For Customer Support Teams", text: "Discover shared inbox management, chatbot automation and human handover." },
    {
      icon: "fa-solid fa-building",
      title: "For Business Owners",
      text: "Get an overview of how AI GreenTick brings your WhatsApp communication tools together.",
    },
  ],
};
export type BookADemoGoals = typeof BOOKADEMO_GOALS_DEFAULTS;

export const bookademoGoals: SectionDef<BookADemoGoals> = {
  key: "bookademo.goals",
  label: "Business goals",
  page: "Book a Demo",
  defaults: BOOKADEMO_GOALS_DEFAULTS,
  fields: [
    { name: "title", type: "text", label: "Title", min: 1, max: 120 },
    { name: "text", type: "textarea", label: "Paragraph", min: 1, max: 300 },
    {
      name: "cards",
      type: "list",
      label: "Cards",
      max: 8,
      fields: [
        { name: "icon", type: "text", label: "Icon class (Font Awesome)", min: 1, max: 60 },
        { name: "title", type: "text", label: "Title", min: 1, max: 80 },
        { name: "text", type: "textarea", label: "Text", min: 1, max: 300 },
      ],
    },
  ],
};
