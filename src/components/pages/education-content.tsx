// Text, links and pictures come from the CMS sections education.* (defaults = the original page).
import { getSection } from "@/lib/cms/get-section";
import { LegacyCard } from "@/components/legacy/legacy-ui";
import { Block, Heading, HeroButtons, CardsBlock, FeaturesBlock, InboxBlock, Cta } from "@/components/pages/industry-parts";
import { EDUCATION_HERO_DEFAULTS } from "@/cms/sections/education-hero";
import { EDUCATION_SOLUTION_DEFAULTS } from "@/cms/sections/education-solution";
import { EDUCATION_FEATURES_DEFAULTS } from "@/cms/sections/education-features";
import { EDUCATION_JOURNEY_DEFAULTS } from "@/cms/sections/education-journey";
import { EDUCATION_AUDIENCE_DEFAULTS } from "@/cms/sections/education-audience";
import { EDUCATION_FOLLOWUPS_DEFAULTS } from "@/cms/sections/education-followups";
import { EDUCATION_INBOX_DEFAULTS } from "@/cms/sections/education-inbox";
import { EDUCATION_SUPPORT_DEFAULTS } from "@/cms/sections/education-support";
import { EDUCATION_CTA_DEFAULTS } from "@/cms/sections/education-cta";

const FOLLOWUP_ICONS = ["comment-dots", "calendar-check", "bullhorn", "bell", "arrows-rotate"];

export async function EducationContent() {
  const [hero, solution, features, journey, audience, followups, inbox, support, cta] = await Promise.all([
    getSection("education.hero", EDUCATION_HERO_DEFAULTS),
    getSection("education.solution", EDUCATION_SOLUTION_DEFAULTS),
    getSection("education.features", EDUCATION_FEATURES_DEFAULTS),
    getSection("education.journey", EDUCATION_JOURNEY_DEFAULTS),
    getSection("education.audience", EDUCATION_AUDIENCE_DEFAULTS),
    getSection("education.followups", EDUCATION_FOLLOWUPS_DEFAULTS),
    getSection("education.inbox", EDUCATION_INBOX_DEFAULTS),
    getSection("education.support", EDUCATION_SUPPORT_DEFAULTS),
    getSection("education.cta", EDUCATION_CTA_DEFAULTS),
  ]);
  return (
    <div id="education-page" className="solution-page">
      <Block id="education" className="ed-hero">
        <div className="ed-hero-grid">
          <div className="ed-hero-copy">
            <h1>
              <span className="ed-title-line">{hero.titleLine1}</span>{" "}
              <span className="ed-title-line">
                {hero.titleLine2Start} <span>{hero.titleHighlight}</span>
              </span>
            </h1>
            <p className="ed-lead">{hero.lead}</p>
            <p className="">{hero.body}</p>
            <HeroButtons d={hero} />
            <p className="ed-note">{hero.note}</p>
          </div>
          <figure className="ed-hero-art">
            <img src={hero.image} alt={hero.alt} width="1448" height="1086" fetchPriority="high" decoding="async" />
          </figure>
        </div>
      </Block>
      <CardsBlock
        id="solution"
        d={solution}
        kind="problem"
        icons={["chat", "clock", "robot", "announcement"]}
        introStyle="copy"
      />
      <FeaturesBlock
        id="feature"
        className="ed-soft"
        d={features}
        motion={false}
        summaryClass="ed-section-note"
        dims={[[1856, 1044], [1120, 731], [1000, 993], [1000, 1118], [1100, 1215], [2050, 909]]}
      />
      <Block id="journey">
        <Heading title={journey.title} />
        <div className="ed-usecase-rows">
          {journey.steps.map((s, i) => (
            <article key={i} className={`ed-usecase-row${i % 2 === 1 ? " ed-usecase-reverse" : ""}`}>
              <div className="ed-usecase-copy">
                <span className="ed-step-number">{s.number}</span>
                <h3>{s.title}</h3>
                <p className="">{s.text}</p>
              </div>
              <figure style={{ margin: "0", minWidth: "0" }}>
                <img
                  src={s.image}
                  alt={s.alt}
                  width="1448"
                  height="1086"
                  loading="lazy"
                  style={{ display: "block", width: "100%", height: "auto", borderRadius: "20px" }}
                />
              </figure>
            </article>
          ))}
        </div>
      </Block>
      <Block id="audience">
        <Heading title={audience.title} />
        <div className="ed-audience-grid">
          {audience.cards.map((c, i) => (
            <LegacyCard key={i} className="ed-audience-card">
              <img
                src={c.image}
                alt=""
                width="120"
                height="80"
                loading="lazy"
                style={{ display: "block", flex: "none", maxWidth: "100%", objectFit: "contain", marginBottom: "12px" }}
              />
              <div>
                <h3>{c.title}</h3>
                <p className="">{c.text}</p>
              </div>
            </LegacyCard>
          ))}
        </div>
      </Block>
      <Block id="follow-ups">
        <div className="ed-followup-grid">
          <div className="ed-followup-copy">
            <Heading title={followups.title} />
            {followups.paragraphs.map((p, i) => (
              <p key={i} className="">
                {p.text}
              </p>
            ))}
            <p className="ed-emphasis">{followups.emphasis}</p>
          </div>
          <div className="ed-followup-list">
            {followups.items.map((it, i) => (
              <article key={i} className="ed-followup-item">
                <span className="ed-icon">
                  <i className={`fa-solid fa-${FOLLOWUP_ICONS[i % FOLLOWUP_ICONS.length]}`} aria-hidden="true"></i>
                </span>
                <div>
                  <h3>{it.title}</h3>
                  <p className="">{it.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Block>
      <InboxBlock id="team-inbox" className="ed-soft" d={inbox} variant="edu" />
      <CardsBlock
        id="support"
        d={support}
        kind="support"
        introStyle="support"
        summaryClass="ed-section-note"
        icons={["compass", "sliders", "headset", "table-columns"]}
      />
      <Cta d={cta} />
    </div>
  );
}
