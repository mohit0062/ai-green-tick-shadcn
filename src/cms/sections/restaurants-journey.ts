import type { SectionDef } from "@/lib/cms/schema";
import { cardsFields, type CardsData } from "./industry-fields";

/** "From the first craving to the next order": intro text and four cards. */
export const RESTAURANTS_JOURNEY_DEFAULTS: CardsData = {
  pill: "",
  title: "From the First Craving to the Next Order",
  intro: [
    { text: "A customer wants to explore your menu. Another has a question about delivery. A regular customer hasn't ordered in weeks." },
    { text: "Every interaction is an opportunity to bring them closer to your business." },
    { text: "AI GreenTick helps you stay connected throughout the customer journey with timely communication and automation." },
  ],
  cards: [
    { title: "Get Discovered", text: "Make it easier for customers to connect with your business, enquire about your menu, and explore your offerings." },
    { title: "Make Ordering Easier", text: "Respond to food enquiries, share relevant information, and guide customers through the ordering process using your available communication workflows." },
    { title: "Keep Customers Updated", text: "Communicate important order information, operating hours, delivery updates, and other relevant notifications." },
    { title: "Bring Customers Back", text: "Share new menu launches, special offers, seasonal favourites, and relevant promotions with customers who have opted in to receive messages." },
  ],
  summary: "Make every customer interaction an opportunity to serve better and grow your business.",
};

export const restaurantsJourney: SectionDef<CardsData> = {
  key: "restaurants.journey",
  label: "From first craving to next order",
  page: "Restaurants",
  defaults: RESTAURANTS_JOURNEY_DEFAULTS,
  fields: cardsFields("Cards", { pill: true }),
};
