import type { SectionDef } from "@/lib/cms/schema";
import { cardsFields, type CardsData } from "./industry-fields";

/** "Your next order could come from a customer who already knows you": five cards. */
export const RESTAURANTS_REPEAT_DEFAULTS: CardsData = {
  pill: "",
  title: "Your Next Order Could Come from a Customer Who Already Knows You.",
  intro: [
    { text: "Winning a new customer takes effort. Giving an existing customer a reason to return can be just as valuable." },
    { text: "With AI GreenTick, you can keep your food business on your customers' radar through timely, relevant communication." },
  ],
  cards: [
    { title: "Promote New Menu Additions", text: "Introduce new dishes, beverages, desserts, and seasonal specials to interested customers." },
    { title: "Bring Back Inactive Customers", text: "Reconnect with customers who haven't ordered recently through relevant campaigns and offers." },
    { title: "Make Every Occasion an Opportunity", text: "Promote festive menus, weekend specials, family meal deals, and other timely offerings." },
    { title: "Encourage Customer Feedback", text: "Invite customers to share their experience after an interaction or order, helping your team understand what works and what needs attention." },
    { title: "Build Lasting Customer Relationships", text: "Stay connected with your audience beyond a single purchase through useful updates and relevant communication." },
  ],
  summary: "Turn one-time interactions into opportunities for lasting customer relationships.",
};

export const restaurantsRepeat: SectionDef<CardsData> = {
  key: "restaurants.repeat",
  label: "Repeat orders",
  page: "Restaurants",
  defaults: RESTAURANTS_REPEAT_DEFAULTS,
  fields: cardsFields("Cards", { pill: true }),
};
