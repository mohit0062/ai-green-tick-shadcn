// Text, links and pictures come from the CMS sections ecommerce.* (defaults = the original page).
import { CtaSection } from "@/components/shared/cta-section";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/legacy/legacy-ui";
import { Marquee } from "@/components/home/marquee";
import { JourneySteps } from "@/components/site";
import { getSection } from "@/lib/cms/get-section";
import { ECOMMERCE_HERO_DEFAULTS } from "@/cms/sections/ecommerce-hero";
import { ECOMMERCE_SOLUTION_DEFAULTS } from "@/cms/sections/ecommerce-solution";
import { ECOMMERCE_FEATURES_DEFAULTS } from "@/cms/sections/ecommerce-features";
import { ECOMMERCE_AUDIENCE_DEFAULTS } from "@/cms/sections/ecommerce-audience";
import { ECOMMERCE_JOURNEY_DEFAULTS } from "@/cms/sections/ecommerce-journey";
import { ECOMMERCE_INTEGRATIONS_DEFAULTS } from "@/cms/sections/ecommerce-integrations";
import { ECOMMERCE_SUPPORT_DEFAULTS } from "@/cms/sections/ecommerce-support";
import { ECOMMERCE_CTA_DEFAULTS } from "@/cms/sections/ecommerce-cta";

/** shortcut: icons, colours and decorative classes stay in code by position; extra items the owner adds reuse them in a loop. */
const at = <T,>(list: T[], i: number): T => list[i % list.length];

const STAGE_BG = ["#e3f5ff", "#d8fae9", "#fdeef2"];
const STAGE_ICON = ["comments", "receipt", "box-open"];
const STAGE_TICK = ["#059669", "#10b981", "#10b981"];
const STAGE_IMG: { maxWidth: string; shadow: string }[] = [
  { maxWidth: "480px", shadow: "rgba(5, 150, 105, 0.12)" },
  { maxWidth: "500px", shadow: "rgba(4, 120, 87, 0.14)" },
  { maxWidth: "500px", shadow: "rgba(5, 150, 105, 0.14)" },
];
const TILE_ARTICLE = ["wide top", "top", "", "", "", "commerce"];
const TILE_STAGE = ["", "", " blue", " violet", " sand", ""];
const TILE_SHOT = ["api-shot", "alerts-shot", "inbox-shot", "campaign-shot", "bot-shot", "shop-shot"];
const AUD_VISUAL = ["online-store-visual", "audience-card-visual", "audience-card-visual", "audience-card-visual growing-business-visual"];
const AUD_DIMS: [number, number][] = [[1448, 1086], [1366, 1152], [1366, 1152], [1366, 1152]];
const SUP_ICON = ["compass", "headset", "wand-magic-sparkles", "seedling"];
const SUP_COLOR = ["#059669", "#10b981", "#0ea5e9", "#f59e0b"];
const SUP_BG = ["rgba(5, 150, 105, 0.09)", "rgba(16, 185, 129, 0.1)", "rgba(14, 165, 233, 0.1)", "rgba(245, 158, 11, 0.1)"];

const H2_STYLE = { fontSize: "38px", fontWeight: "700", color: "#0f172a", letterSpacing: "-0.015em", marginBottom: "18px" } as const;
const LEAD_STYLE = { maxWidth: "820px", fontSize: "17px", lineHeight: "1.65" } as const;

