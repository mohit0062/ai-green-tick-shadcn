import { PricingPlanGrid } from "@/components/shared/pricing-plan-grid";
import { LinkButton } from "./cta-buttons";
import { signupHref, signupPlans } from "@/lib/cms/signup";
import { getSection } from "@/lib/cms/get-section";
import { HOME_PRICING_DEFAULTS } from "@/cms/sections/home-pricing";
import { PRICING_CARDS_DEFAULTS } from "@/cms/sections/pricing-cards";

/** Text comes from the CMS section "home.pricing". The plan cards come from the shared plan list. */
export async function PricingSection() {
  const c = await getSection("home.pricing", HOME_PRICING_DEFAULTS);
  const cards = await getSection("pricing.cards", PRICING_CARDS_DEFAULTS);
  return (
    <div id="api-product" className="pricing-page gt-hp">
      <section className="pricing pos-rel pt-125" id="pricing">
        <div className="container mxw-1330">
          <div className="fs-pricing-wrapper">
            <div className="sec-title text-center mb-65 plr-20">
              <h2 className="title wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms">
                {c.title}
              </h2>
              <p>{c.paragraph1}</p>
              <p>{c.paragraph2}</p>
            </div>
            <div className="fs-pricing-inner pos-rel z-1 plr-20 pb-130" style={{ backgroundColor: "#d1fae5" }}>
              <div className="fs-pricing-wrap">
                <PricingPlanGrid plans={await signupPlans(cards.plans)} hideLimits />
                <div className="gt-hp-cta">
                  <LinkButton href={await signupHref(c.primaryHref)}>{c.primaryLabel}</LinkButton>
                  <LinkButton href={c.secondaryHref} variant="fintechOutline">
                    {c.secondaryLabel}
                  </LinkButton>
                </div>
                <p className="pricing-reference-note text-center">
                  {c.noteBefore} <a href={c.noteHref}>{c.noteLink}</a> {c.noteAfter}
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
