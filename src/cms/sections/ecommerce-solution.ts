import type { SectionDef } from "@/lib/cms/schema";
import { altText, link, longText, picture, text } from "./industry-fields";

/** "Every customer interaction is an opportunity": intro, three coloured stage cards and a result bar. */
export const ECOMMERCE_SOLUTION_DEFAULTS = {
  eyebrow: "CUSTOMER COMMUNICATION THAT WORKS FOR YOUR BUSINESS",
  title: "Every Customer Interaction Is an Opportunity",
  intro: "A customer asks about a product. Someone places an order. Another customer needs an update. Someone else is ready to buy again. AI GreenTick helps you stay connected at every stage with timely messages, faster responses, and automated conversations.",
  stages: [
    {
      tag: "Lead Discovery & Consideration",
      title: "Before the Sale",
      text: "Answer product enquiries, share offers, and help customers make purchase decisions without making them wait.",
      points: [
        { text: "Instant automated answers to product questions, availability, and sizing" },
        { text: "Send targeted catalog links and festive promotional discount coupons" },
        { text: "Re-engage potential buyers who drop off before completing checkout" },
      ],
      buttonLabel: "Explore Pre-Sale Bot",
      buttonHref: "/contact",
      image: "/assets/img/solution/before-the-sale.png",
      alt: "Before the Sale - WhatsApp Pre-Sale Bot",
    },
    {
      tag: "Checkout & Purchase Experience",
      title: "During the Purchase",
      text: "Keep customers informed with order confirmations, payment updates, and other relevant notifications.",
      points: [
        { text: "Instant WhatsApp order confirmation receipts with order summary" },
        { text: "Clear payment receipt & real-time order tracking link updates" },
      ],
      buttonLabel: "Automate Notifications",
      buttonHref: "/contact",
      image: "/assets/img/solution/during-the-purchase.png",
      alt: "During the Purchase - WhatsApp Order Confirmation",
    },
    {
      tag: "Post-Purchase & Customer Loyalty",
      title: "After the Sale",
      text: "Share delivery updates, collect feedback, offer support, and encourage repeat purchases.",
      points: [
        { text: "Collect 5-star customer reviews and NPS feedback directly inside chat" },
        { text: "Automate repeat purchase campaigns with personalized VIP loyalty coupons" },
      ],
      buttonLabel: "Boost Retention",
      buttonHref: "/contact",
      image: "/assets/img/solution/after-the-sale.png",
      alt: "After the Sale - WhatsApp Customer Success & Retention",
    },
  ],
  resultBadge: "The Result",
  resultText: "A smoother customer experience and more opportunities to grow your sales.",
  resultButtonLabel: "Get Started",
  resultButtonHref: "/contact",
};
export type EcommerceSolution = typeof ECOMMERCE_SOLUTION_DEFAULTS;

export const ecommerceSolution: SectionDef<EcommerceSolution> = {
  key: "ecommerce.solution",
  label: "Every customer interaction (three stages)",
  page: "E-commerce",
  defaults: ECOMMERCE_SOLUTION_DEFAULTS,
  fields: [
    text("eyebrow", "Small label above the title", 160),
    text("title", "Section title", 200),
    longText("intro", "Intro paragraph"),
    {
      name: "stages",
      type: "list",
      label: "Stages (shown as stacked cards)",
      max: 6,
      fields: [
        text("tag", "Small heading next to the stage number", 120),
        text("title", "Heading", 120),
        longText("text", "Text"),
        { name: "points", type: "list", label: "Tick points", max: 8, fields: [text("text", "Point", 200)] },
        text("buttonLabel", "Button text", 80),
        link("buttonHref", "Button link"),
        picture("image", "Picture"),
        altText(),
      ],
    },
    text("resultBadge", "Result bar: green label", 60),
    text("resultText", "Result bar: text", 250),
    text("resultButtonLabel", "Result bar: button text", 80),
    link("resultButtonHref", "Result bar: button link"),
  ],
};
