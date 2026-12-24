import type { SectionDef } from "@/lib/cms/schema";
import { link, longText, optText, text } from "./industry-fields";

/** "Your store, your conversations, connected": text, a button and four integration cards. */
export const ECOMMERCE_INTEGRATIONS_DEFAULTS = {
  eyebrow: "CONNECT WITH YOUR EXISTING STORE",
  title: "Your Store. Your Conversations. Connected.",
  text: "Connect Shopify, WooCommerce, or your custom website to keep orders and customer conversations in sync.",
  summary: "Use your existing tools. Simplify customer communication.",
  buttonLabel: "Explore Integrations",
  buttonHref: "/contact",
  cards: [
    { title: "Shopify", text: "Real-time order sync" },
    { title: "WooCommerce", text: "Plug & play notifications" },
    { title: "Custom Websites", text: "REST APIs & webhooks" },
    { title: "Meta Cloud API", text: "" },
  ],
};
export type EcommerceIntegrations = typeof ECOMMERCE_INTEGRATIONS_DEFAULTS;

export const ecommerceIntegrations: SectionDef<EcommerceIntegrations> = {
  key: "ecommerce.integrations",
  label: "Connect your store",
  page: "E-commerce",
  defaults: ECOMMERCE_INTEGRATIONS_DEFAULTS,
  fields: [
    text("eyebrow", "Small label above the title", 160),
    text("title", "Section title", 200),
    longText("text", "Paragraph", 400),
    text("summary", "Line under the paragraph", 200),
    text("buttonLabel", "Button text", 80),
    link("buttonHref", "Button link"),
    {
      name: "cards",
      type: "list",
      label: "Integration cards",
      max: 8,
      fields: [text("title", "Name", 80), optText("text", "Small line", 120)],
    },
  ],
};
