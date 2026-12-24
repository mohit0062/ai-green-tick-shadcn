import { PricingPlanGrid } from "@/components/shared/pricing-plan-grid";
import { getSection } from "@/lib/cms/get-section";
import { signupPlans } from "@/lib/cms/signup";
import { PRICING_PLANS_DEFAULTS } from "@/cms/sections/pricing-plans";
import { PRICING_CARDS_DEFAULTS } from "@/cms/sections/pricing-cards";

export async function PricingPlans() {
  const c = await getSection("pricing.plans", PRICING_PLANS_DEFAULTS);
  const cards = await getSection("pricing.cards", PRICING_CARDS_DEFAULTS);
  return (
    <div className="fs-pricing-wrapper">
      <div className="sec-title text-center mb-65 plr-20">
        {" "}
        <h2 className="title wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms">
          {c.title}
        </h2>{" "}
        <p>{c.text}</p>{" "}
      </div>
      <div className="fs-pricing-inner pos-rel z-1 plr-20 pb-130" style={{ backgroundColor: "#d1fae5" }}>
        <div className="fs-pricing-wrap">
          <PricingPlanGrid plans={await signupPlans(cards.plans)} />
          <p className="pricing-reference-note text-center">{c.note}</p>{" "}
        </div>
        <div className="xb-section-shape">
          <div className="shape shape--1">
            {" "}
            <img src="/assets/img/shape/fea-shape01.png" alt="" />{" "}
          </div>
          <div className="shape shape--2">
            {" "}
            <img src="/assets/img/shape/fea-shape02.png" alt="" />{" "}
          </div>
          <div className="shape shape--3">
            {" "}
            <img src="/assets/img/shape/fea-shape03.png" alt="" />{" "}
          </div>
          <div className="shape shape--4">
            {" "}
            <img src="/assets/img/shape/fea-shape04.png" alt="" />{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}
