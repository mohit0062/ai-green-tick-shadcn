import type { SectionDef } from "@/lib/cms/schema";

/** The four mock visuals are drawn in code and follow the card order. Titles and texts are editable. */
export const HOME_CHALLENGE_DEFAULTS = {
  eyebrow: "THE CHALLENGE",
  title: "Your Customers Are on WhatsApp. Is Your Business Ready for Every Conversation?",
  lead:
    "Customers use WhatsApp to discover products, ask questions, compare options and make purchase decisions. But managing all those conversations manually can quickly become difficult as your business grows.",
  problems: [
    {
      title: "One Number. Too Many Conversations.",
      text: "When multiple employees handle chats across different devices, conversations become difficult to manage and follow up.",
    },
    {
      title: "Campaigns Without Conversation Management.",
      text: "Sending a promotional message is only the beginning. Businesses also need a way to manage the responses and enquiries that follow.",
    },
    {
      title: "The Same Questions, Every Day.",
      text: "Your team spends valuable time answering repetitive questions about prices, products, services and availability.",
    },
    {
      title: "Customer Information Everywhere.",
      text: "When contacts, conversations and customer details are disconnected, it becomes harder to understand and serve each customer.",
    },
  ],
  closing: "AI GreenTick brings campaigns, conversations, chatbots and customer management together in one WhatsApp Business platform.",
};
export type HomeChallenge = typeof HOME_CHALLENGE_DEFAULTS;

export const homeChallenge: SectionDef<HomeChallenge> = {
  key: "home.challenge",
  label: "The challenge",
  page: "Home",
  defaults: HOME_CHALLENGE_DEFAULTS,
  fields: [
    { name: "eyebrow", type: "text", label: "Eyebrow", min: 1, max: 60 },
    { name: "title", type: "text", label: "Title", min: 1, max: 200 },
    { name: "lead", type: "textarea", label: "Intro paragraph", min: 1, max: 600 },
    {
      name: "problems",
      type: "list",
      label: "Problems (the picture on each card follows its position; the label PROBLEM 1, 2... is automatic)",
      max: 4,
      fields: [
        { name: "title", type: "text", label: "Title", min: 1, max: 120 },
        { name: "text", type: "textarea", label: "Text", min: 1, max: 400 },
      ],
    },
    { name: "closing", type: "textarea", label: "Closing line", min: 1, max: 300 },
  ],
};
