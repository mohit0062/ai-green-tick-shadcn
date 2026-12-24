import type { SectionDef } from "@/lib/cms/schema";
import { ctaFields, SIGNUP_URL, type CtaData } from "./industry-fields";

/** Closing banner with two buttons. */
export const RESTAURANTS_CTA_DEFAULTS: CtaData = {
  title: "Ready to Serve Better and Grow Your Customer Base?",
  paragraphs: [
    { text: "Make customer communication simpler, promote your menu more effectively, and create more opportunities for customers to return." },
    { text: "With AI GreenTick, bring WhatsApp communication and automation together to help your food business build stronger customer relationships." },
  ],
  primaryLabel: "Get Started with AI GreenTick",
  primaryHref: SIGNUP_URL,
  secondaryLabel: "Talk to Our Team",
  secondaryHref: "/contact",
};

export const restaurantsCta: SectionDef<CtaData> = {
  key: "restaurants.cta",
  label: "Closing banner",
  page: "Restaurants",
  defaults: RESTAURANTS_CTA_DEFAULTS,
  fields: ctaFields,
};
