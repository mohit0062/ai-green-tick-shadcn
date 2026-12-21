"use client";

import * as React from "react";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Home2Pricing() {
  const [yearly, setYearly] = React.useState(false);

  return (
    <div className="fs-pricing-wrapper">
      <div className="sec-title text-center mb-65 plr-20">
        {" "}
        <h2 className="title wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms">
          Simple Plans for Every Stage
        </h2>{" "}
      </div>
      <div className="fs-pricing-inner pos-rel z-1 plr-20 pb-130" style={{ backgroundColor: "#d1fae5" }}>
        <div className="btns_group fs-btns_group xb-corner-shape text-center mb-70">
          {" "}
          <div className="pricing_toggle_btn">
            <span className="cursor-pointer" onClick={() => setYearly(false)}>
              Monthly
            </span>
            <Switch
              checked={yearly}
              onCheckedChange={setYearly}
              aria-label="Annually billing"
              className="gt-billing-switch"
            />
            <span className="cursor-pointer" onClick={() => setYearly(true)}>
              Annually
            </span>
          </div>{" "}
        </div>
        <div className="fs-pricing-wrap">
          <div className="row mt-none-30">
            <div className="col-lg-6 mt-30">
              <div className="fs-pricing-item">
                <div className="xb-item--holder">
                  <div className="xb-item--top ul_li_between">
                    <div className="xb-item--content">
                      <div className="xb-iem--icon">
                        {" "}
                        <img src="/assets/img/pricing/icon01.png" alt="" />{" "}
                      </div>{" "}
                      <h2 className="xb-item--title">Usage-Based Plan</h2>{" "}
                      <p className="xb-item--text">Best for startups or low volume usage.</p>{" "}
                    </div>
                    <div className="xb-item--price_box">
                      {" "}
                      <h3 className="xb-item--price">0.7%</h3>{" "}
                      <span className="xb-item--text">Of billing volume</span>{" "}
                    </div>{" "}
                  </div>
                  <div className="xb-item--btn">
                    {" "}
                    <Button
                      variant="fintech"
                      size="fintech"
                      className="shrink gap-0 thm-btn fintech-btn"
                      nativeButton={false}
                      render={<Link href="/contact" />}
                    >
                      Get Started
                    </Button>{" "}
                  </div>{" "}
                </div>
                <div className="xb-item--list_box">
                  {" "}
                  <h3 className="xb-item--list_title">Features Includes</h3>
                  <ul className="xb-item--list list-unstyled">
                    <li>
                      {" "}
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> No monthly commitment required.{" "}
                    </li>
                    <li>
                      {" "}
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Includes on/off platform billing
                      support.{" "}
                    </li>
                    <li>
                      {" "}
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Secure real-time payment
                      processing.{" "}
                    </li>
                    <li>
                      {" "}
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Fully transparent usage-based
                      pricing.{" "}
                    </li>
                    <li>
                      {" "}
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Reliable standard customer
                      support.{" "}
                    </li>{" "}
                  </ul>{" "}
                </div>{" "}
              </div>{" "}
            </div>
            <div className="col-lg-6 mt-30">
              <div className={cn("fs-pricing-item pricing_block", yearly && "active")}>
                <div className="xb-item--holder">
                  <div className="xb-item--top pos-rel ul_li_between">
                    <div className="xb-item--content">
                      <div className="xb-iem--icon">
                        {" "}
                        <img src="/assets/img/pricing/icon02.png" alt="" />{" "}
                      </div>{" "}
                      <h2 className="xb-item--title">Growth plan</h2>{" "}
                      <p className="xb-item--text">Best for businesses with steady volume.</p>{" "}
                    </div>
                    <div className="xb-item--price_box pricing_amount_monthly">
                      {" "}
                      <h3 className="xb-item--price">$499</h3> <span className="xb-item--text">Per month</span>{" "}
                    </div>
                    <div className="xb-item--price_box pricing_amount_yearly">
                      {" "}
                      <h3 className="xb-item--price">$5,389</h3> <span className="xb-item--text">Per Year</span>{" "}
                    </div>
                    <div className="xb-pricing-scribble">
                      {" "}
                      <p className="text text-center">
                        Save 10% <br /> Yearly
                      </p>{" "}
                      <svg
                        className="line-svg"
                        width="111"
                        height="64"
                        viewBox="0 0 111 64"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        {" "}
                        <path
                          d="M8.8039 19.7373L3.32089 37.2569C7.43141 36.5551 15.8304 36.9538 16.5423 44.1631"
                          stroke="#533AFD"
                          strokeWidth="1.5"
                        />{" "}
                        <path
                          d="M102.755 43.5608C111.755 28.0607 111.058 39.5834 102.754 33.4017C90.3729 24.1847 76.562 19.0258 74.102 26.7036C71.6421 34.3814 52.724 60.5095 31.1272 33.4018C19.2395 23.1459 13.4 26.9406 4.68537 36.4566"
                          stroke="#533AFD"
                          strokeDasharray="4 4"
                        />{" "}
                      </svg>{" "}
                    </div>{" "}
                  </div>
                  <div className="xb-item--btn">
                    {" "}
                    <Button
                      variant="fintech"
                      size="fintech"
                      className="shrink gap-0 thm-btn fintech-btn"
                      nativeButton={false}
                      render={<Link href="/contact" />}
                    >
                      Get Started
                    </Button>{" "}
                  </div>{" "}
                </div>
                <div className="xb-item--list_box">
                  {" "}
                  <h3 className="xb-item--list_title">Features Includes</h3>
                  <ul className="xb-item--list list-unstyled">
                    <li>
                      {" "}
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Up to $100,000 billing volume per
                      month.{" "}
                    </li>
                    <li>
                      {" "}
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> 0.6% for additional billing
                      volume.{" "}
                    </li>
                    <li>
                      {" "}
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Fully predictable monthly cost
                      structure.{" "}
                    </li>
                    <li>
                      {" "}
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Advanced performance analytics
                      dashboard.{" "}
                    </li>
                    <li>
                      {" "}
                      <img src="/assets/img/icon/check-primary04.svg" alt="" /> Dedicated priority email
                      support.{" "}
                    </li>{" "}
                  </ul>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>
          <div className="fs-pricing-bottom text-center">
            {" "}
            <p className="text">Get a custom plan for high-volume or unique business needs.</p>
            <div className="fs-pricing-btn wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms">
              {" "}
              <Button
                variant="fintech"
                size="fintech"
                className="shrink gap-0 thm-btn fintech-btn"
                nativeButton={false}
                render={<Link href="/contact" />}
              >
                Contact sales team
              </Button>{" "}
            </div>{" "}
          </div>{" "}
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
