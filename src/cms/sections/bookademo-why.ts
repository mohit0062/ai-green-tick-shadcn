import type { SectionDef } from "@/lib/cms/schema";

export const BOOKADEMO_WHY_DEFAULTS = {
  title: "Why Explore AI GreenTick?",
  items: [
    { text: "One platform for WhatsApp communication and engagement." },
    { text: "Visual chatbot and workflow builder." },
    { text: "AI-generated customer responses." },
    { text: "Campaigns and broadcast management." },
    { text: "Shared team inbox for customer conversations." },
    { text: "Assistance with onboarding and migration, without a separate setup assistance fee." },
  ],
};
export type BookADemoWhy = typeof BOOKADEMO_WHY_DEFAULTS;

export const bookademoWhy: SectionDef<BookADemoWhy> = {
  key: "bookademo.why",
  label: "Why explore",
  page: "Book a Demo",
  defaults: BOOKADEMO_WHY_DEFAULTS,
  fields: [
    { name: "title", type: "text", label: "Title", min: 1, max: 120 },
    { name: "items", type: "list", label: "Points", max: 12, fields: [{ name: "text", type: "text", label: "Text", min: 1, max: 200 }] },
  ],
};
