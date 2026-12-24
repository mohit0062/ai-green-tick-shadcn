import type { SectionDef } from "@/lib/cms/schema";
import { altText, longText, picture, text } from "./industry-fields";

/** "One platform, different ways to grow": four business-type cards. */
export const ECOMMERCE_AUDIENCE_DEFAULTS = {
  eyebrow: "TAILORED FOR EVERY BUSINESS",
  title: "One Platform. Different Ways to Grow.",
  intro: "Whether you run a neighbourhood store or a growing online brand, AI GreenTick helps you build stronger customer relationships through WhatsApp.",
  cards: [
    {
      badge: "E-COMMERCE",
      title: "For Online Stores",
      text: "Automate order updates, answer product questions, share promotions, and keep customers informed throughout their shopping journey.",
      footer: "Automated Shopify & Woo tracking",
      image: "/assets/img/audience/online-stores.png",
      alt: "Online shopper receiving WhatsApp product replies and order updates",
    },
    {
      badge: "D2C BRANDS",
      title: "For D2C Brands",
      text: "Engage your audience, announce new launches, reconnect with potential buyers, and encourage customers to shop with you again.",
      footer: "Broadcast launches & VIP drops",
      image: "/assets/img/audience/d2c-brands.png",
      alt: "Customer browsing a D2C brand catalogue and receiving shipping updates on WhatsApp",
    },
    {
      badge: "RETAIL",
      title: "For Offline Retailers",
      text: "Stay connected with your existing customers beyond the store. Share new arrivals, announce seasonal offers, and invite customers back with timely updates.",
      footer: "Local store reconnect campaigns",
      image: "/assets/img/audience/offline-retailers.png",
      alt: "Retailer confirming journal availability and store pickup through WhatsApp",
    },
    {
      badge: "SCALE",
      title: "For Growing Businesses",
      text: "Manage customer conversations, streamline repetitive tasks, and build a communication process that grows with your business.",
      footer: "Team shared inbox with workflows",
      image: "/assets/img/audience/growing-businesses.png",
      alt: "Growing business managing a shared WhatsApp inbox and automated team assignments",
    },
  ],
};
export type EcommerceAudience = typeof ECOMMERCE_AUDIENCE_DEFAULTS;

export const ecommerceAudience: SectionDef<EcommerceAudience> = {
  key: "ecommerce.audience",
  label: "Who it is for",
  page: "E-commerce",
  defaults: ECOMMERCE_AUDIENCE_DEFAULTS,
  fields: [
    text("eyebrow", "Small label above the title", 160),
    text("title", "Section title", 200),
    longText("intro", "Intro paragraph", 400),
    {
      name: "cards",
      type: "list",
      label: "Business types",
      max: 8,
      fields: [
        text("badge", "Small tag", 40),
        text("title", "Heading", 120),
        longText("text", "Text", 400),
        text("footer", "Line with a tick at the bottom", 120),
        picture("image", "Picture"),
        altText(),
      ],
    },
  ],
};
