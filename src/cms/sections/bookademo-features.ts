import type { SectionDef } from "@/lib/cms/schema";

export const BOOKADEMO_FEATURES_DEFAULTS = {
  title: "What Will You See in Your AI GreenTick Demo?",
  text: "A practical walkthrough of the tools that help businesses manage their WhatsApp communication.",
  cards: [
    { icon: "fa-brands fa-whatsapp", title: "WhatsApp Business API", text: "Understand account setup, number connection, verification and migration support." },
    { icon: "fa-solid fa-bullhorn", title: "Campaigns & Broadcasts", text: "Explore how to organise customer lists, create campaigns and communicate with your audience." },
    { icon: "fa-solid fa-inbox", title: "Shared Team Inbox", text: "See how your team can manage customer conversations from one workspace." },
    {
      icon: "fa-solid fa-robot",
      title: "Chatbot & Automation",
      text: "Discover visual flow building, conditional automation, AI-generated responses and human-agent handover.",
    },
    {
      icon: "fa-solid fa-address-book",
      title: "Contacts & Customer Management",
      text: "Explore how contact information, tags and customer data can support organised communication.",
    },
    { icon: "fa-solid fa-chart-line", title: "Integrations & Analytics", text: "Understand how connected tools and reporting can fit into your business workflows." },
  ],
};
export type BookADemoFeatures = typeof BOOKADEMO_FEATURES_DEFAULTS;

export const bookademoFeatures: SectionDef<BookADemoFeatures> = {
  key: "bookademo.features",
  label: "What you will see",
  page: "Book a Demo",
  defaults: BOOKADEMO_FEATURES_DEFAULTS,
  fields: [
    { name: "title", type: "text", label: "Title", min: 1, max: 120 },
    { name: "text", type: "textarea", label: "Paragraph", min: 1, max: 300 },
    {
      name: "cards",
      type: "list",
      label: "Cards",
      max: 12,
      fields: [
        { name: "icon", type: "text", label: "Icon class (Font Awesome)", min: 1, max: 60 },
        { name: "title", type: "text", label: "Title", min: 1, max: 80 },
        { name: "text", type: "textarea", label: "Text", min: 1, max: 300 },
      ],
    },
  ],
};
