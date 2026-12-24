import type { SectionDef } from "@/lib/cms/schema";
import { altText, cardList, longText, paragraphs, picture, text, type Card, type Para } from "./industry-fields";

/** "Let automation handle the routine": text, a picture and a list of five tasks. */
export type RestaurantsAutomation = {
  title: string;
  paragraphs: Para[];
  image: string;
  alt: string;
  caption: string;
  tasks: Card[];
  summary: string;
};

export const RESTAURANTS_AUTOMATION_DEFAULTS: RestaurantsAutomation = {
  title: "Let Automation Handle the Routine.",
  paragraphs: [
    { text: "Your team has food to prepare, orders to manage, and customers to serve. Repetitive messages shouldn't take up more time than necessary." },
    { text: "AI GreenTick helps automate everyday communication so your team can focus on running the business." },
  ],
  image: "/assets/img/feature/restaurant-inbox-tour.gif",
  alt: "Dashboard opens Restaurant Support and shows the team coordinating an order pickup",
  caption: "Sample restaurant conversation",
  tasks: [
    { title: "Answer Common Questions", text: "Provide automated responses to frequently asked questions about your menu, location, timings, and services." },
    { title: "Manage Incoming Enquiries", text: "Bring customer conversations together and make it easier for your team to respond." },
    { title: "Share Timely Updates", text: "Automate relevant notifications and communication workflows based on your business requirements." },
    { title: "Run Campaigns Efficiently", text: "Reach opted-in customers with new launches, special offers, and seasonal promotions." },
    { title: "Simplify Follow-Ups", text: "Create workflows for repetitive interactions and customer engagement." },
  ],
  summary: "Less time spent on repetitive messages. More time focused on your customers.",
};

export const restaurantsAutomation: SectionDef<RestaurantsAutomation> = {
  key: "restaurants.automation",
  label: "Let automation handle the routine",
  page: "Restaurants",
  defaults: RESTAURANTS_AUTOMATION_DEFAULTS,
  fields: [
    text("title", "Section title", 200),
    paragraphs("paragraphs", "Paragraphs", 3),
    picture("image", "Picture"),
    altText(),
    text("caption", "Caption under the picture", 160),
    cardList("tasks", "Task list", 10),
    longText("summary", "Closing line", 300),
  ],
};
