import type { SectionDef } from "@/lib/cms/schema";

export const HOME_JOURNEY_DEFAULTS = {
  eyebrow: "One connected workflow",
  title: "From the First Click to the Next Customer Conversation.",
  lead:
    "Customer engagement doesn't end when someone sends a message. AI GreenTick brings together the tools that support different stages of the customer journey.",
  stages: [
    {
      name: "Attract",
      tool: "Ads Manager",
      text: "Bring potential customers into WhatsApp through Click-to-WhatsApp ads and other customer entry points.",
      image: "/assets/img/process/stage-01.png",
      alt: "Click-to-WhatsApp ad with clicks and chats",
    },
    {
      name: "Capture",
      tool: "Contacts & CRM",
      text: "Organise customer contacts and information through your contacts workspace.",
      image: "/assets/img/process/stage-02.png",
      alt: "Contacts list with lead, VIP and customer tags",
    },
    {
      name: "Engage",
      tool: "Campaigns & Chatbot",
      text: "Use campaigns and chatbot workflows to communicate with customers and respond to enquiries.",
      image: "/assets/img/process/stage-03.png",
      alt: "Chatbot flow and a sent broadcast campaign",
    },
    {
      name: "Convert",
      tool: "Shared Team Inbox",
      text: "Bring your team into the conversation through the shared inbox when personal assistance is needed.",
      image: "/assets/img/process/stage-04.png",
      alt: "Shared inbox with chats assigned to teammates",
    },
    {
      name: "Retain",
      tool: "Customer Engagement",
      text: "Continue communicating with customers through relevant campaigns, updates and ongoing interactions.",
      image: "/assets/img/process/stage-05.png",
      alt: "WhatsApp order update and reorder message",
    },
  ],
};
export type HomeJourney = typeof HOME_JOURNEY_DEFAULTS;

export const homeJourney: SectionDef<HomeJourney> = {
  key: "home.journey",
  label: "Customer journey",
  page: "Home",
  defaults: HOME_JOURNEY_DEFAULTS,
  fields: [
    { name: "eyebrow", type: "text", label: "Eyebrow", min: 1, max: 60 },
    { name: "title", type: "text", label: "Title", min: 1, max: 200 },
    { name: "lead", type: "textarea", label: "Intro paragraph", min: 1, max: 400 },
    {
      name: "stages",
      type: "list",
      label: "Stages (numbers 01, 02... are automatic)",
      max: 8,
      fields: [
        { name: "name", type: "text", label: "Stage name", min: 1, max: 60 },
        { name: "tool", type: "text", label: "Tag", min: 1, max: 60 },
        { name: "text", type: "textarea", label: "Text", min: 1, max: 400 },
        { name: "image", type: "image", label: "Picture" },
        { name: "alt", type: "text", label: "Picture description (alt text)", min: 0, max: 200 },
      ],
    },
  ],
};
