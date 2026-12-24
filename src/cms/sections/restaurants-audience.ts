import type { SectionDef } from "@/lib/cms/schema";
import { cardsFields, type CardsData } from "./industry-fields";

/** "Different ways to serve your customers": six business types. */
export const RESTAURANTS_AUDIENCE_DEFAULTS: CardsData = {
  pill: "",
  title: "One Platform. Different Ways to Serve Your Customers.",
  intro: [{ text: "Whether you run a neighbourhood café or a growing food brand, AI GreenTick helps you simplify customer communication and stay connected beyond the counter." }],
  cards: [
    { title: "Restaurants & Dine-In Experiences", text: "Respond to customer enquiries, share menu information, announce special events, and communicate updates about your restaurant." },
    { title: "Cafés & Bakeries", text: "Promote seasonal favourites, new launches, festive collections, and limited-time offers to keep your customers interested in what's next." },
    { title: "Cloud Kitchens & Takeaway Businesses", text: "Manage incoming enquiries, communicate relevant order information, and reach previous customers with timely updates and promotions." },
    { title: "Quick-Service Restaurants", text: "Share combo offers, highlight popular items, announce new menu additions, and communicate updates efficiently during busy periods." },
    { title: "Food Delivery Businesses", text: "Keep customers informed about relevant service updates and delivery information while making it easier to manage incoming enquiries." },
    { title: "Food & Beverage Brands", text: "Promote new products, introduce seasonal offerings, communicate availability, and build ongoing relationships with your customer base." },
  ],
  summary: "",
};

export const restaurantsAudience: SectionDef<CardsData> = {
  key: "restaurants.audience",
  label: "Who it is for",
  page: "Restaurants",
  defaults: RESTAURANTS_AUDIENCE_DEFAULTS,
  fields: cardsFields("Business types", { pill: true }),
};
