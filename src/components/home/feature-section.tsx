import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight, Plug } from "lucide-react";
import { getSection } from "@/lib/cms/get-section";
import { HOME_FEATURES_DEFAULTS } from "@/cms/sections/home-features";
import { LinkButton } from "./cta-buttons";
import { BroadcastStack } from "./broadcast-stack";

/* App icons for the Integrations marquee (public/assets/img/integration/logoNN.png). */
const appsOne = ["01", "02", "03", "04", "06", "08"];
const appsTwo = ["09", "10", "11", "12", "13", "07"];

/*
 * Section 06 — Product ecosystem.
 * Products without their own page yet link to /book-a-demo; swap the href
 * when the page exists.
 */
function FeatureTop({
  num,
  title,
  text,
  link,
  href,
  spacing = "mb-45",
}: {
  num: string;
  title: string;
  text: string;
  link: string;
  href: string;
  spacing?: string;
}) {
  return (
    <div className={`xb-item--top ${spacing}`}>
      <span className="gt-feat-num">{num}</span>
      <h3 className="xb-item--title">{title}</h3>
      <p className="xb-item--content">{text}</p>
      <Link href={href} className="gt-feat-link">
        {link}
        <ArrowRight aria-hidden="true" />
      </Link>
    </div>
  );
}

