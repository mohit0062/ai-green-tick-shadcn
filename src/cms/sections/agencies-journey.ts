import type { SectionDef } from "@/lib/cms/schema";
import { cardsFields, type CardsData } from "./industry-fields";

/** "Keep every conversation moving forward": five steps from Attract to Retain. */
export const AGENCIES_JOURNEY_DEFAULTS: CardsData = {
  pill: "",
  title: "Keep Every Conversation Moving Forward.",
  intro: [{ text: "Customer relationships don't end when a lead comes in or a campaign goes live. The real opportunity lies in how you respond, follow up, and maintain engagement." }],
  cards: [
    { title: "Attract", text: "Bring prospective customers into conversations through relevant campaigns and Click-to-WhatsApp ads." },
    { title: "Engage", text: "Answer questions, share information, and help prospects understand your products or services." },
    { title: "Follow Up", text: "Use automated workflows to maintain timely communication with interested prospects." },
    { title: "Support", text: "Manage customer enquiries and help your team respond more efficiently." },
    { title: "Retain", text: "Stay connected with existing customers through relevant updates and ongoing engagement." },
  ],
  summary: "Create a more consistent customer experience from the first interaction onwards.",
};

export const agenciesJourney: SectionDef<CardsData> = {
  key: "agencies.journey",
  label: "Keep conversations moving (steps)",
  page: "Agencies",
  defaults: AGENCIES_JOURNEY_DEFAULTS,
  fields: cardsFields("Steps", { pill: true }),
};
