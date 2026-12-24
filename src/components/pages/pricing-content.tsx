// Generated from sastik-frontend/pricing.html — markup ported to JSX with shadcn components.
// Text, links and images come from the CMS sections pricing.* (src/cms/sections/pricing-*.ts); with an empty DB the defaults equal the original.
import { CtaSection } from "@/components/shared/cta-section";
import { signupHref } from "@/lib/cms/signup";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LegacyCard } from "@/components/legacy/legacy-ui";
import { FaqSection } from "@/components/home/faq-section";
import { PricingPlans } from "./pricing-plans";
import { getSection } from "@/lib/cms/get-section";
import { PRICING_HERO_DEFAULTS } from "@/cms/sections/pricing-hero";
import { PRICING_COSTS_DEFAULTS } from "@/cms/sections/pricing-costs";
import { PRICING_CUSTOM_DEFAULTS } from "@/cms/sections/pricing-custom";
import { PRICING_SETUP_DEFAULTS } from "@/cms/sections/pricing-setup";
import { PRICING_FAQ_DEFAULTS } from "@/cms/sections/pricing-faq";
import { PRICING_CTA_DEFAULTS } from "@/cms/sections/pricing-cta";

export async function PricingContent() {
  const [hero, costs, custom, setup, faq, cta] = await Promise.all([
    getSection("pricing.hero", PRICING_HERO_DEFAULTS),
    getSection("pricing.costs", PRICING_COSTS_DEFAULTS),
    getSection("pricing.custom", PRICING_CUSTOM_DEFAULTS),
    getSection("pricing.setup", PRICING_SETUP_DEFAULTS),
    getSection("pricing.faq", PRICING_FAQ_DEFAULTS),
    getSection("pricing.cta", PRICING_CTA_DEFAULTS),
  ]);
  const external = (href: string) => /^(https?:|mailto:|tel:)/.test(href);
  const heroPrimary = <a href={await signupHref(hero.primaryHref)} />;
  const setupHref = await signupHref(setup.buttonHref);
  const heroSecondary = external(hero.secondaryHref) ? <a href={hero.secondaryHref} /> : <Link href={hero.secondaryHref} />;
  const customButton = external(custom.buttonHref) ? <a href={custom.buttonHref} /> : <Link href={custom.buttonHref} />;
  return (
    <div id="api-product" className="pricing-page">
      <section className="breadcrumb pos-rel z-1 pb-65">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-10 col-lg-10 col-md-10">
              <div className="breadcrumb--wrap text-center">
                {" "}
                <h1 className="breadcrumb--title xbFadeUpItem" data-animation-delay="0ms">
                  {" "}
                  <span className="pricing-title-line">{hero.titleLine1}</span>{" "}
                  <span className="pricing-title-line">
                    {hero.titleLine2Start}{" "}
                    <span className="xb-video" aria-hidden="true">
                      {" "}
                      <video loop muted playsInline autoPlay poster="/assets/img/hero/title-video-img.png">
                        {" "}
                        <source src="/assets/img/hero/hero-title-video.mp4" type="video/mp4" />{" "}
                      </video>{" "}
                    </span>{" "}
                    {hero.titleLine2End}
                  </span>{" "}
                  <span className="pricing-title-line">{hero.titleLine3}</span>{" "}
                </h1>
                <div className="pricing-hero-copy">
                  <p>{hero.paragraph1}</p> <p>{hero.paragraph2}</p> <p>{hero.paragraph3}</p>
                </div>
                <div className="api-actions">
                  <Button
                    variant="fintech"
                    size="fintech"
                    className="shrink gap-0 thm-btn fintech-btn"
                    nativeButton={false}
                    render={heroPrimary}
                  >
                    {hero.primaryLabel}
                  </Button>{" "}
                  <Button
                    variant="fintechOutline"
                    size="fintech"
                    className="shrink gap-0 thm-btn fintech-btn fintech-btn--white"
                    nativeButton={false}
                    render={heroSecondary}
                  >
                    {hero.secondaryLabel}
                  </Button>
                </div>{" "}
                <p className="pricing-hero-note">{hero.note}</p>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>
        <div className="breadcrumb-shape">
          <div className="shape shape--1">
            <img src="/assets/img/shape/leftUp-shape01.png" alt="" />
          </div>
          <div className="shape shape--2">
            <img src="/assets/img/shape/rightUp-shape02.png" alt="" />
          </div>
          <div className="shape shape--3"></div>{" "}
        </div>{" "}
      </section>
      <section className="pricing pos-rel pt-125" id="pricing">
        <div className="container mxw-1330">
          <PricingPlans />{" "}
        </div>
        <div className="xb-dot-box">
          {" "}
          <span></span> <span></span>{" "}
        </div>{" "}
      </section>
      <section id="messaging-costs" className="api-section api-soft">
        <div className="container mxw-1330">
          <div className="api-inner">
            <header className="api-intro mx-auto text-center">
              <h2>{costs.title}</h2>
              <p>{costs.text}</p>
            </header>
            <div className="api-card-grid">
              {costs.cards.map((card, i) => (
                <LegacyCard key={i} className="api-card messaging-cost-card">
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </div>{" "}
                  <img
                    className="messaging-cost-visual"
                    src={card.image}
                    width="640"
                    height="426"
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </LegacyCard>
              ))}
            </div>
            <div
              className="api-compare pricing-table"
              id="message-categories"
              role="region"
              aria-label="WhatsApp message categories"
              tabIndex={0}
            >
              <table>
                <thead>
                  <tr>
                    <th scope="col">{costs.categoryHeading}</th>
                    <th scope="col">{costs.usageHeading}</th>
                  </tr>
                </thead>
                <tbody>
                  {costs.categories.map((row, i) => (
                    <tr key={i}>
                      <th scope="row">{row.name}</th>
                      <td>{row.usage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section id="custom-plans" className="api-section">
        <div className="container mxw-1330">
          <div className="api-inner">
            <div className="api-opportunity-layout custom-plans-panel">
              <header className="api-intro">
                {" "}
                <h2>{custom.title}</h2>
                <p>{custom.text}</p>
                <div className="api-actions">
                  <Button
                    variant="fintech"
                    size="fintech"
                    className="shrink gap-0 thm-btn fintech-btn"
                    nativeButton={false}
                    render={customButton}
                  >
                    {custom.buttonLabel}
                  </Button>
                </div>{" "}
              </header>
              <div className="api-opportunity-cards">
                {custom.cards.map((card, i) => (
                  <LegacyCard key={i} className="api-opportunity-card">
                    <div className="api-icon">
                      <i className={card.icon} aria-hidden="true"></i>
                    </div>
                    <div>
                      <h3>{card.title}</h3>
                      <p>{card.text}</p>
                    </div>
                  </LegacyCard>
                ))}{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section id="setup" className="api-section">
        <div className="container mxw-1330">
          <div className="api-inner">
            <header className="api-intro">
              <h2>{setup.title}</h2>
              <p>{setup.text}</p>
            </header>
            <ol className="api-steps pricing-setup-steps">
              {setup.steps.map((step, i) => (
                <li key={i}>
                  <div className="setup-step-number" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="setup-step-card">
                    {" "}
                    <span className="setup-step-icon" aria-hidden="true">
                      <i className={step.icon}></i>
                    </span>{" "}
                    <h3>{step.title}</h3> <p>{step.text}</p>{" "}
                  </div>{" "}
                </li>
              ))}{" "}
            </ol>
            <div className="api-callout pricing-setup-callout">
              <div className="setup-migration">
                <div>
                  {" "}
                  <h3>{setup.calloutTitle}</h3> <p>{setup.calloutText}</p>{" "}
                  <p className="setup-fee">
                    <i className="fa-solid fa-circle-check" aria-hidden="true"></i> {setup.feeText}
                  </p>{" "}
                </div>{" "}
              </div>{" "}
              <Button
                variant="fintech"
                size="fintech"
                className="shrink gap-0 thm-btn fintech-btn"
                nativeButton={false}
                render={<a href={setupHref} />}
              >
                {setup.buttonLabel}
              </Button>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <FaqSection items={faq.items.map((it) => ({ q: it.q, a: <p>{it.a}</p> }))} />
      <CtaSection title={cta.title} paragraphs={cta.paragraphs.map((p) => p.text)} note={cta.note} />{" "}
    </div>
  );
}
