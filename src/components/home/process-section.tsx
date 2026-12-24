"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import type { HomeProcess } from "@/cms/sections/home-process";

/* Content comes from the CMS section "home.process" (read in the server page and passed in).
   Images: public/assets/img/process/step-0N.png, rendered from scripts/process-steps.html. */
const AUTO_ADVANCE_MS = 3000;

export function ProcessSection({ content: c }: { content: HomeProcess }) {
  const steps = c.steps;
  const [active, setActive] = React.useState(0);

  // One timer per step: when it ends, go to the next one (4 -> back to 1).
  // Re-armed on every change, so a click restarts the count from that step.
  React.useEffect(() => {
    const id = window.setTimeout(() => setActive((i) => (i + 1) % steps.length), AUTO_ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [active, steps.length]);

  const select = (i: number) => setActive(i);

  return (
    <section className="process pt-125">
      <div className="container mxw-1330">
        <div className="fs-process-wrapper plr-20">
          <div className="sec-title text-center gt-eco-head">
            <p className="gt-eco-eyebrow">{c.eyebrow}</p>
            <h2 className="title">{c.title}</h2>
            <p className="gt-eco-lead">{c.lead}</p>
          </div>
          <div className="fs-process-wrap">
            <div className="row mt-none-30">
              <div className="col-lg-6 mt-30">
                <div className="fs-process-container" role="tablist" aria-orientation="vertical">
                  {steps.map((s, i) => (
                    <div
                      key={i}
                      role="tab"
                      tabIndex={0}
                      aria-selected={active === i}
                      className={cn("fs-process-item", active === i && "active")}
                      onClick={() => select(i)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          select(i);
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
                      <h3 className="xb-item--title">{s.title}</h3>
                      <p className="xb-item--content">{s.text}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-lg-6 mt-30">
                <div className="fs-process-image-wrap">
                  <div
                    className="fs-process-image-inner bg_img"
                    style={{ backgroundImage: "url(/assets/img/process/bg-img.png)" }}
                  >
                    {steps.map((s, i) => (
                      <div key={i} className={cn("img", active === i && "active")}>
                        <img src={s.image} alt={s.alt} width={420} height={460} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="gt-process-note">
            <strong>{c.noteBold}</strong> {c.note}
          </p>
        </div>
      </div>
    </section>
  );
}
