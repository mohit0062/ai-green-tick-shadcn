import type { SectionDef } from "@/lib/cms/schema";
import { heroFields, type HeroData } from "./industry-fields";

/** Top block of /agencies: title, intro, two buttons, picture and the chat bubble on it. */
export const AGENCIES_HERO_DEFAULTS: HeroData = {
  pill: "WhatsApp Automation for Marketing Agencies & IT Companies",
  title: "Turn Conversations into Business Opportunities.",
  lead: "Generate leads, automate customer communication, and build stronger client relationships with AI GreenTick.",
  body: "Whether you're managing campaigns for multiple brands or delivering technology solutions to growing businesses, AI GreenTick helps you streamline conversations, automate repetitive tasks, and engage customers through WhatsApp.",
  primaryLabel: "Get Started",
  primaryHref: "/contact",
  secondaryLabel: "Talk to Our Team",
  secondaryHref: "/contact",
  note: "Smarter communication. Streamlined workflows. More opportunities to grow.",
  image: "/assets/img/hero/agency-whatsapp.webp",
  alt: "Agency teammates reviewing a lead on a phone",
  messageTitle: "New demo enquiry",
  messageText: "Assigned to the sales team",
};

export const agenciesHero: SectionDef<HeroData> = {
  key: "agencies.hero",
  label: "Top banner",
  page: "Agencies",
  defaults: AGENCIES_HERO_DEFAULTS,
  fields: heroFields({ pill: true, message: true }),
};
