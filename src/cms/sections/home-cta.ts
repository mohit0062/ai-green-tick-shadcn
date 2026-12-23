import type { SectionDef } from "@/lib/cms/schema";

export const HOME_CTA_DEFAULTS = {
  eyebrow: "GET STARTED WITH AI GREENTICK",
  title: "Bring Every WhatsApp Conversation Into One Place.",
  paragraphs: [
    { text: "From campaigns and customer enquiries to chatbots and team communication, manage more of your customer journey with AI GreenTick." },
    { text: "Start building a more organised WhatsApp communication experience for your business." },
  ],
  primaryLabel: "Get Started",
  primaryHref: "https://ai-greentick-dashboard-one.vercel.app/signup",
  secondaryLabel: "Book a Demo",
  secondaryHref: "/book-a-demo",
};
export type HomeCta = typeof HOME_CTA_DEFAULTS;

export const homeCta: SectionDef<HomeCta> = {
  key: "home.cta",
  label: "Final call to action",
  page: "Home",
  defaults: HOME_CTA_DEFAULTS,
  fields: [
    { name: "eyebrow", type: "text", label: "Eyebrow", min: 1, max: 80 },
    { name: "title", type: "text", label: "Title", min: 1, max: 200 },
    {
      name: "paragraphs",
      type: "list",
      label: "Paragraphs",
      max: 4,
      fields: [{ name: "text", type: "textarea", label: "Text", min: 1, max: 400 }],
    },
    { name: "primaryLabel", type: "text", label: "Primary button label", min: 1, max: 40 },
    { name: "primaryHref", type: "link", label: "Primary button link" },
    { name: "secondaryLabel", type: "text", label: "Secondary button label", min: 1, max: 40 },
    { name: "secondaryHref", type: "link", label: "Secondary button link" },
  ],
};
