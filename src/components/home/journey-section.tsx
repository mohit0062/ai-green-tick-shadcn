"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import type { HomeJourney } from "@/cms/sections/home-journey";

/*
 * Section 09 — The connected customer journey.
 * Same layout as Section 07 ("Get Your Business Started…"): step list on the left,
 * matching product screenshot on the right, auto-advancing with a progress bar.
 * Content comes from the CMS section "home.journey" (read in the server page and passed in).
 * Images: public/assets/img/process/stage-0N.png (520x480, transparent), rendered at 2x
 * from scripts/journey-stages-v2.html.
 */
const AUTO_ADVANCE_MS = 3000;

export function JourneySection({ content: c }: { content: HomeJourney }) {
  const stages = c.stages;
  const [active, setActive] = React.useState(0);

  // Same timer as Section 07: one timeout per stage, re-armed on every change.
  React.useEffect(() => {
    const id = window.setTimeout(() => setActive((i) => (i + 1) % stages.length), AUTO_ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [active, stages.length]);

  return (
    <section className="process gt-jr pt-125" id="customer-journey">
      <div className="container mxw-1330">
        <div className="fs-process-wrapper plr-20">
          <div className="sec-title text-center gt-eco-head">
            <p className="gt-eco-eyebrow">{c.eyebrow}</p>
            <h2 className="title">{c.title}</h2>
            <p className="gt-eco-lead">{c.lead}</p>
          </div>
          <div className="fs-process-wrap">
            <div className="row mt-none-30 gt-jr-row">
              <div className="col-lg-6 mt-30">
                <div className="fs-process-container" role="tablist" aria-orientation="vertical" aria-label="Customer journey">
                  {stages.map((s, i) => (
                    <div
                      key={i}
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
                      <div key={i} className={cn("img", active === i && "active")}>
                        <img src={s.image} alt={s.alt} width={520} height={480} loading="lazy" />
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
