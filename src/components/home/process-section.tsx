"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/* Images: public/assets/img/process/step-0N.png, rendered from scripts/process-steps.html. */
const steps = [
  {
    title: "01. Connect Your WhatsApp Business API",
    text: "Bring an eligible existing number or set up a new WhatsApp Business API account. Our team can assist with account creation, verification and onboarding.",
    icon: "process-icon01.svg",
    img: "step-01.png",
    alt: "Connect an existing or new WhatsApp number and onboarding steps",
  },
  {
    title: "02. Set Up Your Workspace",
    text: "Configure your communication workspace and get your campaigns, chatbot workflows and team conversations ready.",
    icon: "process-icon02.svg",
    img: "step-02.png",
    alt: "Workspace setup with campaigns, chatbot and team inbox turned on",
  },
  {
    title: "03. Start Engaging Customers",
    text: "Launch WhatsApp campaigns, manage enquiries through your shared inbox and automate customer interactions.",
    icon: "process-icon03.svg",
    img: "step-03.png",
    alt: "Live campaign results and shared inbox chats",
  },
  {
    title: "04. Manage Your Communication",
    text: "Bring your customer communication workflows together and use the platform's available reporting tools to understand and improve your engagement.",
    icon: "process-icon01.svg",
    img: "step-04.png",
    alt: "Communication overview chart with chats, reply time and orders",
  },
];

const AUTO_ADVANCE_MS = 3000;

export function ProcessSection() {
  const [active, setActive] = React.useState(0);

  // One timer per step: when it ends, go to the next one (4 -> back to 1).
  // Re-armed on every change, so a click restarts the count from that step.
  React.useEffect(() => {
    const id = window.setTimeout(() => setActive((i) => (i + 1) % steps.length), AUTO_ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [active]);

  const select = (i: number) => setActive(i);

  return (
    <section className="process pt-125">
      <div className="container mxw-1330">
        <div className="fs-process-wrapper plr-20">
          <div className="sec-title text-center gt-eco-head">
            <p className="gt-eco-eyebrow">Getting started</p>
            <h2 className="title">Get Your Business Started on WhatsApp in Four Steps.</h2>
            <p className="gt-eco-lead">
              Move from WhatsApp Business API setup to organised customer communication with guidance from our team.
            </p>
          </div>
          <div className="fs-process-wrap">
            <div className="row mt-none-30">
              <div className="col-lg-6 mt-30">
                <div className="fs-process-container" role="tablist" aria-orientation="vertical">
                  {steps.map((s, i) => (
                    <div
                      key={s.title}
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
                      <h3 className="xb-item--title">{s.title.replace(/^\d+\.\s*/, "")}</h3>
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
                      <div key={s.img} className={cn("img", active === i && "active")}>
                        <img src={`/assets/img/process/${s.img}`} alt={s.alt} width={420} height={460} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="gt-process-note">
            <strong>Moving from another WhatsApp API provider?</strong> Our team can assist with migration, subject to
            WhatsApp and Meta requirements.
          </p>
        </div>
      </div>
    </section>
  );
}
