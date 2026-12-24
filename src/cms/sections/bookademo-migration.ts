import type { SectionDef } from "@/lib/cms/schema";

export const BOOKADEMO_MIGRATION_DEFAULTS = {
  title: "Already Using Another WhatsApp API Provider?",
  lead: "You don't necessarily need to start from scratch.",
  text: "If you're considering switching providers, our team can walk you through the migration process, number requirements and onboarding steps, subject to WhatsApp and Meta requirements.",
  buttonLabel: "Talk to Our Team",
  buttonHref: "#demo-form",
};
export type BookADemoMigration = typeof BOOKADEMO_MIGRATION_DEFAULTS;

export const bookademoMigration: SectionDef<BookADemoMigration> = {
  key: "bookademo.migration",
  label: "Migration box",
  page: "Book a Demo",
  defaults: BOOKADEMO_MIGRATION_DEFAULTS,
  fields: [
    { name: "title", type: "text", label: "Title", min: 1, max: 120 },
    { name: "lead", type: "text", label: "Lead line", min: 1, max: 200 },
    { name: "text", type: "textarea", label: "Paragraph", min: 1, max: 500 },
    { name: "buttonLabel", type: "text", label: "Button label", min: 1, max: 40 },
    { name: "buttonHref", type: "link", label: "Button link" },
  ],
};
