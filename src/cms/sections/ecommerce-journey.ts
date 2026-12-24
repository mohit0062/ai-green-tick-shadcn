import type { SectionDef } from "@/lib/cms/schema";
import { longText, text } from "./industry-fields";

/** Heading above the step-by-step customer journey. (The steps themselves are a shared component and are not edited here.) */
export const ECOMMERCE_JOURNEY_DEFAULTS = {
  eyebrow: "TIMELY CUSTOMER ENGAGEMENT",
  title: "The Right Message. The Right Moment.",
  intro: "Customers may have questions before buying, need reassurance after placing an order, or simply forget about a product they liked. Stay connected with communication that helps move the customer journey forward.",
};
export type EcommerceJourney = typeof ECOMMERCE_JOURNEY_DEFAULTS;

export const ecommerceJourney: SectionDef<EcommerceJourney> = {
  key: "ecommerce.journey",
  label: "The right message (heading)",
  page: "E-commerce",
  defaults: ECOMMERCE_JOURNEY_DEFAULTS,
  fields: [
    text("eyebrow", "Small label above the title", 160),
    text("title", "Section title", 200),
    longText("intro", "Intro paragraph", 500),
  ],
};