export async function FeatureSection() {
  const c = await getSection("home.features", HOME_FEATURES_DEFAULTS);
  const card = (i: number) => c.cards[i] ?? HOME_FEATURES_DEFAULTS.cards[i];
  return (
    <section className="feature border-btm pos-rel pt-125 pb-130" id="feature">
      <div className="container mxw-1330">
        <div className="fs-feature-wrapper plr-20">
          <div className="sec-title text-center gt-eco-head">
            <p className="gt-eco-eyebrow">{c.eyebrow}</p>
            <h2 className="title">{c.title}</h2>
            <p className="gt-eco-lead">{c.lead}</p>
          </div>
          <div className="row mt-none-30">
            {/* 01 · WhatsApp Business API (was: Official WhatsApp Business Solution) */}
            <div className="col-xl-8 col-lg-12 mt-30">
              <div className="fs-feature-item large-item">
                <FeatureTop
                  spacing="mb-35"
                  num="01"
                  {...card(0)}
                />
                <div className="xb-item--img">
                  <div className="img-1">
                    <img src="/assets/img/feature/fea-broadcast-desk.png" alt="AI GreenTick broadcast setup" width={632} height={522} />
                  </div>
                  <div className="img-2 wow zoomIn" data-wow-delay="0ms" data-wow-duration="600ms">
                    <img src="/assets/img/feature/fea-broadcast-phone.png" alt="Broadcast message on WhatsApp" width={230} height={452} />
                  </div>
                </div>
                <div className="xb-item--shape_box">
                  <div className="shape shape--1">
                    <img src="/assets/img/shape/dot-shape.png" alt="" />
                  </div>
                  <div className="shape shape--2 zoominup">
                    <img src="/assets/img/shape/line_shape.png" alt="" />
                  </div>
                  <div className="shape shape--3" />
                </div>
              </div>
            </div>

            {/* 02 · Campaigns & Broadcasts (was: Automated Marketing Broadcasts) */}
            <div className="col-xl-4 col-md-6 mt-30">
              <div className="fs-feature-item light_pink">
                <FeatureTop
                  num="02"
                  {...card(1)}
                />
                <BroadcastStack />
                <div className="xb-item--shape">
                  <div className="shape shape--1">
                    <img src="/assets/img/shape/fea_shape02.png" alt="" />
                  </div>
                </div>
              </div>
            </div>

            {/* 03 · Shared Team Inbox */}
            <div className="col-xl-4 col-md-6 mt-30">
              <div className="fs-feature-item light_cream">
                <FeatureTop
                  num="03"
                  {...card(2)}
                />
                <div className="xb-item--dashboard_img">
                  <div className="img img--one">
                    <img src="/assets/img/feature/fea-inbox-list.png" alt="Shared team inbox with assigned chats" width={350} height={262} />
                  </div>
                  <div className="img img--two">
                    <div className="img">
                      <img src="/assets/img/feature/fea-inbox-handoff.png" alt="Transfer a chat to a teammate" width={244} height={216} />
                      <div className="round-circle">
                        <img src="/assets/img/shape/round-shape03.png" alt="" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="xb-item--shape">
                  <div className="shape shape--1">
                    <img src="/assets/img/shape/fea_shape01.png" alt="" />
                  </div>
                  <div className="shape shape--2 updown">
                    <img src="/assets/img/shape/arrow_shape.png" alt="" />
                  </div>
                </div>
              </div>
            </div>

            {/* 04 · Chatbot & Flow Builder (was: Automate Every Customer Journey) */}
            <div className="col-xl-4 col-md-6 mt-30">
              <div className="fs-feature-item Pale_green">
                <FeatureTop
                  num="04"
                  {...card(3)}
                />
                <div className="xb-item--img">
                  <div className="img-3">
                    <img src="/assets/img/feature/fea-bot-flow.png" alt="Chatbot flow: trigger, message, condition, action" width={301} height={429} />
                  </div>
                  <div className="img-4 updown">
                    <img src="/assets/img/feature/fea-bot-cards.png" alt="AI reply with human handover and chats handled by the bot" width={212} height={383} />
                  </div>
                  <div className="line">
                    <img src="/assets/img/feature/line08.png" alt="" />
                  </div>
                </div>
                <div className="xb-item--shape">
                  <div className="shape shape--1">
                    <img src="/assets/img/shape/fea_shape03.png" alt="" />
                  </div>
                </div>
              </div>
            </div>

            {/* 05 · AI Messages: AI reply in a WhatsApp chat */}
            <div className="col-xl-4 col-md-6 mt-30">
              <span id="feature-ai-messages" className="gt-anchor" aria-hidden="true" />
              <div className="fs-feature-item light_green gt-feat-new">
                <FeatureTop
                  num="05"
                  {...card(4)}
                />
                <div className="gt-ai-img">
                  <img
                    src="/assets/img/feature/fea-ai-messages.png"
                    alt="AI reply in a WhatsApp chat with intent, mood and reply time"
                    width={360}
                    height={440}
                  />
                </div>
              </div>
            </div>

            {/* 06 · Catalogue & Commerce (was: Your Store, Your Control) */}
            <div className="col-lg-12 mt-30">
              <span id="feature-catalogue-commerce" className="gt-anchor" aria-hidden="true" />
              <div className="fs-feature-item large-bottom-item">
                <FeatureTop
                  spacing="mb-35"
                  num="06"
                  {...card(5)}
                />
                <div className="xb-item--large_img">
                  <img src="/assets/img/feature/fea-catalogue.png" alt="WhatsApp catalogue with products and cart on a phone" width={1290} height={469} />
                </div>
                <div className="xb-item--btn_box">
                  <div className="arrow-line">
                    <img src="/assets/img/shape/arrow_shape02.png" alt="" />
                  </div>
                  <Link href="/book-a-demo" className="cart-btn updown" aria-label="Catalogue & Commerce">
                    <span>
                      <img src="/assets/img/icon/cart-icon.svg" alt="" />
                    </span>
                  </Link>
                </div>
                <div className="xb-section-shape">
                  {["fea-shape01", "fea-shape02", "fea-shape03", "fea-shape04"].map((s, i) => (
                    <div key={s} className={`shape shape--${i + 1}`}>
                      <img src={`/assets/img/shape/${s}.png`} alt="" />
                    </div>
                  ))}
                  <div className="shape shape--5" />
                </div>
              </div>
            </div>

            {/* 07 · Ads Manager (new): Click-to-WhatsApp ad -> chat */}
            <div className="col-xl-4 col-md-6 mt-30">
              <span id="feature-ads-manager" className="gt-anchor" aria-hidden="true" />
              <div className="fs-feature-item light_green gt-feat-new">
                <FeatureTop
                  num="07"
                  {...card(6)}
                />
                <div className="gt-ad-visual" aria-hidden="true">
                  <div className="gt-ad-card">
                    <div className="gt-ad-card__head">
                      <img src="/assets/img/icon/logo-icon.svg" alt="" />
                      <span>
                        <b>Your Brand</b>
                        <small>Sponsored</small>
                      </span>
                    </div>
                    <img className="gt-ad-card__img" src="/assets/img/products/cmp-launch.webp" alt="" />
                    <div className="gt-ad-card__cta">
                      <svg viewBox="0 0 32 32" width="14" height="14">
                        <path fill="#fff" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.3.6 4.5 1.8 6.4L3 29l7-1.8c1.8 1 3.9 1.6 6 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3z" />
                      </svg>
                      Send message
                    </div>
                  </div>
                  <div className="gt-ad-chat">
                    <p className="in">Hi! I saw your ad 👋</p>
                    <p className="out">Welcome! How can we help?</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 08 · Contacts & CRM (new) */}
            <div className="col-xl-4 col-md-6 mt-30">
              <span id="feature-contacts-crm" className="gt-anchor" aria-hidden="true" />
              <div className="fs-feature-item light_cream gt-feat-new">
                <FeatureTop
                  num="08"
                  {...card(7)}
                />
                <div className="gt-ai-img">
                  <img
                    src="/assets/img/feature/fea-contacts.png"
                    alt="Contact list with a customer profile: tags, orders and total spent"
                    width={360}
                    height={330}
                  />
                </div>
              </div>
            </div>

            {/* 09 · Integrations (visual from the original "Instant Order Notifications" card) */}
            <div className="col-xl-4 col-md-6 mt-30">
              <div className="fs-feature-item light_pink gt-int-card">
                <FeatureTop
                  spacing="mb-35"
                  num="09"
                  {...card(8)}
                />
                <div className="xb-item--marquee_wrap">
                  <div className="xb-item--marquee_inner ul_li_between">
                    <div className="xb-item--marquee marquee-first">
                      {[...appsOne, ...appsOne].map((n, i) => (
                        <div key={i} className="xb-logo gt-app-tile">
                          <img src={`/assets/img/integration/logo${n}.png`} alt="" />
                        </div>
                      ))}
                    </div>
                    <div className="xb-item--card">
                      <span className="gt-plug">
                        <Plug aria-hidden="true" />
                      </span>
                    </div>
                    <div className="xb-item--marquee marquee-2">
                      {[...appsTwo, ...appsTwo].map((n, i) => (
                        <div key={i} className="xb-logo gt-app-tile">
                          <img src={`/assets/img/integration/logo${n}.png`} alt="" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="xb-item--logo">
                  <div className="xb-circle">
                    <div className="xb-logo">
                      <img src="/assets/img/icon/logo-icon.svg" alt="" />
                    </div>
                    <div className="round-shape">
                      <img src="/assets/img/shape/round-shape.png" alt="" />
                    </div>
                  </div>
                  <div className="shape">
                    <img src="/assets/img/shape/round-shape02.png" alt="" />
                  </div>
                </div>
                <div className="xb-item--shape">
                  <div className="shape shape--1">
                    <img src="/assets/img/shape/blur-shape.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="gt-eco-extra">
            {c.alsoLabel}{" "}
            {c.alsoLinks.map((l, i) => (
              <Fragment key={i}>
                {i > 0 && <span className="gt-eco-extra__dot"> · </span>}
                <Link href={l.href}>{l.label}</Link>
              </Fragment>
            ))}
          </p>
          <div className="gt-eco-cta">
            <LinkButton href={c.ctaHref}>{c.ctaLabel}</LinkButton>
          </div>
        </div>
      </div>
      <div className="xb-dot-box">
        <span />
        <span />
      </div>
    </section>
  );
}
