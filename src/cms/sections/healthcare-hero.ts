import type { SectionDef } from "@/lib/cms/schema";
import { heroFields, type HeroData } from "./industry-fields";

/** Top block of /healthcare: title, intro, two buttons, picture and the chat bubble on it. */
export const HEALTHCARE_HERO_DEFAULTS: HeroData = {
  pill: "WhatsApp Business Platform for Healthcare",
  title: "Simplify Patient Communication. Transform Healthcare Experiences.",
  lead: "Deliver timely updates, manage patient enquiries, and automate routine communication with AI GreenTick.",
  body: "From appointment enquiries and consultation reminders to service updates and patient follow-ups, bring your healthcare communication together on one easy-to-use WhatsApp platform.",
  primaryLabel: "Get Started",
  primaryHref: "/contact",
  secondaryLabel: "Talk to Our Team",
  secondaryHref: "/contact",
  note: "Smarter communication. Streamlined operations. Better patient engagement.",
  image: "/assets/img/hero/healthcare-reception.webp",
  alt: "Clinic receptionist helping a visitor at a reception desk",
  messageTitle: "Appointment confirmed",
  messageText: "Tomorrow at 10:30 AM",
};

export const healthcareHero: SectionDef<HeroData> = {
  key: "healthcare.hero",
  label: "Top banner",
  page: "Healthcare",
  defaults: HEALTHCARE_HERO_DEFAULTS,
  fields: heroFields({ pill: true, message: true }),
};
