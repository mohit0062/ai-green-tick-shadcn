import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/legacy/legacy-ui";
import { cn } from "@/lib/utils";

export type PricingPlan = {
  tier: "basic" | "pro" | "premium" | "unlimited";
  name: string;
  tagline: string;
  price: string;
  description: string;
  /** Highlights marked `limit` are hidden when `hideLimits` is set. */
  highlights: { text: string; limit?: boolean }[];
  cta: { label: string; href: string; internal?: boolean };
  popular?: boolean;
};

const SIGNUP = "https://ai-greentick-dashboard-one.vercel.app/signup";

export const PRICING_PLANS: PricingPlan[] = [
  {
    tier: "basic",
    name: "Basic",
    tagline: "For businesses getting started",
    price: "₹1,500",
    description:
      "A starting point for businesses looking to establish their WhatsApp communication and manage customer engagement.",
    highlights: [
      { text: "WhatsApp Business API access" },
      { text: "Customer communication tools" },
      { text: "Campaign and broadcast capabilities" },
      { text: "Contact management" },
      { text: "Automation capabilities" },
    ],
    cta: { label: "Get Started", href: SIGNUP },
  },
  {
    tier: "pro",
    name: "Pro",
    tagline: "For businesses ready to grow",
    price: "₹3,200",
    description:
      "Bring your customer communication, campaigns and automation into a more organised workflow as your business grows.",
    highlights: [
      { text: "Everything in Basic" },
      { text: "Advanced campaign capabilities" },
      { text: "Expanded automation workflows" },
      { text: "Team collaboration capabilities" },
      { text: "Customer engagement insights" },
    ],
    cta: { label: "Choose Pro", href: SIGNUP },
  },
  {
    tier: "premium",
    name: "Premium",
    tagline: "For businesses scaling engagement",
    price: "₹9,100",
    description:
      "Manage growing customer interactions with more advanced communication, automation and team management capabilities.",
    highlights: [
      { text: "Everything in Pro" },
      { text: "Advanced chatbot workflows" },
      { text: "AI-powered communication capabilities" },
      { text: "Enhanced reporting and analytics" },
      { text: "Expanded team and operational capabilities" },
    ],
    cta: { label: "Choose Premium", href: SIGNUP },
    popular: true,
  },
  {
    tier: "unlimited",
    name: "Unlimited",
    tagline: "For high-volume business operations",
    price: "₹45,000",
    description:
      "Designed for businesses with larger communication requirements, multiple workflows and growing operational complexity.",
    highlights: [
      { text: "Everything in Premium" },
      { text: "Higher usage and operational limits", limit: true },
      { text: "Advanced platform capabilities" },
      { text: "Expanded integration requirements" },
      { text: "Priority business support" },
    ],
    cta: { label: "Talk to Sales", href: "/contact", internal: true },
  },
];

export function PricingCard({
  plan,
  active,
  hideLimits,
}: {
  plan: PricingPlan;
  active?: boolean;
  hideLimits?: boolean;
}) {
  const icon = (
    <div className={`xb-iem--icon pricing-tier-icon pricing-tier-icon--${plan.tier}`} aria-hidden="true"></div>
  );
  const highlights = plan.highlights.filter((h) => !(hideLimits && h.limit));

  return (
    <article className={cn("fs-pricing-item pricing_block", active && "active")}>
      <div className="xb-item--holder">
        <div className="xb-item--top ul_li_between">
          <div className="xb-item--content">
            {plan.popular ? (
              <div className="pricing-featured-heading">
                {icon} <Eyebrow className="api-eyebrow pricing-popular">Most Popular</Eyebrow>
              </div>
            ) : (
              icon
            )}{" "}
            <h3 className="xb-item--title">{plan.name}</h3> <p className="xb-item--text">{plan.tagline}</p>
          </div>
          <div className="xb-item--price_box pricing_amount_monthly">
            <p className="pricing-monthly-line">
              <span className="xb-item--price">{plan.price}</span>{" "}
              <span className="xb-item--text whitespace-nowrap">+ GST</span>
            </p>
          </div>
          <div className="xb-item--price_box pricing_amount_yearly">
            <p className="pricing-quote">Contact sales</p> <span className="xb-item--text">For yearly pricing</span>
          </div>
        </div>
        <p className="pricing-plan-description">{plan.description}</p>
      </div>
      <div className="xb-item--list_box">
        <h4 className="xb-item--list_title">Plan highlights</h4>
        <ul className="xb-item--list list-unstyled">
          {highlights.map((h) => (
            <li key={h.text}>
              <img src="/assets/img/icon/check-primary04.svg" alt="" /> {h.text}
            </li>
          ))}
        </ul>
      </div>
      <div className="xb-item--btn">
        <Button
          variant="fintech"
          size="fintech"
          className="shrink gap-0 thm-btn fintech-btn"
          nativeButton={false}
          render={plan.cta.internal ? <Link href={plan.cta.href} /> : <a href={plan.cta.href} />}
        >
          {plan.cta.label}
        </Button>
      </div>
    </article>
  );
}
