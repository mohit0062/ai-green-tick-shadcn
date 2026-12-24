import type { SectionDef } from "@/lib/cms/schema";
import { heroFields, type HeroData } from "./industry-fields";

/** Top block of /restaurants: title, intro, two buttons, picture and the chat bubble on it. */
export const RESTAURANTS_HERO_DEFAULTS: HeroData = {
  pill: "WhatsApp Automation for Restaurants & Food Businesses",
  title: "Turn Conversations into Orders. Give Customers More Reasons to Come Back.",
  lead: "Make it easier for customers to discover your menu, enquire about your offerings, and stay connected with your food business.",
  body: "AI GreenTick helps restaurants, cafés, cloud kitchens, and food brands automate customer communication, promote their offerings, and build lasting customer relationships through WhatsApp.",
  primaryLabel: "Get Started",
  primaryHref: "/contact",
  secondaryLabel: "Talk to Our Team",
  secondaryHref: "/contact",
  note: "More meaningful conversations. Better customer experiences. More opportunities to grow.",
  image: "/assets/img/hero/restaurant-whatsapp.webp",
  alt: "Restaurant owner checking a phone beside a takeaway order",
  messageTitle: "Order ready for pickup",
  messageText: "Your family meal is ready at the counter.",
};

export const restaurantsHero: SectionDef<HeroData> = {
  key: "restaurants.hero",
  label: "Top banner",
  page: "Restaurants",
  defaults: RESTAURANTS_HERO_DEFAULTS,
  fields: heroFields({ pill: true, message: true }),
};
