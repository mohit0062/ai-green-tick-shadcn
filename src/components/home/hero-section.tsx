import { CtaButtons } from "./cta-buttons";

const HERO_FEATURES = [
  "WhatsApp Business API",
  "Campaigns & Broadcasts",
  "Shared Inbox",
  "Chatbots",
  "AI Automation",
];

export function HeroSection() {
  return (
    <section className="hero-area hero-area--four pos-rel">
      <div className="container mxw-1330">
        <div className="row justify-content-center">
          <div className="col-xl-10 col-lg-12">
            <div className="xb-hero-content text-center">
              <div className="gt-hero-award xbFadeUpContent" data-animation-delay="0ms">
                <img className="gt-hero-award__laurel" src="/assets/img/hero/laurel-gold.svg" alt="" width={64} height={128} />
                <span className="gt-hero-award__text">
                  WhatsApp Business API &amp;
                  <br />
                  Customer Engagement Platform
                </span>
                <img className="gt-hero-award__laurel gt-hero-award__laurel--right" src="/assets/img/hero/laurel-gold.svg" alt="" width={64} height={128} />
              </div>
              <div className="sec-title">
                <h1 className="title xb-blur-title heroTitleUp" data-animation-delay="0ms">
                  <span className="gt-hero-line">Every Customer Conversation.</span>
                  <span className="gt-hero-line">One Connected Platform.</span>
                </h1>
              </div>
              <p className="xb-item--content gt-hero-text xb-blur-content xbFadeUpContent" data-animation-delay="100ms">
                Manage your WhatsApp marketing, customer conversations and business communication from one
                platform. Launch campaigns, bring your team into a shared inbox, build intelligent chatbots and
                automate customer interactions with AI GreenTick.
              </p>
              <CtaButtons
                className="xb-hero-btn xb-item--btn ul_li justify-content-center xbFadeUpItem"
                data-animation-delay="200ms"
                primaryLabel="Get Started"
                demoLabel="Book a Demo"
              />
              <ul className="gt-hero-features xbFadeUpItem" data-animation-delay="300ms">
                {HERO_FEATURES.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
