"use client";

import * as React from "react";
import { PRICING_PLANS, PricingCard } from "@/components/shared/pricing-card";

export function PricingPlans() {
  const [yearly, setYearly] = React.useState(false);

  return (
    <div className="fs-pricing-wrapper">
      <div className="sec-title text-center mb-65 plr-20">
        {" "}
        <h2 className="title wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms">
          Choose the Right Plan for Your Business
        </h2>{" "}
        <p>
          Whether you&apos;re a growing business or managing communication at scale, find a plan that works for your
          requirements.
        </p>{" "}
      </div>
      <div className="fs-pricing-inner pos-rel z-1 plr-20 pb-130" style={{ backgroundColor: "#d1fae5" }}>
        <div className="fs-pricing-wrap">
          <div className="row mt-none-30 pricing-plan-grid">
            {PRICING_PLANS.map((plan) => (
              <div key={plan.tier} className="col-md-6 col-xl-3 mt-30">
                <PricingCard plan={plan} active={yearly} />
              </div>
            ))}
          </div>{" "}
          <p className="pricing-reference-note text-center">
            Prices exclude GST and WhatsApp messaging charges.
          </p>{" "}
        </div>
        <div className="xb-section-shape">
          <div className="shape shape--1">
            {" "}
            <img src="/assets/img/shape/fea-shape01.png" alt="" />{" "}
          </div>
          <div className="shape shape--2">
            {" "}
            <img src="/assets/img/shape/fea-shape02.png" alt="" />{" "}
          </div>
          <div className="shape shape--3">
            {" "}
            <img src="/assets/img/shape/fea-shape03.png" alt="" />{" "}
          </div>
          <div className="shape shape--4">
            {" "}
            <img src="/assets/img/shape/fea-shape04.png" alt="" />{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}
