"use client";

import * as React from "react";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/legacy/legacy-ui";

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
            <div className="col-md-6 col-xl-3 mt-30">
              <article className={cn("fs-pricing-item pricing_block", yearly && "active")}>
                <div className="xb-item--holder">
                  <div className="xb-item--top ul_li_between">
                    <div className="xb-item--content">
                      <div className="xb-iem--icon pricing-tier-icon pricing-tier-icon--basic" aria-hidden="true"></div>{" "}
                      <h3 className="xb-item--title">Basic</h3>{" "}
                      <p className="xb-item--text">For businesses getting started</p>{" "}
                    </div>
                    <div className="xb-item--price_box pricing_amount_monthly">
                      {" "}
                      <p className="pricing-monthly-line">
                        <span className="xb-item--price">₹1,500</span> <span className="xb-item--text">/ month</span>
                      </p>{" "}
                    </div>
                    <div className="xb-item--price_box pricing_amount_yearly">
                      {" "}
                      <p className="pricing-quote">Contact sales</p>{" "}
                      <span className="xb-item--text">For yearly pricing</span>{" "}
                    </div>{" "}
                  </div>{" "}
                  <p className="pricing-plan-description">
                    A starting point for businesses looking to establish their WhatsApp communication and manage
                    customer engagement.
                  </p>{" "}
                </div>
                <div className="xb-item--list_box">
                  {" "}
                  <h4 className="xb-item--list_title">Plan highlights</h4>
                  <ul className="xb-item--list list-unstyled">
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> WhatsApp Business API access
                    </li>
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Customer communication tools
                    </li>
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Campaign and broadcast capabilities
                    </li>
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Contact management
                    </li>
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Automation capabilities
                    </li>{" "}
                  </ul>{" "}
                </div>
                <div className="xb-item--btn">
                  <Button
                    variant="fintech"
                    size="fintech"
                    className="shrink gap-0 thm-btn fintech-btn"
                    nativeButton={false}
                    render={<a href="https://ai-greentick-dashboard-one.vercel.app/signup" />}
                  >
                    Get Started
                  </Button>
                </div>{" "}
              </article>{" "}
            </div>
            <div className="col-md-6 col-xl-3 mt-30">
              <article className={cn("fs-pricing-item pricing_block", yearly && "active")}>
                <div className="xb-item--holder">
                  <div className="xb-item--top ul_li_between">
                    <div className="xb-item--content">
                      <div className="xb-iem--icon pricing-tier-icon pricing-tier-icon--pro" aria-hidden="true"></div>{" "}
                      <h3 className="xb-item--title">Pro</h3>{" "}
                      <p className="xb-item--text">For businesses ready to grow</p>{" "}
                    </div>
                    <div className="xb-item--price_box pricing_amount_monthly">
                      {" "}
                      <p className="pricing-monthly-line">
                        <span className="xb-item--price">₹3,200</span> <span className="xb-item--text">/ month</span>
                      </p>{" "}
                    </div>
                    <div className="xb-item--price_box pricing_amount_yearly">
                      {" "}
                      <p className="pricing-quote">Contact sales</p>{" "}
                      <span className="xb-item--text">For yearly pricing</span>{" "}
                    </div>{" "}
                  </div>{" "}
                  <p className="pricing-plan-description">
                    Bring your customer communication, campaigns and automation into a more organised workflow as your
                    business grows.
                  </p>{" "}
                </div>
                <div className="xb-item--list_box">
                  {" "}
                  <h4 className="xb-item--list_title">Plan highlights</h4>
                  <ul className="xb-item--list list-unstyled">
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Everything in Basic
                    </li>
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Advanced campaign capabilities
                    </li>
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Expanded automation workflows
                    </li>
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Team collaboration capabilities
                    </li>
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Customer engagement insights
                    </li>{" "}
                  </ul>{" "}
                </div>
                <div className="xb-item--btn">
                  <Button
                    variant="fintech"
                    size="fintech"
                    className="shrink gap-0 thm-btn fintech-btn"
                    nativeButton={false}
                    render={<a href="https://ai-greentick-dashboard-one.vercel.app/signup" />}
                  >
                    Choose Pro
                  </Button>
                </div>{" "}
              </article>{" "}
            </div>
            <div className="col-md-6 col-xl-3 mt-30">
              <article className={cn("fs-pricing-item pricing_block", yearly && "active")}>
                <div className="xb-item--holder">
                  <div className="xb-item--top ul_li_between">
                    <div className="xb-item--content">
                      <div className="pricing-featured-heading">
                        <div
                          className="xb-iem--icon pricing-tier-icon pricing-tier-icon--premium"
                          aria-hidden="true"
                        ></div>{" "}
                        <Eyebrow className="api-eyebrow pricing-popular">Most Popular</Eyebrow>{" "}
                      </div>{" "}
                      <h3 className="xb-item--title">Premium</h3>{" "}
                      <p className="xb-item--text">For businesses scaling engagement</p>{" "}
                    </div>
                    <div className="xb-item--price_box pricing_amount_monthly">
                      {" "}
                      <p className="pricing-monthly-line">
                        <span className="xb-item--price">₹9,100</span> <span className="xb-item--text">/ month</span>
                      </p>{" "}
                    </div>
                    <div className="xb-item--price_box pricing_amount_yearly">
                      {" "}
                      <p className="pricing-quote">Contact sales</p>{" "}
                      <span className="xb-item--text">For yearly pricing</span>{" "}
                    </div>{" "}
                  </div>{" "}
                  <p className="pricing-plan-description">
                    Manage growing customer interactions with more advanced communication, automation and team
                    management capabilities.
                  </p>{" "}
                </div>
                <div className="xb-item--list_box">
                  {" "}
                  <h4 className="xb-item--list_title">Plan highlights</h4>
                  <ul className="xb-item--list list-unstyled">
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Everything in Pro
                    </li>
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Advanced chatbot workflows
                    </li>
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> AI-powered communication capabilities
                    </li>
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Enhanced reporting and analytics
                    </li>
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Expanded team and operational
                      capabilities
                    </li>{" "}
                  </ul>{" "}
                </div>
                <div className="xb-item--btn">
                  <Button
                    variant="fintech"
                    size="fintech"
                    className="shrink gap-0 thm-btn fintech-btn"
                    nativeButton={false}
                    render={<a href="https://ai-greentick-dashboard-one.vercel.app/signup" />}
                  >
                    Choose Premium
                  </Button>
                </div>{" "}
              </article>{" "}
            </div>
            <div className="col-md-6 col-xl-3 mt-30">
              <article className={cn("fs-pricing-item pricing_block", yearly && "active")}>
                <div className="xb-item--holder">
                  <div className="xb-item--top ul_li_between">
                    <div className="xb-item--content">
                      <div
                        className="xb-iem--icon pricing-tier-icon pricing-tier-icon--unlimited"
                        aria-hidden="true"
                      ></div>{" "}
                      <h3 className="xb-item--title">Unlimited</h3>{" "}
                      <p className="xb-item--text">For high-volume business operations</p>{" "}
                    </div>
                    <div className="xb-item--price_box pricing_amount_monthly">
                      {" "}
                      <p className="pricing-monthly-line">
                        <span className="xb-item--price">₹45,000</span> <span className="xb-item--text">/ month</span>
                      </p>{" "}
                    </div>
                    <div className="xb-item--price_box pricing_amount_yearly">
                      {" "}
                      <p className="pricing-quote">Contact sales</p>{" "}
                      <span className="xb-item--text">For yearly pricing</span>{" "}
                    </div>{" "}
                  </div>{" "}
                  <p className="pricing-plan-description">
                    Designed for businesses with larger communication requirements, multiple workflows and growing
                    operational complexity.
                  </p>{" "}
                </div>
                <div className="xb-item--list_box">
                  {" "}
                  <h4 className="xb-item--list_title">Plan highlights</h4>
                  <ul className="xb-item--list list-unstyled">
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Everything in Premium
                    </li>
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Higher usage and operational limits
                    </li>
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Advanced platform capabilities
                    </li>
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Expanded integration requirements
                    </li>
                    <li>
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Priority business support
                    </li>{" "}
                  </ul>{" "}
                </div>
                <div className="xb-item--btn">
                  <Button
                    variant="fintech"
                    size="fintech"
                    className="shrink gap-0 thm-btn fintech-btn"
                    nativeButton={false}
                    render={<Link href="/contact" />}
                  >
                    Talk to Sales
                  </Button>
                </div>{" "}
              </article>{" "}
            </div>{" "}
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
