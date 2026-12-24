import type { FieldDef, SectionDef } from "@/lib/cms/schema";

/** Pieces shared by the four Product pages (WhatsApp API, Campaigns, Chatbot, Inbox). */

export type ProductHeroData = {
  title: string;
  highlight: string;
  description: string;
  note: string;
  intro: { text: string }[];
  bubble: string;
  statValue: string;
  statLabel: string;
  photo: string;
  photoAlt: string;
  image: string;
  imageAlt: string;
  primary: string;
  secondary: string;
  secondaryHref: string;
};

export const PRODUCT_HERO_FIELDS: FieldDef[] = [
  { name: "title", type: "text", label: "Main title", min: 1, max: 160 },
  { name: "highlight", type: "text", label: "Part of the title shown in green (copy it exactly from the title; leave empty for none)", max: 160 },
  { name: "description", type: "textarea", label: "Text under the title", min: 1, max: 500 },
  { name: "note", type: "textarea", label: "Extra line under the text (optional)", max: 400 },
  { name: "intro", type: "list", label: "Paragraphs shown below the top banner", max: 4, fields: [{ name: "text", type: "textarea", label: "Paragraph", min: 1, max: 700 }] },
  { name: "bubble", type: "text", label: "Chat message bubble on the picture", min: 1, max: 160 },
  { name: "statValue", type: "text", label: "Small card on the picture: big text (leave empty to hide)", max: 40 },
  { name: "statLabel", type: "text", label: "Small card on the picture: small text", max: 60 },
  { name: "photo", type: "image", label: "Background photo" },
  { name: "photoAlt", type: "text", label: "Background photo description (for screen readers)", max: 200 },
  { name: "image", type: "image", label: "Screen picture shown over the photo" },
  { name: "imageAlt", type: "text", label: "Screen picture description (for screen readers)", max: 200 },
  { name: "primary", type: "text", label: "Green button text (leave empty for the standard one)", max: 40 },
  { name: "secondary", type: "text", label: "Second button text", min: 1, max: 40 },
  { name: "secondaryHref", type: "link", label: "Second button link" },
];

export type ProductFaqData = { items: { q: string; a: string }[] };

export const PRODUCT_FAQ_FIELDS: FieldDef[] = [
  {
    name: "items",
    type: "list",
    label: "Questions",
    max: 30,
    fields: [
      { name: "q", type: "text", label: "Question", min: 1, max: 200 },
      { name: "a", type: "textarea", label: "Answer", min: 1, max: 1200 },
    ],
  },
];

export type ProductCtaData = {
  eyebrow: string;
  title: string;
  paragraphs: { text: string }[];
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  note: string;
};

export const SIGNUP_HREF = "https://ai-greentick-dashboard-one.vercel.app/signup";

export const PRODUCT_CTA_FIELDS: FieldDef[] = [
  { name: "eyebrow", type: "text", label: "Small line above the title (optional)", max: 120 },
  { name: "title", type: "text", label: "Title", min: 1, max: 160 },
  { name: "paragraphs", type: "list", label: "Paragraphs", max: 4, fields: [{ name: "text", type: "textarea", label: "Text", min: 1, max: 500 }] },
  { name: "primaryLabel", type: "text", label: "Green button text", min: 1, max: 40 },
  { name: "primaryHref", type: "link", label: "Green button link" },
  { name: "secondaryLabel", type: "text", label: "Second button text", min: 1, max: 40 },
  { name: "secondaryHref", type: "link", label: "Second button link" },
  { name: "note", type: "text", label: "Small note at the bottom (optional)", max: 200 },
];

/** A heading block: small label, title and paragraph. Used by most sections. */
export type Head = { eyebrow: string; title: string; text: string };
export const HEAD_FIELDS: FieldDef[] = [
  { name: "eyebrow", type: "text", label: "Small label above the title", max: 120 },
  { name: "title", type: "text", label: "Title", min: 1, max: 200 },
  { name: "text", type: "textarea", label: "Paragraph (optional)", max: 600 },
];

/** Title + text card fields. */
export const CARD_FIELDS: FieldDef[] = [
  { name: "title", type: "text", label: "Heading", min: 1, max: 160 },
  { name: "text", type: "textarea", label: "Text", min: 1, max: 600 },
];

export function def<T>(key: string, page: string, label: string, defaults: T, fields: FieldDef[]): SectionDef<T> {
  return { key, label, page, defaults, fields };
}
