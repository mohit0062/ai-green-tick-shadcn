import { PRICING_PLANS, PricingCard } from "@/components/shared/pricing-card";
import { LinkButton } from "./cta-buttons";

export function PricingSection() {
  return (
    <div id="api-product" className="pricing-page gt-hp">
      <section className="pricing pos-rel pt-125" id="pricing">
        <div className="container mxw-1330">
          <div className="fs-pricing-wrapper">
            <div className="sec-title text-center mb-65 plr-20">
              <h2 className="title wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms">
                The Right WhatsApp Tools for Every Stage of Your Business.
              </h2>
              <p>
                Choose a subscription plan that fits your business requirements and access the communication tools you
                need to engage customers, manage conversations and automate workflows.
              </p>
              <p>
                Whether you&apos;re starting with WhatsApp Business API or managing communication at a larger scale, AI
                GreenTick gives your business a connected platform to grow with.
              </p>
            </div>
            <div className="fs-pricing-inner pos-rel z-1 plr-20 pb-130" style={{ backgroundColor: "#d1fae5" }}>
              <div className="fs-pricing-wrap">
                <div className="row mt-none-30 pricing-plan-grid">
                  {PRICING_PLANS.map((plan) => (
                    <div key={plan.tier} className="col-md-6 col-xl-3 mt-30">
                      <PricingCard plan={plan} hideLimits />
                    </div>
                  ))}
                </div>
                <div className="gt-hp-cta">
                  <LinkButton href="/pricing">Explore Pricing</LinkButton>
                  <LinkButton href="/contact" variant="fintechOutline">
                    Talk to Sales
                  </LinkButton>
                </div>
                <p className="pricing-reference-note text-center">
                  Prices exclude GST. WhatsApp messages are bought separately from your plan. See the{" "}
                  <a href="/pricing">pricing page</a> for message rates.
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
