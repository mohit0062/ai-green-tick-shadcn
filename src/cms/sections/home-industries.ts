import type { SectionDef } from "@/lib/cms/schema";

/** The small icon in each card badge follows the card position (6 icons in code). */
export const HOME_INDUSTRIES_DEFAULTS = {
  eyebrow: "Built for your business",
  title: "Different Businesses. Different Conversations. One Platform.",
  industries: [
    {
      title: "E-commerce & Retail",
      text: "Share product updates, promote new collections and manage customer enquiries throughout the buying journey.",
      href: "/ecommerce",
      image: "/assets/img/products/ind-ecommerce.webp",
      alt: "Online clothing-brand owner packing a customer order",
      cta: "Explore e-commerce",
    },
    {
      title: "Education & EdTech",
      text: "Respond to course enquiries, share programme information and communicate with prospective students.",
      href: "/education",
      image: "/assets/img/products/ind-education.webp",
      alt: "Admissions counsellor talking with a student and her father",
      cta: "Explore education",
    },
    {
      title: "Professional Services",
      text: "Capture enquiries, share service information and manage conversations with prospective and existing clients.",
      href: "/#industries",
      image: "/assets/img/products/ind-services.webp",
      alt: "Salon owner booking an appointment over the phone",
      cta: "Explore services",
    },
    {
      title: "Restaurants & Hospitality",
      text: "Communicate menus, offers, booking information and customer updates through WhatsApp.",
      href: "/restaurants",
      image: "/assets/img/products/ind-restaurant.webp",
      alt: "Café owner handing a takeaway order to a delivery rider",
      cta: "Explore restaurants",
    },
    {
      title: "Healthcare",
      text: "Manage appointment enquiries and communicate relevant clinic information through appropriate messaging workflows.",
      href: "/healthcare",
      image: "/assets/img/products/ind-healthcare.webp",
      alt: "Clinic receptionist confirming a patient appointment on the phone",
      cta: "Explore healthcare",
    },
    {
      title: "Marketing Agencies",
      text: "Manage WhatsApp communication and campaign workflows for your clients through a centralised platform.",
      href: "/agencies",
      image: "/assets/img/products/ind-agency.webp",
      alt: "Small agency team collaborating at a shared desk",
      cta: "Explore agencies",
    },
  ],
  ctaLabel: "Explore Industry Solutions",
  ctaHref: "/ecommerce",
};
export type HomeIndustries = typeof HOME_INDUSTRIES_DEFAULTS;

export const homeIndustries: SectionDef<HomeIndustries> = {
  key: "home.industries",
  label: "Industry slider",
  page: "Home",
  defaults: HOME_INDUSTRIES_DEFAULTS,
  fields: [
    { name: "eyebrow", type: "text", label: "Eyebrow", min: 1, max: 60 },
    { name: "title", type: "text", label: "Title", min: 1, max: 200 },
    {
      name: "industries",
      type: "list",
      label: "Industry cards (keep at least 4 so the slider loops)",
      max: 12,
      fields: [
        { name: "title", type: "text", label: "Badge title", min: 1, max: 80 },
        { name: "text", type: "textarea", label: "Card text (this is also the link text)", min: 1, max: 300 },
        { name: "href", type: "link", label: "Link target" },
        { name: "image", type: "image", label: "Photo" },
        { name: "alt", type: "text", label: "Photo description (alt text)", min: 0, max: 200 },
        { name: "cta", type: "text", label: "Button label", min: 1, max: 60 },
      ],
    },
    { name: "ctaLabel", type: "text", label: "Bottom button label", min: 1, max: 60 },
    { name: "ctaHref", type: "link", label: "Bottom button link" },
  ],
};
