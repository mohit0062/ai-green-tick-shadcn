"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { LinkButton } from "./cta-buttons";

type Plan = {
  tier: "basic" | "pro" | "premium" | "unlimited";
  name: string;
  tagline: string;
  price: string;
  description: string;
  highlights: string[];
  cta: string;
  popular?: boolean;
};

const plans: Plan[] = [
  {
    tier: "basic",
    name: "Basic",
    tagline: "For businesses getting started",
    price: "₹1,500",
    description:
      "A starting point for businesses looking to establish their WhatsApp communication and manage customer engagement.",
    highlights: [
      "WhatsApp Business API access",
      "Customer communication tools",
      "Campaign and broadcast capabilities",
      "Contact management",
      "Automation capabilities",
    ],
    cta: "Get Started",
  },
  {
    tier: "pro",
    name: "Pro",
    tagline: "For businesses ready to grow",
    price: "₹3,200",
    description:
      "Bring your customer communication, campaigns and automation into a more organised workflow as your business grows.",
    highlights: [
      "Everything in Basic",
      "Advanced campaign capabilities",
      "Expanded automation workflows",
      "Team collaboration capabilities",
      "Customer engagement insights",
    ],
    cta: "Choose Pro",
  },
  {
    tier: "premium",
    name: "Premium",
    tagline: "For businesses scaling engagement",
    price: "₹9,100",
    description:
      "Manage growing customer interactions with more advanced communication, automation and team management capabilities.",
    highlights: [
      "Everything in Pro",
      "Advanced chatbot workflows",
      "AI-powered communication capabilities",
      "Enhanced reporting and analytics",
      "Expanded team and operational capabilities",
    ],
    cta: "Choose Premium",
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
      "Everything in Premium",
      "Higher usage and operational limits",
      "Advanced platform capabilities",
      "Expanded integration requirements",
      "Priority business support",
    ],
    cta: "Talk to Sales",
  },
];

function PricingCard({ plan, yearly }: { plan: Plan; yearly: boolean }) {
  const icon = <div className={`xb-iem--icon pricing-tier-icon pricing-tier-icon--${plan.tier}`} aria-hidden="true" />;

  return (
    <Card
      className={cn(
        // Neutralize Card defaults the original card doesn't set (gap, ring, font-size, color).
        "fs-pricing-item pricing_block gap-0 overflow-visible text-[length:inherit] text-inherit ring-0",
        yearly && "active"
      )}
    >
      <div className="xb-item--holder">
        <div className="xb-item--top ul_li_between">
          <div className="xb-item--content">
            {plan.popular ? (
              <div className="pricing-featured-heading">
                {icon}
                <Badge className="api-eyebrow pricing-popular h-auto leading-[inherit]">Most Popular</Badge>
              </div>
            ) : (
              icon
            )}
            <h3 className="xb-item--title">{plan.name}</h3>
            <p className="xb-item--text">{plan.tagline}</p>
          </div>
          <div className="xb-item--price_box pricing_amount_monthly">
            <p className="pricing-monthly-line">
              <span className="xb-item--price">{plan.price}</span> <span className="xb-item--text">/ month</span>
            </p>
          </div>
          <div className="xb-item--price_box pricing_amount_yearly">
            <p className="pricing-quote">Contact sales</p>
            <span className="xb-item--text">For yearly pricing</span>
          </div>
        </div>
        <p className="pricing-plan-description">{plan.description}</p>
      </div>
      <div className="xb-item--list_box">
        <h4 className="xb-item--list_title">Plan highlights</h4>
        <ul className="xb-item--list list-unstyled">
          {plan.highlights.map((h) => (
            <li key={h}>
              <img src="/assets/img/icon/check-primary04.svg" alt="" /> {h}
            </li>
          ))}
        </ul>
      </div>
      <div className="xb-item--btn">
        <LinkButton href={plan.cta === "Talk to Sales" ? "/contact" : "https://ai-greentick-dashboard-one.vercel.app/signup"}>
          {plan.cta}
        </LinkButton>
      </div>
    </Card>
  );
}

export function PricingSection() {
  const [yearly, setYearly] = React.useState(false);

  return (
    <div id="api-product" className="pricing-page">
      <section className="pricing pos-rel pt-125" id="pricing">
        <div className="container mxw-1330">
          <div className="fs-pricing-wrapper">
            <div className="sec-title text-center mb-65 plr-20">
              <h2 className="title wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms">
                Choose the Right Plan for Your Business
              </h2>
              <p>
                Whether you&apos;re a growing business or managing communication at scale, find a plan that works for
                your requirements.
              </p>
            </div>
            <div className="fs-pricing-inner pos-rel z-1 plr-20 pb-130" style={{ backgroundColor: "#d1fae5" }}>
              <div className="fs-pricing-wrap">
                <div className="row mt-none-30 pricing-plan-grid">
                  {plans.map((plan) => (
                    <div key={plan.tier} className="col-md-6 col-xl-3 mt-30">
                      <PricingCard plan={plan} yearly={yearly} />
                    </div>
                  ))}
                </div>
                <p className="pricing-reference-note text-center">
                  Prices exclude GST and WhatsApp messaging charges.
                </p>
              </div>
              <div className="xb-section-shape">
                {["fea-shape01", "fea-shape02", "fea-shape03", "fea-shape04"].map((s, i) => (
                  <div key={s} className={`shape shape--${i + 1}`}>
                    <img src={`/assets/img/shape/${s}.png`} alt="" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="xb-dot-box">
          <span />
          <span />
        </div>
      </section>
    </div>
  );
}
