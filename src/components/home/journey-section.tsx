"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/*
 * Section 09 — The connected customer journey.
 * Same layout as Section 07 ("Get Your Business Started…"): step list on the left,
 * matching product screenshot on the right, auto-advancing with a progress bar.
 * Images: public/assets/img/process/stage-0N.png (520x480, transparent), rendered at 2x
 * from scripts/journey-stages-v2.html.
 */
const stages = [
  {
    name: "Attract",
    tool: "Ads Manager",
    text: "Bring potential customers into WhatsApp through Click-to-WhatsApp ads and other customer entry points.",
    img: "stage-01.png",
    alt: "Click-to-WhatsApp ad with clicks and chats",
  },
  {
    name: "Capture",
    tool: "Contacts & CRM",
    text: "Organise customer contacts and information through your contacts workspace.",
    img: "stage-02.png",
    alt: "Contacts list with lead, VIP and customer tags",
  },
  {
    name: "Engage",
    tool: "Campaigns & Chatbot",
    text: "Use campaigns and chatbot workflows to communicate with customers and respond to enquiries.",
    img: "stage-03.png",
    alt: "Chatbot flow and a sent broadcast campaign",
  },
  {
    name: "Convert",
    tool: "Shared Team Inbox",
    text: "Bring your team into the conversation through the shared inbox when personal assistance is needed.",
    img: "stage-04.png",
    alt: "Shared inbox with chats assigned to teammates",
  },
  {
    name: "Retain",
    tool: "Customer Engagement",
    text: "Continue communicating with customers through relevant campaigns, updates and ongoing interactions.",
    img: "stage-05.png",
    alt: "WhatsApp order update and reorder message",
  },
];

const AUTO_ADVANCE_MS = 3000;

export function JourneySection() {
  const [active, setActive] = React.useState(0);

  // Same timer as Section 07: one timeout per stage, re-armed on every change.
  React.useEffect(() => {
    const id = window.setTimeout(() => setActive((i) => (i + 1) % stages.length), AUTO_ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [active]);

  return (
    <section className="process gt-jr pt-125" id="customer-journey">
      <div className="container mxw-1330">
        <div className="fs-process-wrapper plr-20">
          <div className="sec-title text-center gt-eco-head">
            <p className="gt-eco-eyebrow">One connected workflow</p>
            <h2 className="title">From the First Click to the Next Customer Conversation.</h2>
            <p className="gt-eco-lead">
              Customer engagement doesn&apos;t end when someone sends a message. AI GreenTick brings together the
              tools that support different stages of the customer journey.
            </p>
          </div>
          <div className="fs-process-wrap">
            <div className="row mt-none-30 gt-jr-row">
              <div className="col-lg-6 mt-30">
                <div className="fs-process-container" role="tablist" aria-orientation="vertical" aria-label="Customer journey">
                  {stages.map((s, i) => (
                    <div
                      key={s.name}
                      role="tab"
                      tabIndex={0}
                      aria-selected={active === i}
                      className={cn("fs-process-item", active === i && "active")}
                      onClick={() => setActive(i)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActive(i);
                        }
                      }}
                    >
                      {active === i && (
                        <span
                          key={`bar-${i}`}
                          className="gt-step-bar"
                          style={{ animationDuration: `${AUTO_ADVANCE_MS}ms` }}
                          aria-hidden="true"
                        />
                      )}
                      <div className="xb-item--icon">
                        <span className="gt-step-num">{String(i + 1).padStart(2, "0")}</span>
                      </div>
                      <h3 className="xb-item--title">
                        {s.name}
                        <span className="gt-jr-tag">{s.tool}</span>
                      </h3>
                      <p className="xb-item--content">{s.text}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-lg-6 mt-30">
                <div className="fs-process-image-wrap">
                  <div
                    className="fs-process-image-inner bg_img gt-jr-box"
                    style={{ backgroundImage: "url(/assets/img/process/bg-img.png)" }}
                  >
                    {stages.map((s, i) => (
                      <div key={s.img} className={cn("img", active === i && "active")}>
                        <img src={`/assets/img/process/${s.img}`} alt={s.alt} width={520} height={480} loading="lazy" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
