import { CtaButtons, TRIAL_URL } from "./cta-buttons";
import { signupHref } from "@/lib/cms/signup";
import { getSection } from "@/lib/cms/get-section";
import { renderRich } from "@/lib/cms/rich";
import { HOME_HERO_DEFAULTS } from "@/cms/sections/home-hero";

/** Text comes from the CMS section "home.hero"; with an empty DB the defaults are the original text. */
export async function HeroSection() {
  const c = await getSection("home.hero", HOME_HERO_DEFAULTS);
  return (
    <section className="hero-area hero-area--four pos-rel">
      <div className="container mxw-1330">
        <div className="row justify-content-center">
          <div className="col-xl-10 col-lg-12">
            <div className="xb-hero-content text-center">
              <div className="gt-hero-award xbFadeUpContent" data-animation-delay="0ms">
                <img className="gt-hero-award__laurel" src="/assets/img/hero/laurel-gold.svg" alt="" width={64} height={128} />
                <span className="gt-hero-award__text">
                  {renderRich(c.awardText)}
                </span>
                <img className="gt-hero-award__laurel gt-hero-award__laurel--right" src="/assets/img/hero/laurel-gold.svg" alt="" width={64} height={128} />
              </div>
              <div className="sec-title">
                <h1 className="title xb-blur-title heroTitleUp" data-animation-delay="0ms">
                  <span className="gt-hero-line">{c.titleLine1}</span>
                  <span className="gt-hero-line">{c.titleLine2}</span>
                </h1>
              </div>
              <p className="xb-item--content gt-hero-text xb-blur-content xbFadeUpContent" data-animation-delay="100ms">
                {c.text}
              </p>
              <CtaButtons
                className="xb-hero-btn xb-item--btn ul_li justify-content-center xbFadeUpItem"
                data-animation-delay="200ms"
                trialHref={await signupHref(TRIAL_URL)}
                primaryLabel={c.primaryLabel}
                demoLabel={c.demoLabel}
              />
              <ul className="gt-hero-features xbFadeUpItem" data-animation-delay="300ms">
                {c.features.map((f, i) => (
                  <li key={i}>{f.label}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