export async function WhatsappContent() {
  const [hero, solution, features, audience, journey, integrations, support, cta] = await Promise.all([
    getSection("ecommerce.hero", ECOMMERCE_HERO_DEFAULTS),
    getSection("ecommerce.solution", ECOMMERCE_SOLUTION_DEFAULTS),
    getSection("ecommerce.features", ECOMMERCE_FEATURES_DEFAULTS),
    getSection("ecommerce.audience", ECOMMERCE_AUDIENCE_DEFAULTS),
    getSection("ecommerce.journey", ECOMMERCE_JOURNEY_DEFAULTS),
    getSection("ecommerce.integrations", ECOMMERCE_INTEGRATIONS_DEFAULTS),
    getSection("ecommerce.support", ECOMMERCE_SUPPORT_DEFAULTS),
    getSection("ecommerce.cta", ECOMMERCE_CTA_DEFAULTS),
  ]);
  return (
    <div className="solution-page">
      <section
        className="hero-area hero-area--four pos-rel"
        style={{
          paddingTop: "48px",
          paddingBottom: "35px",
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(5, 150, 105, 0.09) 0%, transparent 65%), radial-gradient(ellipse at 85% 35%, rgba(4, 120, 87, 0.08) 0%, transparent 55%), radial-gradient(ellipse at 15% 75%, rgba(16, 185, 129, 0.08) 0%, transparent 55%), #ffffff",
          overflow: "hidden",
        }}
      >
        <div className="container mxw-1330">
          <div className="hero-wrapper plr-20">
            <div className="row justify-content-center">
              <div className="col-xl-10 col-lg-12">
                <div className="xb-hero-content text-center">
                  <div className="shadcn-pill-badge">
                    {" "}
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: "#10b981",
                        display: "inline-block",
                      }}
                    ></span>{" "}
                    <i className="fa-brands fa-whatsapp" style={{ fontSize: "16px", color: "#10b981" }}></i>{" "}
                    <span>{hero.pill}</span>{" "}
                  </div>
                  <div className="sec-title">
                    {" "}
                    <h1
                      className="title xb-blur-title heroTitleUp"
                      data-animation-delay="0ms"
                      style={{
                        fontSize: "46px",
                        lineHeight: "1.18",
                        fontWeight: "700",
                        color: "#0f172a",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {" "}
                      {hero.title}{" "}
                    </h1>{" "}
                  </div>{" "}
                  <p
                    className="xb-item--content xb-blur-content xbFadeUpContent"
                    data-animation-delay="100ms"
                    style={{
                      fontSize: "17px",
                      fontWeight: "500",
                      color: "#475569",
                      maxWidth: "780px",
                      marginLeft: "auto",
                      marginRight: "auto",
                      lineHeight: "1.6",
                    }}
                  >
                    {" "}
                    {hero.lead}{" "}
                  </p>
                  <div
                    className="xb-hero-btn xb-item--btn ul_li justify-content-center xbFadeUpItem"
                    data-animation-delay="200ms"
                    style={{ marginBottom: "36px !important" }}
                  >
                    {" "}
                    <Button
                      variant="fintech"
                      size="fintech"
                      className="shrink gap-0 thm-btn fintech-btn"
                      nativeButton={false}
                      render={<Link href={hero.primaryHref} />}
                    >
                      {hero.primaryLabel}
                    </Button>{" "}
                    <Button
                      variant="fintechOutline"
                      size="fintech"
                      className="shrink gap-0 thm-btn fintech-btn fintech-btn--white"
                      nativeButton={false}
                      render={<Link href={hero.secondaryHref} />}
                    >
                      {hero.secondaryLabel}
                    </Button>{" "}
                  </div>
                  <div aria-hidden style={{ height: "36px" }} />{" "}
                </div>{" "}
              </div>{" "}
            </div>
            <div className="row justify-content-center">
              <div className="col-12 col-xl-12 col-lg-12">
                <div
                  className="hero-merged-banner-container text-center pos-rel wow fadeInUp"
                  data-wow-delay="200ms"
                  data-wow-duration="700ms"
                >
                  <div
                    className="hero-green-ambient-glow"
                    style={{
                      position: "absolute",
                      bottom: "-20px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      height: "120px",
                      background:
                        "radial-gradient(ellipse at center bottom, rgba(16, 185, 129, 0.45) 0%, rgba(16, 185, 129, 0.20) 45%, rgba(16, 185, 129, 0) 75%)",
                      filter: "blur(36px)",
                      zIndex: "0",
                      pointerEvents: "none",
                      borderRadius: "50%",
                    }}
                  ></div>{" "}
                  <img
                    src={hero.image}
                    alt={hero.alt}
                    className="img-fluid hero-banner-floating-img pos-rel"
                    style={{
                      zIndex: "1",
                      display: "block",
                      margin: "0 auto",
                      width: "100%",
                      maxWidth: "1040px",
                      height: "auto",
                      filter:
                        "drop-shadow(0 20px 36px rgba(16, 185, 129, 0.24)) drop-shadow(0 8px 16px rgba(15, 23, 42, 0.06))",
                      transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), filter 0.4s ease",
                    }}
                  />{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="brand pt-35 pb-35" style={{ borderBottom: "1px solid #e2e8f0", background: "#ffffff" }}>
        <div className="container mxw-1330">
          <div className="fs-brand-wrapper plr-20 text-center">
            {" "}
            <Marquee className="fs-brand-marquee-wrap o-hidden marquee-left" direction="left">
              <ul className="fs-brand-marquee">
                {["07", "08", "09", "10", "11", "12"].map((n) => (
                  <li key={n} className="fs-marquee-item">
                    <img src={`/assets/img/brand/brand-logo${n}.png`} alt="" />
                  </li>
                ))}{" "}
              </ul>
            </Marquee>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="solution pt-120 pb-120" id="solution" style={{ background: "#f8fafc" }}>
        <div className="container mxw-1330">
          <div className="fs-solution-wrapper plr-20">
            <div className="sec-title text-center mb-65">
              {" "}
              <Eyebrow className="shadcn-pill-badge purple mb-15">
                {" "}
                <i className="fa-solid fa-diagram-project"></i> {solution.eyebrow}{" "}
              </Eyebrow>{" "}
              <h2 className="title wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms" style={H2_STYLE}>
                {" "}
                {solution.title}{" "}
              </h2>{" "}
              <p className="mx-auto text-muted" style={{ maxWidth: "840px", fontSize: "17px", lineHeight: "1.65" }}>
                {" "}
                {solution.intro}{" "}
              </p>{" "}
            </div>
            <div className="stacking-cards-wrapper mb-45">
              {solution.stages.map((s, i) => {
                const img = at(STAGE_IMG, i);
                return (
                  <div
                    key={i}
                    className={`stacking-card-item stage-card-${(i % 3) + 1}`}
                    style={{ backgroundColor: at(STAGE_BG, i) }}
                  >
                    <div className="row align-items-center g-4">
                      <div className="col-lg-6">
                        <div className="d-flex align-items-center gap-3 mb-20">
                          {" "}
                          <span
                            className="stage-pill-badge"
                            style={{
                              background: "#ffffff",
                              color: "#059669",
                              border: "1px solid rgba(5, 150, 105, 0.22)",
                              boxShadow: "0 2px 8px rgba(15, 23, 42, 0.05)",
                            }}
                          >
                            {" "}
                            <i className={`fa-solid fa-${at(STAGE_ICON, i)}`}></i> STAGE {String(i + 1).padStart(2, "0")}{" "}
                          </span>{" "}
                          <span
                            className="text-uppercase fw-bold"
                            style={{ fontSize: "12px", color: "#334155", letterSpacing: "0.06em" }}
                          >
                            {s.tag}
                          </span>{" "}
                        </div>{" "}
                        <h3
                          className="stage-card-title mb-15"
                          style={{
                            fontSize: "28px",
                            fontWeight: "700",
                            color: "#0f172a",
                            letterSpacing: "-0.015em",
                            lineHeight: "1.25",
                          }}
                        >
                          {" "}
                          {s.title}{" "}
                        </h3>{" "}
                        <p
                          className="stage-card-desc mb-25"
                          style={{ fontSize: "16px", lineHeight: "1.65", color: "#334155" }}
                        >
                          {" "}
                          {s.text}{" "}
                        </p>
                        <div className="stage-feature-list d-flex flex-column gap-2 mb-30">
                          {s.points.map((p, j) => (
                            <div
                              key={j}
                              className="d-flex align-items-center gap-2"
                              style={{ fontSize: "15px", color: "#0f172a", fontWeight: "500" }}
                            >
                              {" "}
                              <i className="fa-solid fa-circle-check" style={{ color: at(STAGE_TICK, i) }}></i>{" "}
                              <span>{p.text}</span>{" "}
                            </div>
                          ))}{" "}
                        </div>
                        <div className="d-flex align-items-center gap-3 flex-wrap">
                          {" "}
                          <Button
                            variant="fintech"
                            size="fintech"
                            style={{ padding: "10px 24px", fontSize: "14px" }}
                            className="shrink gap-0 thm-btn fintech-btn"
                            nativeButton={false}
                            render={<Link href={s.buttonHref} />}
                          >
                            {s.buttonLabel}
                          </Button>{" "}
                        </div>{" "}
                      </div>
                      <div className="col-lg-6 text-center">
                        <div className="stage-mockup-wrapper d-flex align-items-center justify-content-center p-2">
                          {" "}
                          <img
                            src={s.image}
                            alt={s.alt}
                            className="img-fluid"
                            style={{
                              maxHeight: "460px",
                              width: "100%",
                              maxWidth: img.maxWidth,
                              objectFit: "contain",
                              filter: `drop-shadow(0 16px 36px ${img.shadow})`,
                            }}
                          />{" "}
                        </div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>
                );
              })}{" "}
            </div>
            <div
              className="result-banner p-4 rounded-4 d-flex align-items-center justify-content-between flex-wrap gap-3"
              style={{
                background: "#ffffff",
                border: "1.5px solid #e2e8f0",
                boxShadow: "0 4px 20px rgba(15, 23, 42, 0.04)",
              }}
            >
              <div className="d-flex align-items-center gap-3">
                {" "}
                <span
                  className="badge py-2 px-3 rounded-pill"
                  style={{ background: "#10b981", color: "#ffffff", fontSize: "13px", fontWeight: "700" }}
                >
                  {solution.resultBadge}
                </span>{" "}
                <span className="fw-bold" style={{ color: "#0f172a", fontSize: "17px" }}>
                  {solution.resultText}
                </span>{" "}
              </div>
              <div className="d-flex align-items-center gap-3">
                {" "}
                <Button
                  variant="fintech"
                  size="fintech"
                  style={{ padding: "10px 24px", fontSize: "14px" }}
                  className="shrink gap-0 thm-btn fintech-btn"
                  nativeButton={false}
                  render={<Link href={solution.resultButtonHref} />}
                >
                  {solution.resultButtonLabel}
                </Button>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>

      <section className="feature pt-125 pb-130" id="feature" style={{ background: "#fbfcfd" }}>
        <div className="container mxw-1330">
          <div className="fs-feature-wrapper plr-20">
            <div className="sec-title text-center mb-60">
              {" "}
              <Eyebrow className="shadcn-pill-badge purple mb-15">
                {" "}
                <i className="fa-solid fa-cubes"></i> {features.eyebrow}{" "}
              </Eyebrow>{" "}
              <h2
                className="title wow fadeInUp"
                data-wow-delay="0ms"
                data-wow-duration="600ms"
                style={{
                  fontSize: "42px",
                  fontWeight: "700",
                  color: "#0f172a",
                  letterSpacing: "-0.015em",
                  marginBottom: "14px",
                }}
              >
                {" "}
                {features.title}{" "}
              </h2>{" "}
              <p style={{ maxWidth: "680px", margin: "0 auto", color: "#475569", fontSize: "16px", lineHeight: "1.6" }}>
                {" "}
                {features.intro}{" "}
              </p>{" "}
            </div>
            <section className="gt-reference-grid" aria-label="AI GreenTick features">
              {features.tiles.map((t, i) => (
                <article key={i} className={at(TILE_ARTICLE, i) || undefined}>
                  <div className="copy">
                    <div className="label">
                      <i></i>
                      {t.label}
                    </div>
                    <h2>{t.title}</h2>
                    <p>{t.text}</p>
                    {t.points.length > 0 ? (
                      <ul>
                        {t.points.map((p, j) => (
                          <li key={j}>{p.text}</li>
                        ))}
                      </ul>
                    ) : null}{" "}
                  </div>
                  <div className={`stage${at(TILE_STAGE, i)}`}>
                    {" "}
                    <img
                      className={`dashboard-shot ${at(TILE_SHOT, i)}`}
                      src={t.image}
                      alt={t.alt}
                      loading="lazy"
                    />{" "}
                  </div>{" "}
                </article>
              ))}{" "}
            </section>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section
        className="audience pt-125 pb-120"
        id="audience"
        style={{ background: "#f8fafc", borderTop: "1px solid #e2e8f0" }}
      >
        <div className="container mxw-1330">
          <div className="fs-audience-wrapper plr-20">
            <div className="sec-title text-center mb-65">
              {" "}
              <Eyebrow className="shadcn-pill-badge purple mb-15">
                {" "}
                <i className="fa-solid fa-layer-group"></i> {audience.eyebrow}{" "}
              </Eyebrow>{" "}
              <h2 className="title wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms" style={H2_STYLE}>
                {" "}
                {audience.title}{" "}
              </h2>{" "}
              <p className="mx-auto text-muted" style={{ ...LEAD_STYLE }}>
                {" "}
                {audience.intro}{" "}
              </p>{" "}
            </div>
            <div className="row g-4">
              {audience.cards.map((c, i) => (
                <div key={i} className="col-lg-3 col-md-6">
                  <div className="persona-card wow fadeInUp" data-wow-delay={`${(i % 4) * 150}ms`} data-wow-duration="600ms">
                    <div>
                      <div className={`${at(AUD_VISUAL, i)} mb-20`}>
                        {" "}
                        <img
                          src={c.image}
                          alt={c.alt}
                          width={at(AUD_DIMS, i)[0]}
                          height={at(AUD_DIMS, i)[1]}
                          loading="lazy"
                        />{" "}
                      </div>{" "}
                      <span className="badge bg-light text-muted fw-semibold mb-10" style={{ fontSize: "11px" }}>
                        {c.badge}
                      </span>{" "}
                      <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", marginBottom: "10px" }}>
                        {c.title}
                      </h3>{" "}
                      <p style={{ color: "#475569", fontSize: "14px", lineHeight: "1.6" }}>
                        {" "}
                        {c.text}{" "}
                      </p>{" "}
                    </div>
                    <div className="pt-3 border-top mt-2 text-muted" style={{ fontSize: "12px" }}>
                      {" "}
                      <i className="fa-solid fa-check text-success me-1"></i> {c.footer}{" "}
                    </div>{" "}
                  </div>{" "}
                </div>
              ))}{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="process pt-125 pb-120" id="journey" style={{ background: "#ffffff" }}>
        <div className="container mxw-1330">
          <div className="fs-process-wrapper plr-20">
            <div className="sec-title text-center mb-65">
              {" "}
              <Eyebrow className="shadcn-pill-badge purple mb-15">
                {" "}
                <i className="fa-regular fa-clock"></i> {journey.eyebrow}{" "}
              </Eyebrow>{" "}
              <h2 className="title wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms" style={H2_STYLE}>
                {" "}
                {journey.title}{" "}
              </h2>{" "}
              <p className="mx-auto text-muted" style={{ ...LEAD_STYLE }}>
                {" "}
                {journey.intro}{" "}
              </p>{" "}
            </div>
            <JourneySteps />{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="integrations store-integrations" id="integrations" aria-labelledby="integrations-title">
        <div className="container mxw-1330">
          <div className="fs-integration-wrapper plr-20">
            <div className="store-integrations-layout">
              <div className="store-integrations-copy">
                {" "}
                <span className="store-integrations-eyebrow">{integrations.eyebrow}</span>{" "}
                <h2 id="integrations-title">{integrations.title}</h2> <p>{integrations.text}</p>{" "}
                <p className="store-integrations-summary">{integrations.summary}</p>{" "}
                <Button
                  variant="fintech"
                  size="fintech"
                  className="shrink gap-0 thm-btn fintech-btn"
                  nativeButton={false}
                  render={<Link href={integrations.buttonHref} />}
                >
                  {integrations.buttonLabel} <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </Button>{" "}
              </div>
              <div className="store-integrations-panel">
                {integrations.cards.map((c, i) => (
                  <div key={i} className="store-integration-card">
                    {" "}
                    <span className={`store-integration-icon${i === 0 ? " shopify-icon" : ""}`} aria-hidden="true">
                      {i === 0 ? (
                        <i className="fa-brands fa-shopify"></i>
                      ) : i === 1 ? (
                        <span className="woo-wordmark">Woo</span>
                      ) : i === 2 ? (
                        <i className="fa-solid fa-code"></i>
                      ) : (
                        <i className="fa-brands fa-whatsapp"></i>
                      )}
                    </span>{" "}
                    <h3>{c.title}</h3> {c.text ? <p>{c.text}</p> : null}{" "}
                  </div>
                ))}{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section
        className="support pt-125 pb-120"
        id="support"
        style={{ background: "#ffffff", borderTop: "1px solid #e2e8f0" }}
      >
        <div className="container mxw-1330">
          <div className="fs-support-wrapper plr-20">
            <div className="sec-title text-center mb-65">
              {" "}
              <Eyebrow className="shadcn-pill-badge purple mb-15">
                {" "}
                <i className="fa-solid fa-headset"></i> {support.eyebrow}{" "}
              </Eyebrow>{" "}
              <h2 className="title wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms" style={H2_STYLE}>
                {" "}
                {support.title}{" "}
              </h2>{" "}
              <p className="mx-auto text-muted" style={{ ...LEAD_STYLE }}>
                {" "}
                {support.intro}{" "}
              </p>{" "}
            </div>
            <div className="row g-4 mb-45">
              {support.cards.map((c, i) => (
                <div key={i} className="col-lg-3 col-md-6">
                  <div className="support-pillar-card wow fadeInUp" data-wow-delay={`${(i % 4) * 150}ms`} data-wow-duration="600ms">
                    <div>
                      <div
                        className="stage-icon-wrap mb-20"
                        style={{ background: at(SUP_BG, i), color: at(SUP_COLOR, i) }}
                      >
                        {" "}
                        <i className={`fa-solid fa-${at(SUP_ICON, i)}`}></i>{" "}
                      </div>{" "}
                      <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", marginBottom: "12px" }}>
                        {c.title}
                      </h3>{" "}
                      <p style={{ color: "#475569", fontSize: "15px", lineHeight: "1.6", marginBottom: "0" }}>
                        {" "}
                        {c.text}{" "}
                      </p>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>
              ))}{" "}
            </div>
            <div className="text-center">
              {" "}
              <span
                className="d-inline-flex align-items-center gap-2 px-4 py-3 rounded-pill fw-semibold"
                style={{
                  background: "#f8fafc",
                  border: "1.5px solid #e2e8f0",
                  color: "#0f172a",
                  fontSize: "16px",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.03)",
                }}
              >
                {" "}
                <i className="fa-solid fa-heart" style={{ color: "#ef4444" }}></i> {support.footer}{" "}
              </span>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <CtaSection
        eyebrow={cta.eyebrow}
        title={cta.title}
        paragraphs={cta.paragraphs.map((p) => p.text)}
        primary={{ label: cta.primaryLabel, href: cta.primaryHref }}
        secondary={{ label: cta.secondaryLabel, href: cta.secondaryHref }}
      />{" "}
    </div>
  );
}
