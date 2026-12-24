import type { SectionDef } from "@/lib/cms/schema";
import { altText, link, longText, picture, text } from "./industry-fields";

/** Top block of /ecommerce: small label, title, intro, two buttons and the big banner picture. */
export const ECOMMERCE_HERO_DEFAULTS = {
  pill: "Official WhatsApp Business Solution",
  title: "Turn Customer Conversations into Sales",
  lead: "Connect with customers, automate everyday communication, and keep your business moving forward with AI GreenTick.",
  primaryLabel: "Get Started",
  primaryHref: "/contact",
  secondaryLabel: "Talk to Our Team",
  secondaryHref: "/contact",
  image: "/assets/img/hero/ai-greentick-hero-banner.png",
  alt: "AI GreenTick WhatsApp Customer Conversations to Sales - Instant Replies, Order Confirmation, Delivery",
};
export type EcommerceHero = typeof ECOMMERCE_HERO_DEFAULTS;

export const ecommerceHero: SectionDef<EcommerceHero> = {
  key: "ecommerce.hero",
  label: "Top banner",
  page: "E-commerce",
  defaults: ECOMMERCE_HERO_DEFAULTS,
  fields: [
    text("pill", "Small label above the title", 120),
    text("title", "Main title", 200),
    longText("lead", "Intro paragraph", 400),
    text("primaryLabel", "Main button text", 80),
    link("primaryHref", "Main button link"),
    text("secondaryLabel", "Second button text", 80),
    link("secondaryHref", "Second button link"),
    picture("image", "Banner picture"),
    altText(),
  ],
};
