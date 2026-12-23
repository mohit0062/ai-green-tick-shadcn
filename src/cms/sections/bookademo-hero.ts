import type { SectionDef } from "@/lib/cms/schema";

/** Left side of the hero plus the heading of the form card. The form itself belongs to part A. */
export const BOOKADEMO_HERO_DEFAULTS = {
  badge: "Personalised Product Walkthrough",
  title: "See What Smarter WhatsApp Communication Looks Like.",
  lead: "A personalised walkthrough of AI GreenTick, built around your business.",
  paragraph1:
    "Discover how you can manage customer conversations, launch WhatsApp campaigns, automate enquiries and bring your customer communication into one organised platform.",
  paragraph2:
    "Whether you're exploring WhatsApp Business API for the first time or looking to move from another provider, our team will help you understand how AI GreenTick fits your business.",
  ctaLine: "Book your personalised demo today.",
  highlights: [
    { text: "Free Product Walkthrough" },
    { text: "Tailored to Your Goals" },
    { text: "API & Migration Guidance" },
    { text: "No Setup Assistance Fee" },
  ],
  formTitle: "Let's Understand Your Business",
  formText: "Get in touch with our team to schedule your personalised product walkthrough.",
};
export type BookADemoHero = typeof BOOKADEMO_HERO_DEFAULTS;

export const bookademoHero: SectionDef<BookADemoHero> = {
  key: "bookademo.hero",
  label: "Hero",
  page: "Book a Demo",
  defaults: BOOKADEMO_HERO_DEFAULTS,
  fields: [
    { name: "badge", type: "text", label: "Badge", min: 1, max: 80 },
    { name: "title", type: "text", label: "Title", min: 1, max: 200 },
    { name: "lead", type: "textarea", label: "Lead line", min: 1, max: 300 },
    { name: "paragraph1", type: "textarea", label: "Paragraph 1", min: 1, max: 500 },
    { name: "paragraph2", type: "textarea", label: "Paragraph 2", min: 1, max: 500 },
    { name: "ctaLine", type: "text", label: "Call-to-action line", min: 1, max: 120 },
    { name: "highlights", type: "list", label: "Highlights (ticks)", max: 8, fields: [{ name: "text", type: "text", label: "Text", min: 1, max: 80 }] },
    { name: "formTitle", type: "text", label: "Form card title", min: 1, max: 120 },
    { name: "formText", type: "textarea", label: "Form card text", min: 1, max: 300 },
  ],
};
