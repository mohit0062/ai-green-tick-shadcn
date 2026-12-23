import type { SectionDef } from "@/lib/cms/schema";

export const CONTACT_HERO_DEFAULTS = {
  eyebrow: "Contact",
  title: "Always ready to listen and assist you",
};
export type ContactHero = typeof CONTACT_HERO_DEFAULTS;

export const contactHero: SectionDef<ContactHero> = {
  key: "contact.hero",
  label: "Hero",
  page: "Contact",
  defaults: CONTACT_HERO_DEFAULTS,
  fields: [
    { name: "eyebrow", type: "text", label: "Small label above the title", min: 1, max: 60 },
    { name: "title", type: "text", label: "Title", min: 1, max: 200 },
  ],
};
