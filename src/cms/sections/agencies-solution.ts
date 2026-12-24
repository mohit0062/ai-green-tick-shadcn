import type { SectionDef } from "@/lib/cms/schema";
import { cardsFields, type CardsData } from "./industry-fields";

/** "Less time managing conversations": intro text and four cards. */
export const AGENCIES_SOLUTION_DEFAULTS: CardsData = {
  pill: "",
  title: "Less Time Managing Conversations. More Time Growing Your Business.",
  intro: [
    { text: "Marketing agencies need to engage leads, nurture prospects, and deliver meaningful results for clients. IT companies need to manage enquiries, support customers, and communicate important updates efficiently." },
    { text: "But when conversations are scattered across inboxes and follow-ups rely on manual effort, opportunities can get missed." },
    { text: "AI GreenTick helps bring customer communication and automation together in one accessible platform." },
  ],
  cards: [
    { title: "Missed follow-ups?", text: "Automate routine communication to keep conversations moving." },
    { title: "Repetitive customer queries?", text: "Use chatbots and automated responses to handle common questions." },
    { title: "Growing communication volumes?", text: "Manage enquiries through a shared team inbox." },
    { title: "Campaigns that need better engagement?", text: "Reach opted-in audiences with relevant WhatsApp broadcasts." },
  ],
  summary: "",
};

export const agenciesSolution: SectionDef<CardsData> = {
  key: "agencies.solution",
  label: "Less time managing conversations",
  page: "Agencies",
  defaults: AGENCIES_SOLUTION_DEFAULTS,
  fields: cardsFields("Cards", { pill: true }),
};
