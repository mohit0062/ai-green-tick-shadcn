import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/legacy/legacy-ui";
import { cn } from "@/lib/utils";
import type { PricingCardData } from "@/cms/sections/pricing-cards";

/** One plan card. The data (shared by Home and /pricing) is the CMS section `pricing.cards`, see src/cms/sections/pricing-cards.ts. */
export type PricingPlan = PricingCardData;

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
          render={plan.ctaInternal ? <Link href={plan.ctaHref} /> : <a href={plan.ctaHref} />}
        >
          {plan.ctaLabel}
        </Button>
      </div>
    </article>
  );
}
