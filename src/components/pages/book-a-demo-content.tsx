// Generated from sastik-frontend/book-a-demo.html — markup ported to JSX with shadcn components.
// Text, links and icons come from the CMS sections bookademo.* (src/cms/sections/bookademo-*.ts); with an empty DB the defaults equal the original.
// The form (DemoBookingForm) belongs to part A and is not a CMS section.
import { CtaSection } from "@/components/shared/cta-section";
import { Button } from "@/components/ui/button";
import { LegacyCard } from "@/components/legacy/legacy-ui";
import { FaqSection } from "@/components/home/faq-section";
import { DemoBookingForm } from "./demo-booking-form";
import { getSection } from "@/lib/cms/get-section";
import { BOOKADEMO_HERO_DEFAULTS } from "@/cms/sections/bookademo-hero";
import { BOOKADEMO_FEATURES_DEFAULTS } from "@/cms/sections/bookademo-features";
import { BOOKADEMO_GOALS_DEFAULTS } from "@/cms/sections/bookademo-goals";
import { BOOKADEMO_MIGRATION_DEFAULTS } from "@/cms/sections/bookademo-migration";
import { BOOKADEMO_WHY_DEFAULTS } from "@/cms/sections/bookademo-why";
import { BOOKADEMO_FAQ_DEFAULTS } from "@/cms/sections/bookademo-faq";
import { BOOKADEMO_CTA_DEFAULTS } from "@/cms/sections/bookademo-cta";

export async function BookADemoContent() {
  const [hero, features, goals, migration, why, faq, cta] = await Promise.all([
    getSection("bookademo.hero", BOOKADEMO_HERO_DEFAULTS),
    getSection("bookademo.features", BOOKADEMO_FEATURES_DEFAULTS),
    getSection("bookademo.goals", BOOKADEMO_GOALS_DEFAULTS),
    getSection("bookademo.migration", BOOKADEMO_MIGRATION_DEFAULTS),
    getSection("bookademo.why", BOOKADEMO_WHY_DEFAULTS),
    getSection("bookademo.faq", BOOKADEMO_FAQ_DEFAULTS),
    getSection("bookademo.cta", BOOKADEMO_CTA_DEFAULTS),
  ]);
  return (
    <div id="book-a-demo-page" className="demo-page">
      <section className="demo-hero">
        <div className="container mxw-1330">
          <div className="plr-20">
            <div className="demo-hero-grid">
              <div className="demo-hero-copy">
                {" "}
                <span className="demo-pill-badge">
                  <i className="fa-brands fa-whatsapp" aria-hidden="true"></i> {hero.badge}
                </span>{" "}
                <h1>{hero.title}</h1> <p className="demo-hero-lead">{hero.lead}</p> <p>{hero.paragraph1}</p>{" "}
                <p>{hero.paragraph2}</p> <p className="demo-hero-cta-line">{hero.ctaLine}</p>
                <div className="demo-hero-highlights">
                  {hero.highlights.map((h, i) => (
                    <div key={i} className="demo-hero-highlight">
                      <i className="fa-solid fa-circle-check" aria-hidden="true"></i> {h.text}
                    </div>
                  ))}{" "}
                </div>{" "}
              </div>
              <div id="demo-form" className="demo-form-card">
                <div className="demo-form-header">
                  {" "}
                  <h2>{hero.formTitle}</h2> <p>{hero.formText}</p>{" "}
                </div>
                <DemoBookingForm />{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="demo-section">
        <div className="container mxw-1330">
          <div className="plr-20">
            <div className="demo-section-header">
              {" "}
              <h2>{features.title}</h2> <p>{features.text}</p>{" "}
            </div>
            <div className="demo-bento-grid">
              {features.cards.map((c, i) => (
                <LegacyCard key={i} className="demo-bento-card">
                  {" "}
                  <span className="demo-icon-box">
                    <i className={c.icon} aria-hidden="true"></i>
                  </span>{" "}
                  <h3>{c.title}</h3> <p>{c.text}</p>
                </LegacyCard>
              ))}{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="demo-section demo-section--soft">
        <div className="container mxw-1330">
          <div className="plr-20">
            <div className="demo-section-header">
              {" "}
              <h2>{goals.title}</h2> <p>{goals.text}</p>{" "}
            </div>
            <div className="demo-goals-grid">
              {goals.cards.map((c, i) => (
                <LegacyCard key={i} className="demo-goal-card">
                  {" "}
                  <h3>{c.title}</h3> <p>{c.text}</p>{" "}
                  <span className="demo-icon-box">
                    <i className={c.icon} aria-hidden="true"></i>
                  </span>
                </LegacyCard>
              ))}{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="demo-section">
        <div className="container mxw-1330">
          <div className="plr-20">
            <div className="demo-migration-box">
              <div className="demo-migration-copy">
                {" "}
                <h2>{migration.title}</h2> <p className="demo-migration-lead">{migration.lead}</p>{" "}
                <p>{migration.text}</p>{" "}
              </div>
              <div className="demo-migration-action">
                {" "}
                <Button
                  variant="fintech"
                  size="fintech"
                  className="shrink gap-0 thm-btn fintech-btn"
                  nativeButton={false}
                  render={<a href={migration.buttonHref} />}
                >
                  {migration.buttonLabel}
                </Button>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="demo-section demo-section--soft">
        <div className="container mxw-1330">
          <div className="plr-20">
            <div className="demo-section-header">
              {" "}
              <h2>{why.title}</h2>{" "}
            </div>
            <div className="demo-why-grid">
              {why.items.map((it, i) => (
                <div key={i} className="demo-why-item">
                  {" "}
                  <span className="demo-why-check">
                    <i className="fa-solid fa-check" aria-hidden="true"></i>
                  </span>{" "}
                  <p>{it.text}</p>{" "}
                </div>
              ))}{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <FaqSection items={faq.items.map((it) => ({ q: it.q, a: <p>{it.a}</p> }))} />
      <CtaSection
        id="book-cta"
        title={cta.title}
        paragraphs={cta.paragraphs.map((p) => p.text)}
        primary={{ label: cta.primaryLabel, href: cta.primaryHref }}
        secondary={{ label: cta.secondaryLabel, href: cta.secondaryHref }}
      />{" "}
    </div>
  );
}
