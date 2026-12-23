import type { SectionDef } from "@/lib/cms/schema";

export const HOME_PROCESS_DEFAULTS = {
  eyebrow: "Getting started",
  title: "Get Your Business Started on WhatsApp in Four Steps.",
  lead: "Move from WhatsApp Business API setup to organised customer communication with guidance from our team.",
  steps: [
    {
      title: "Connect Your WhatsApp Business API",
      text: "Bring an eligible existing number or set up a new WhatsApp Business API account. Our team can assist with account creation, verification and onboarding.",
      image: "/assets/img/process/step-01.png",
      alt: "Connect an existing or new WhatsApp number and onboarding steps",
    },
    {
      title: "Set Up Your Workspace",
      text: "Configure your communication workspace and get your campaigns, chatbot workflows and team conversations ready.",
      image: "/assets/img/process/step-02.png",
      alt: "Workspace setup with campaigns, chatbot and team inbox turned on",
    },
    {
      title: "Start Engaging Customers",
      text: "Launch WhatsApp campaigns, manage enquiries through your shared inbox and automate customer interactions.",
      image: "/assets/img/process/step-03.png",
      alt: "Live campaign results and shared inbox chats",
    },
    {
      title: "Manage Your Communication",
      text: "Bring your customer communication workflows together and use the platform's available reporting tools to understand and improve your engagement.",
      image: "/assets/img/process/step-04.png",
      alt: "Communication overview chart with chats, reply time and orders",
    },
  ],
  noteBold: "Moving from another WhatsApp API provider?",
  note: "Our team can assist with migration, subject to WhatsApp and Meta requirements.",
};
export type HomeProcess = typeof HOME_PROCESS_DEFAULTS;

export const homeProcess: SectionDef<HomeProcess> = {
  key: "home.process",
  label: "Getting started (4 steps)",
  page: "Home",
  defaults: HOME_PROCESS_DEFAULTS,
  fields: [
    { name: "eyebrow", type: "text", label: "Eyebrow", min: 1, max: 60 },
    { name: "title", type: "text", label: "Title", min: 1, max: 200 },
    { name: "lead", type: "textarea", label: "Intro paragraph", min: 1, max: 400 },
    {
      name: "steps",
      type: "list",
      label: "Steps (numbers 01, 02... are automatic)",
      max: 8,
      fields: [
        { name: "title", type: "text", label: "Title", min: 1, max: 120 },
        { name: "text", type: "textarea", label: "Text", min: 1, max: 400 },
        { name: "image", type: "image", label: "Picture" },
        { name: "alt", type: "text", label: "Picture description (alt text)", min: 0, max: 200 },
      ],
    },
    { name: "noteBold", type: "text", label: "Note under the steps, bold part", min: 1, max: 160 },
    { name: "note", type: "text", label: "Note under the steps, normal part", min: 1, max: 300 },
  ],
};
