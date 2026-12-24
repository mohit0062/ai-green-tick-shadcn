import { v, type Schema } from "@/lib/validate";

export const FORM_KEYS = ["contact", "demo"] as const;
export type FormKey = (typeof FORM_KEYS)[number];
/** The lead stages, in the order a lead moves through them. Stored in form_submissions.status. */
export const STATUSES = ["new", "contacted", "demo_booked", "won", "lost", "spam"] as const;
export type FormStatus = (typeof STATUSES)[number];
/** Plain words for each stage. */
export const STAGE_LABEL: Record<FormStatus, string> = { new: "New", contacted: "Contacted", demo_booked: "Demo booked", won: "Won", lost: "Lost", spam: "Spam" };

export const COUNTRIES = ["India", "USA", "UK", "Japan"] as const;
export const INDUSTRIES = [
  "E-commerce & Retail",
  "Education & EdTech",
  "Healthcare",
  "Restaurants & Hospitality",
  "Marketing Agency",
  "Real Estate",
  "Travel & Hospitality",
  "Professional Services",
  "Other",
] as const;
export const GOALS = [
  "WhatsApp Business API setup",
  "Marketing campaigns & broadcasts",
  "Chatbot & workflow automation",
  "Shared team inbox",
  "AI-powered customer communication",
  "Complete WhatsApp communication platform",
] as const;
export const API_STATUSES = [
  "Yes, with another provider",
  "Yes, through our own setup",
  "Using WhatsApp Business App",
  "Not yet",
] as const;

const email = v.string({ min: 3, max: 200, pattern: /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/ });
const phone = v.string({ min: 5, max: 30, pattern: /^[0-9+()\-.\s]{5,30}$/ });
/** Hidden fields every public form sends. `hp` is the honeypot (must be empty), `ft` is the fill-time token. */
const guard = { hp: v.optional(v.string({ max: 200 })), ft: v.string({ min: 1, max: 200 }) };

/** An empty text becomes "not given". Country comes from a select, so a blank is normal. */
const blankOr = <T extends string>(s: Schema<T>): Schema<T | undefined> => (input, path) =>
  input === "" || input === undefined || input === null ? { ok: true, value: undefined } : s(input, path);

export const contactSchema = v.object({
  name: v.string({ min: 1, max: 120 }),
  email,
  phone,
  country: blankOr(v.oneOf(COUNTRIES)),
  message: v.string({ min: 1, max: 5000 }),
  subscribe: v.optional(v.boolean()),
  ...guard,
});

export const demoSchema = v.object({
  fullName: v.string({ min: 1, max: 120 }),
  workEmail: email,
  phone,
  company: v.string({ min: 1, max: 160 }),
  website: blankOr(v.string({ max: 300, pattern: /^https?:\/\/[^\s]+$/i })),
  industry: v.oneOf(INDUSTRIES),
  goals: v.optional(v.array(v.oneOf(GOALS), { max: GOALS.length })),
  apiStatus: v.oneOf(API_STATUSES),
  ...guard,
});

type Common = { name: string; email: string; phone: string; consent: boolean; data: Record<string, unknown> };

/** Pulls the guard fields out and maps the form fields to what the table stores. */
export function toRecord(form: FormKey, body: Record<string, unknown>): Common {
  const { hp: _hp, ft: _ft, ...rest } = body;
  if (form === "contact") {
    const { subscribe, ...data } = rest;
    return { name: String(rest.name), email: String(rest.email), phone: String(rest.phone), consent: subscribe === true, data };
  }
  return { name: String(rest.fullName), email: String(rest.workEmail), phone: String(rest.phone), consent: false, data: rest };
}
