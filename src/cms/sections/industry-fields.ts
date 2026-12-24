import type { FieldDef } from "@/lib/cms/schema";

/** Small helpers shared by the sections of the industry pages (E-commerce, Education, Healthcare, Restaurants, Agencies). */

export type Para = { text: string };
export type Card = { title: string; text: string };
export type FeatureCard = { title: string; text: string; image: string; alt: string };
export type CtaData = {
  title: string;
  paragraphs: Para[];
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

export const SIGNUP_URL = "https://ai-greentick-dashboard-one.vercel.app/signup";

export const text = (name: string, label: string, max = 200): FieldDef => ({ name, type: "text", label, min: 1, max });
/** Optional text: leave it empty to hide the line. */
export const optText = (name: string, label: string, max = 200): FieldDef => ({
  name,
  type: "text",
  label,
  min: 0,
  max,
  help: "Leave empty to hide this line.",
});
export const longText = (name: string, label: string, max = 900): FieldDef => ({ name, type: "textarea", label, min: 1, max });
export const optLongText = (name: string, label: string, max = 900): FieldDef => ({
  name,
  type: "textarea",
  label,
  min: 0,
  max,
  help: "Leave empty to hide this text.",
});
export const link = (name: string, label: string): FieldDef => ({ name, type: "link", label });
export const picture = (name: string, label = "Picture"): FieldDef => ({ name, type: "image", label });
export const altText = (name = "alt"): FieldDef => ({ name, type: "text", label: "Picture description (alt text)", min: 0, max: 250 });

export const paragraphs = (name: string, label: string, max = 5): FieldDef => ({
  name,
  type: "list",
  label,
  max,
  fields: [longText("text", "Paragraph")],
});
export const cardList = (name: string, label: string, max = 12): FieldDef => ({
  name,
  type: "list",
  label,
  max,
  fields: [text("title", "Heading", 160), longText("text", "Text")],
});
export const featureCardList = (name: string, label: string, max = 12): FieldDef => ({
  name,
  type: "list",
  label,
  max,
  fields: [text("title", "Heading", 160), longText("text", "Text"), picture("image", "Dashboard picture"), altText()],
});

/** Fields of the shared closing banner. */
export const ctaFields: FieldDef[] = [
  text("title", "Title", 160),
  paragraphs("paragraphs", "Paragraphs", 4),
  text("primaryLabel", "Main button text", 80),
  link("primaryHref", "Main button link"),
  text("secondaryLabel", "Second button text", 80),
  link("secondaryHref", "Second button link"),
];

/** Fields of the first block of an industry page. */
export const heroFields = (opts: { pill?: boolean; message?: boolean }): FieldDef[] => [
  ...(opts.pill ? [text("pill", "Small label above the title", 160)] : []),
  text("title", "Main title", 200),
  text("lead", "Intro line (large)", 400),
  longText("body", "Intro paragraph"),
  text("primaryLabel", "Main button text", 80),
  link("primaryHref", "Main button link"),
  text("secondaryLabel", "Second button text", 80),
  link("secondaryHref", "Second button link"),
  text("note", "Small line under the buttons", 300),
  picture("image", "Hero picture"),
  altText(),
  ...(opts.message
    ? [text("messageTitle", "Chat bubble: bold line", 120), text("messageText", "Chat bubble: small line", 160)]
    : []),
];

export type HeroData = {
  pill: string;
  title: string;
  lead: string;
  body: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  note: string;
  image: string;
  alt: string;
  messageTitle: string;
  messageText: string;
};

/** Blocks made of: optional small label, title, intro paragraphs, a grid of cards and a closing line. */
export type CardsData = { pill: string; title: string; intro: Para[]; cards: Card[]; summary: string };
export const cardsFields = (cardLabel: string, opts: { pill?: boolean; maxCards?: number } = {}): FieldDef[] => [
  ...(opts.pill ? [optText("pill", "Small label above the title", 160)] : []),
  text("title", "Section title", 200),
  paragraphs("intro", "Intro paragraphs", 4),
  cardList("cards", cardLabel, opts.maxCards ?? 12),
  optText("summary", "Closing line under the cards", 300),
];

/** Blocks made of: optional small label, title, intro, a grid of dashboard pictures with text, and a closing line. */
export type FeaturesData = { pill: string; title: string; intro: Para[]; cards: FeatureCard[]; summary: string };
export const featuresFields = (opts: { pill?: boolean } = {}): FieldDef[] => [
  ...(opts.pill ? [optText("pill", "Small label above the title", 160)] : []),
  text("title", "Section title", 200),
  paragraphs("intro", "Intro paragraphs", 3),
  featureCardList("cards", "Feature cards", 12),
  optText("summary", "Closing line under the cards", 300),
];

/** Blocks with a shared-inbox text, a tick list and a picture. */
export type InboxData = {
  pill: string;
  title: string;
  paragraphs: Para[];
  checks: Para[];
  closing: string;
  image: string;
  alt: string;
  caption: string;
};
export const inboxFields = (opts: { pill?: boolean; caption?: boolean }): FieldDef[] => [
  ...(opts.pill ? [text("pill", "Small label above the title", 160)] : []),
  text("title", "Section title", 200),
  paragraphs("paragraphs", "Paragraphs above the list", 3),
  { name: "checks", type: "list", label: "Tick list", max: 10, fields: [text("text", "Line", 200)] },
  longText("closing", "Closing paragraph"),
  picture("image", "Picture"),
  altText(),
  ...(opts.caption ? [text("caption", "Caption under the picture", 160)] : []),
];
