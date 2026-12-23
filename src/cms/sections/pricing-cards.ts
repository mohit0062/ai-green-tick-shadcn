import type { SectionDef } from "@/lib/cms/schema";

const SIGNUP = "https://ai-greentick-dashboard-one.vercel.app/signup";

export type PricingCardData = {
  tier: "basic" | "pro" | "premium" | "unlimited";
  name: string;
  tagline: string;
  price: string;
  description: string;
  /** `limit: true` highlights are hidden on Home. */
  highlights: { text: string; limit: boolean }[];
  ctaLabel: string;
  ctaHref: string;
  /** Internal links use the Next.js router. */
  ctaInternal: boolean;
  popular: boolean;
};

const h = (text: string, limit = false) => ({ text, limit });

/** The plan cards shared by Home (`home.pricing`) and /pricing (`pricing.plans`). Edited once, here. */
export const PRICING_CARDS_DEFAULTS: { plans: PricingCardData[] } = {
  plans: [
    {
      tier: "basic",
      name: "Basic",
      tagline: "For businesses getting started",
      price: "₹1,500",
      description: "A starting point for businesses looking to establish their WhatsApp communication and manage customer engagement.",
      highlights: [
        h("WhatsApp Business API access"),
        h("Customer communication tools"),
        h("Campaign and broadcast capabilities"),
        h("Contact management"),
        h("Automation capabilities"),
      ],
      ctaLabel: "Get Started",
      ctaHref: SIGNUP,
      ctaInternal: false,
      popular: false,
    },
    {
      tier: "pro",
      name: "Pro",
      tagline: "For businesses ready to grow",
      price: "₹3,200",
      description: "Bring your customer communication, campaigns and automation into a more organised workflow as your business grows.",
      highlights: [
        h("Everything in Basic"),
        h("Advanced campaign capabilities"),
        h("Expanded automation workflows"),
        h("Team collaboration capabilities"),
        h("Customer engagement insights"),
      ],
      ctaLabel: "Choose Pro",
      ctaHref: SIGNUP,
      ctaInternal: false,
      popular: false,
    },
    {
      tier: "premium",
      name: "Premium",
      tagline: "For businesses scaling engagement",
      price: "₹9,100",
      description: "Manage growing customer interactions with more advanced communication, automation and team management capabilities.",
      highlights: [
        h("Everything in Pro"),
        h("Advanced chatbot workflows"),
        h("AI-powered communication capabilities"),
        h("Enhanced reporting and analytics"),
        h("Expanded team and operational capabilities"),
      ],
      ctaLabel: "Choose Premium",
      ctaHref: SIGNUP,
      ctaInternal: false,
      popular: true,
    },
    {
      tier: "unlimited",
      name: "Unlimited",
      tagline: "For high-volume business operations",
      price: "₹45,000",
      description: "Designed for businesses with larger communication requirements, multiple workflows and growing operational complexity.",
      highlights: [
        h("Everything in Premium"),
        h("Higher usage and operational limits", true),
        h("Advanced platform capabilities"),
        h("Expanded integration requirements"),
        h("Priority business support"),
      ],
      ctaLabel: "Talk to Sales",
      ctaHref: "/contact",
      ctaInternal: true,
      popular: false,
    },
  ],
};

export const pricingCards: SectionDef<typeof PRICING_CARDS_DEFAULTS> = {
  key: "pricing.cards",
  label: "Plan cards (Home and Pricing)",
  page: "Pricing",
  defaults: PRICING_CARDS_DEFAULTS,
  fields: [
    {
      name: "plans",
      type: "list",
      label: "Plans",
      max: 8,
      help: "Shown on Home and on the Pricing page. The icon follows the tier.",
      fields: [
        {
          name: "tier",
          type: "select",
          label: "Tier (sets the icon)",
          options: [
            { value: "basic", label: "Basic" },
            { value: "pro", label: "Pro" },
            { value: "premium", label: "Premium" },
            { value: "unlimited", label: "Unlimited" },
          ],
        },
        { name: "name", type: "text", label: "Name", min: 1, max: 40 },
        { name: "tagline", type: "text", label: "Tagline", min: 1, max: 100 },
        { name: "price", type: "text", label: "Price (shown before + GST)", min: 1, max: 30 },
        { name: "description", type: "textarea", label: "Description", min: 1, max: 300 },
        {
          name: "highlights",
          type: "list",
          label: "Highlights",
          max: 12,
          fields: [
            { name: "text", type: "text", label: "Text", min: 1, max: 120 },
            { name: "limit", type: "boolean", label: "Hide on Home" },
          ],
        },
        { name: "ctaLabel", type: "text", label: "Button label", min: 1, max: 40 },
        { name: "ctaHref", type: "link", label: "Button link" },
        { name: "ctaInternal", type: "boolean", label: "Link is a page on this site" },
        { name: "popular", type: "boolean", label: "Show the Most Popular badge" },
      ],
    },
  ],
};
