// Generated from sastik-frontend/home-2.html — markup ported to JSX with shadcn components.
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { type FaqItem } from "@/components/legacy/legacy-faq";
import { FaqSection } from "@/components/home/faq-section";
import { Marquee } from "@/components/home/marquee";
import { Home2DashboardTabs } from "./home2-dashboard-tabs";
import { Home2StoryCarousel } from "./home2-story-carousel";
import { Home2Pricing } from "./home2-pricing";

const ACCORDION_1: FaqItem[] = [
  {
    q: "What payment methods do you support?",
    a: (
      <>
        <p>
          We support all major payment methods, including credit and debit cards, digital wallets, and bank transfers
          both locally and globally worldwide.
        </p>
      </>
    ),
  },
  {
    q: "Can I accept payments in multiple currencies?",
    a: (
      <>
        <p>
          <span>Yes!</span> Our platform allows you to accept payments in multiple currencies and automatically handles
          foreign exchange (FX) for a global experience.
        </p>
      </>
    ),
  },
  {
    q: "Do you support subscription or recurring billing?",
    a: (
      <>
        <p>
          <span>Yes!</span> Our platform can handle any billing model, including subscriptions, usage-based billing, and
          one-time payments, giving you full flexibility.
        </p>
      </>
    ),
  },
  {
    q: "Is my payment data secure?",
    a: (
      <>
        <p>
          <span>Absolutely.</span> We use advanced encryption and comply with PCI-DSS standards to ensure your
          customers’ payment data is safe and secure.
        </p>
      </>
    ),
  },
  {
    q: "Can I track cash flow in real time?",
    a: (
      <>
        <p>
          <span>Yes.</span> Our dashboard gives you real-time insights into incoming and outgoing payments, helping you
          make smarter financial decisions instantly.
        </p>
      </>
    ),
  },
];

export function Home2Content() {
  return (
    <div>
      <section className="hero-area hero-area--four pos-rel">
        <div className="container mxw-1330">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-12">
              <div className="xb-hero-content text-center">
                <div className="sec-title">
                  {" "}
                  <h2 className="title xb-blur-title heroTitleUp" data-animation-delay="0ms">
                    Take control{" "}
                    <span className="dollar" style={{ background: "transparent", border: 0, padding: 0, transform: "none", width: "auto", height: "auto", boxShadow: "none", borderRadius: 0, margin: "0 6px", verticalAlign: "middle" }}>
                      <img src="/assets/img/hero/whatsapp-3d.svg" alt="WhatsApp" width={84} height={84} style={{ transform: "rotate(-8deg)", width: "clamp(56px, 7vw, 84px)", height: "auto" }} />
                    </span>{" "}
                    of every payment flow
                  </h2>{" "}
                </div>{" "}
                <p className="xb-item--content xb-blur-content xbFadeUpContent" data-animation-delay="100ms">
                  One simple system to handle payments and grow your business.
                </p>
                <div
                  className="xb-hero-btn xb-item--btn ul_li justify-content-center xbFadeUpItem"
                  data-animation-delay="200ms"
                >
                  {" "}
                  <Button
                    variant="fintech"
                    size="fintech"
                    className="shrink gap-0 thm-btn fintech-btn"
                    nativeButton={false}
                    render={<a href="https://ai-greentick-dashboard-one.vercel.app/signup" />}
                  >
                    Start free trial
                  </Button>{" "}
                  <Button
                    variant="fintechOutline"
                    size="fintech"
                    className="shrink gap-0 thm-btn fintech-btn fintech-btn--white"
                    nativeButton={false}
                    render={<Link href="/contact" />}
                  >
                    Book a demo
                  </Button>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>
        <div className="xb-hero-shape">
          <div className="shape shape--1 xb-blur-title xbFadeUpItem" data-animation-delay="250ms">
            {" "}
            <img className="updown" src="/assets/img/hero/icon-img01.png" alt="" />{" "}
          </div>
          <div className="shape shape--2 xb-blur-title xbFadeUpItem" data-animation-delay="350ms">
            {" "}
            <img className="updown-2" src="/assets/img/hero/icon-img02.png" alt="" />{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="dashboard">
        <div className="container mxw-1330">
          <Home2DashboardTabs />{" "}
        </div>{" "}
      </section>
      <section className="brand pt-130 pb-105">
        <div className="container mxw-1330">
          <div className="fs-brand-wrapper text-center">
            {" "}
            <p className="fs-brand-top">
              Trusted by <span>300+</span> global brands
            </p>
            <Marquee className="fs-brand-marquee-wrap o-hidden marquee-left" direction="left">
              <ul className="fs-brand-marquee">
                <li className="fs-marquee-item">
                  <img src="/assets/img/brand/brand-logo07.png" alt="" />
                </li>
                <li className="fs-marquee-item">
                  <img src="/assets/img/brand/brand-logo08.png" alt="" />
                </li>
                <li className="fs-marquee-item">
                  <img src="/assets/img/brand/brand-logo09.png" alt="" />
                </li>
                <li className="fs-marquee-item">
                  <img src="/assets/img/brand/brand-logo10.png" alt="" />
                </li>
                <li className="fs-marquee-item">
                  <img src="/assets/img/brand/brand-logo11.png" alt="" />
                </li>
                <li className="fs-marquee-item">
                  <img src="/assets/img/brand/brand-logo12.png" alt="" />
                </li>
                <li className="fs-marquee-item">
                  <img src="/assets/img/brand/brand-logo13.png" alt="" />
                </li>{" "}
              </ul>
            </Marquee>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="solution" id="solution">
        <div className="container mxw-1330">
          <div className="fs-solution-wrapper plr-20">
            <div className="sec-title text-center mb-65">
              {" "}
              <h2 className="title wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms">
                Your Problem Our Solutions
              </h2>{" "}
            </div>
            <div className="row mt-none-30">
              <div className="col-lg-6 mt-30">
                <div className="fs-solution-item wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms">
                  {" "}
                  <h2 className="xb-title">The Problems</h2>{" "}
                  <p className="xb-content">
                    Managing multiple providers leads to errors, delays, and hidden costs that make operations slower
                    and harder to control.
                  </p>
                  <div className="fs-solution-chart_box">
                    <div className="xb-item--holder">
                      <div className="xb-item--chart_img">
                        {" "}
                        <img src="/assets/img/shape/chart-circle.png" alt="" />{" "}
                      </div>{" "}
                      <p className="xb-item--content">Total Transferred</p>{" "}
                      <h2 className="xb-item--number xb-odm">
                        {" "}
                        <span className="suffix">$</span>
                        <span className="xbo" data-count="12,450">
                          00
                        </span>{" "}
                      </h2>
                      <ul className="xb-item--meta ul_li">
                        <li>
                          Average transfer time:{" "}
                          <span>
                            {" "}
                            <i className="fa-solid fa-angle-left"></i>3m{" "}
                          </span>{" "}
                        </li>
                        <li>
                          story rate: <span>49.9%</span>
                        </li>{" "}
                      </ul>{" "}
                    </div>
                    <div className="fs-tag-list">
                      <div className="xb-item--warning_img">
                        {" "}
                        <img src="/assets/img/shape/warning.png" alt="" />{" "}
                      </div>
                      <div className="xb-item--list_box">
                        <ul className="xb-item--list ul_li_between">
                          <li>
                            <span>
                              <i className="fa-solid fa-circle-exclamation"></i>
                            </span>
                            Limited Control
                          </li>
                          <li>
                            <span>
                              <i className="fa-solid fa-triangle-exclamation"></i>
                            </span>
                            Hidden Costs
                          </li>{" "}
                        </ul>
                        <ul className="xb-item--list ul_li_between justify-content-center">
                          <li>
                            <span>
                              <i className="fa-solid fa-triangle-exclamation"></i>
                            </span>
                            Slow Integrations
                          </li>{" "}
                        </ul>
                        <ul className="xb-item--list ul_li_between">
                          <li>
                            <span>
                              <i className="fa-solid fa-circle-exclamation"></i>
                            </span>
                            Fragmented Providers
                          </li>
                          <li>
                            <span>
                              <i className="fa-solid fa-circle-exclamation"></i>
                            </span>
                            No Standard System
                          </li>{" "}
                        </ul>{" "}
                      </div>{" "}
                    </div>
                    <div className="xb-item--shape">
                      <div className="shape shape--1">
                        {" "}
                        <img src="/assets/img/shape/solution_shape01.png" alt="" />{" "}
                      </div>
                      <div className="shape shape--2">
                        {" "}
                        <img src="/assets/img/shape/solution_shape02.png" alt="" />{" "}
                      </div>
                      <div className="shape shape--3">
                        {" "}
                        <img src="/assets/img/shape/solution_shape03.png" alt="" />{" "}
                      </div>
                      <div className="shape shape--4">
                        {" "}
                        <img src="/assets/img/shape/solution_shape04.png" alt="" />{" "}
                      </div>
                      <div className="shape shape--5">
                        {" "}
                        <img src="/assets/img/shape/circle-blur02.png" alt="" />{" "}
                      </div>
                      <div className="shape shape--6">
                        {" "}
                        <img src="/assets/img/shape/circle-blur02.png" alt="" />{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>
              <div className="col-lg-6 mt-30">
                <div className="fs-solution-item wow fadeInUp" data-wow-delay="150ms" data-wow-duration="600ms">
                  {" "}
                  <h2 className="xb-title">The Solutions</h2>{" "}
                  <p className="xb-content">
                    AI GreenTick gives you one platform to manage providers, keep costs under control, and run workflows
                    smoothly all in one place.
                  </p>
                  <div className="fs-solution-chart_box fa-chart-two">
                    <div className="xb-item--holder">
                      <div className="xb-item--chart_img">
                        {" "}
                        <img src="/assets/img/shape/chart-circle02.png" alt="" />{" "}
                      </div>{" "}
                      <p className="xb-item--content">Total Transferred</p>{" "}
                      <h2 className="xb-item--number xb-odm">
                        {" "}
                        <span className="suffix">$</span>
                        <span className="xbo" data-count="12,550">
                          00
                        </span>{" "}
                      </h2>
                      <ul className="xb-item--meta ul_li">
                        <li>
                          Average transfer time:{" "}
                          <span>
                            {" "}
                            <i className="fa-solid fa-angle-left"></i>3s{" "}
                          </span>{" "}
                        </li>
                        <li>
                          story rate: <span>99.9%</span>
                        </li>{" "}
                      </ul>{" "}
                    </div>
                    <div className="fs-tag-list">
                      <div className="xb-item--list_box ul_li">
                        <ul className="xb-item--list ul_li">
                          <li>
                            <span>
                              <img src="/assets/img/icon/sol-icon01.svg" alt="" />
                            </span>
                            All-in-One Platform
                          </li>
                          <li>
                            <span>
                              <img src="/assets/img/icon/sol-icon02.svg" alt="" />
                            </span>
                            Cost Transparency
                          </li>
                          <li>
                            <span>
                              <img src="/assets/img/icon/sol-icon03.svg" alt="" />
                            </span>
                            Fast Integrations
                          </li>
                          <li>
                            <span>
                              <img src="/assets/img/icon/sol-icon04.svg" alt="" />
                            </span>
                            Simplified System
                          </li>{" "}
                        </ul>
                        <ul className="xb-item--list ul_li">
                          <li>
                            <span>
                              <img src="/assets/img/icon/sol-icon05.svg" alt="" />
                            </span>
                            Full Control Dashboard
                          </li>
                          <li className="logo-img">
                            <img src="/assets/img/solution/logo.png" alt="" />
                          </li>{" "}
                        </ul>{" "}
                      </div>{" "}
                    </div>
                    <div className="xb-item--shape">
                      <div className="shape shape--1">
                        {" "}
                        <img src="/assets/img/shape/solution_shape05.png" alt="" />{" "}
                      </div>
                      <div className="shape shape--2">
                        {" "}
                        <img src="/assets/img/shape/solution_shape06.png" alt="" />{" "}
                      </div>
                      <div className="shape shape--3">
                        {" "}
                        <img src="/assets/img/shape/solution_shape07.png" alt="" />{" "}
                      </div>
                      <div className="shape shape--4">
                        {" "}
                        <img src="/assets/img/shape/solution_shape08.png" alt="" />{" "}
                      </div>
                      <div className="shape shape--5">
                        {" "}
                        <img src="/assets/img/shape/circle-blur03.png" alt="" />{" "}
                      </div>
                      <div className="shape shape--6">
                        {" "}
                        <img src="/assets/img/shape/circle-blur03.png" alt="" />{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>
            <div className="row mt-40">
              <div className="col-12">
                <div
                  className="p-4 rounded-4 ul_li_between flex-wrap"
                  style={{
                    background: "#ffffff",
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 10px 30px rgba(15, 23, 42, 0.04)",
                  }}
                >
                  <div className="d-flex align-items-center gap-3">
                    <div
                      style={{
                        width: "52px",
                        height: "52px",
                        borderRadius: "12px",
                        background: "rgba(16, 185, 129, 0.12)",
                        color: "#10b981",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "20px",
                      }}
                    >
                      {" "}
                      <i className="fa-brands fa-whatsapp"></i>{" "}
                    </div>
                    <div>
                      {" "}
                      <span
                        className="d-block text-uppercase fw-bold"
                        style={{ color: "#059669", fontSize: "12px", letterSpacing: "0.08em" }}
                      >
                        Featured Solution
                      </span>{" "}
                      <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", margin: "0" }}>
                        WhatsApp Sales &amp; Customer Communication (AI GreenTick)
                      </h3>{" "}
                      <p style={{ margin: "0", color: "#475569", fontSize: "14px" }}>
                        Broadcasts, automated order notifications, shared team inbox, and chatbot workflows.
                      </p>{" "}
                    </div>{" "}
                  </div>
                  <div>
                    {" "}
                    <Button
                      variant="fintech"
                      size="fintech"
                      className="shrink gap-0 thm-btn fintech-btn"
                      nativeButton={false}
                      render={<Link href="/ecommerce" />}
                    >
                      View WhatsApp Solution
                    </Button>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="feature border-btm pos-rel pt-125 pb-130" id="feature">
        <div className="container mxw-1330">
          <div className="fs-feature-wrapper plr-20">
            <div className="sec-title text-center mb-65">
              {" "}
              <h2 className="title wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms">
                Smarter Finance Starts Here
              </h2>{" "}
            </div>
            <div className="row mt-none-30">
              <div className="col-xl-8 col-lg-12 mt-30">
                <div className="fs-feature-item large-item">
                  <div className="xb-item--top mb-35">
                    {" "}
                    <h2 className="xb-item--title">Accept Global Payment Optimization</h2>{" "}
                    <p className="xb-item--content">
                      Easily accept payments from anywhere in the world with fast, secure, and low-cost transactions.
                    </p>{" "}
                  </div>
                  <div className="xb-item--img">
                    <div className="img-1">
                      {" "}
                      <img src="/assets/img/feature/fea-img01.png" alt="" />{" "}
                    </div>
                    <div className="img-2 wow zoomIn" data-wow-delay="0ms" data-wow-duration="600ms">
                      {" "}
                      <img src="/assets/img/feature/fea-img02.png" alt="" />{" "}
                    </div>{" "}
                  </div>
                  <div className="xb-item--shape_box">
                    <div className="shape shape--1">
                      {" "}
                      <img src="/assets/img/shape/dot-shape.png" alt="" />{" "}
                    </div>
                    <div className="shape shape--2 zoominup">
                      {" "}
                      <img src="/assets/img/shape/line_shape.png" alt="" />{" "}
                    </div>
                    <div className="shape shape--3"></div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>
              <div className="col-xl-4 col-md-6 mt-30">
                <div className="fs-feature-item light_green">
                  <div className="xb-item--top mb-35">
                    {" "}
                    <h2 className="xb-item--title">Accept online payments</h2>{" "}
                    <p className="xb-item--content">
                      Make online payments simple, secure, and completely hassle-free for your clients.
                    </p>{" "}
                  </div>
                  <div className="xb-item--marquee_wrap">
                    <div className="xb-item--marquee_inner ul_li_between">
                      <div className="xb-item--marquee marquee-first">
                        <div className="xb-logo">
                          <img src="/assets/img/feature/logo01.jpg" alt="" />
                        </div>
                        <div className="xb-logo">
                          <img src="/assets/img/feature/logo02.jpg" alt="" />
                        </div>
                        <div className="xb-logo">
                          <img src="/assets/img/feature/logo03.jpg" alt="" />
                        </div>
                        <div className="xb-logo">
                          <img src="/assets/img/feature/logo04.jpg" alt="" />
                        </div>
                        <div className="xb-logo">
                          <img src="/assets/img/feature/logo01.jpg" alt="" />
                        </div>
                        <div className="xb-logo">
                          <img src="/assets/img/feature/logo02.jpg" alt="" />
                        </div>
                        <div className="xb-logo">
                          <img src="/assets/img/feature/logo03.jpg" alt="" />
                        </div>
                        <div className="xb-logo">
                          <img src="/assets/img/feature/logo04.jpg" alt="" />
                        </div>{" "}
                      </div>
                      <div className="xb-item--card">
                        <img src="/assets/img/feature/card-img.png" alt="" />
                      </div>
                      <div className="xb-item--marquee marquee-2">
                        <div className="xb-logo">
                          <img src="/assets/img/feature/logo05.jpg" alt="" />
                        </div>
                        <div className="xb-logo">
                          <img src="/assets/img/feature/logo06.jpg" alt="" />
                        </div>
                        <div className="xb-logo">
                          <img src="/assets/img/feature/logo07.jpg" alt="" />
                        </div>
                        <div className="xb-logo">
                          <img src="/assets/img/feature/logo08.jpg" alt="" />
                        </div>
                        <div className="xb-logo">
                          <img src="/assets/img/feature/logo05.jpg" alt="" />
                        </div>
                        <div className="xb-logo">
                          <img src="/assets/img/feature/logo06.jpg" alt="" />
                        </div>
                        <div className="xb-logo">
                          <img src="/assets/img/feature/logo07.jpg" alt="" />
                        </div>
                        <div className="xb-logo">
                          <img src="/assets/img/feature/logo08.jpg" alt="" />
                        </div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>
                  <div className="xb-item--logo">
                    <div className="xb-circle">
                      <div className="xb-logo">
                        {" "}
                        <img src="/assets/img/icon/logo-icon.svg" alt="" />{" "}
                      </div>
                      <div className="round-shape">
                        <img src="/assets/img/shape/round-shape.png" alt="" />
                      </div>{" "}
                    </div>
                    <div className="shape">
                      <img src="/assets/img/shape/round-shape02.png" alt="" />
                    </div>{" "}
                  </div>
                  <div className="xb-item--shape">
                    <div className="shape shape--1">
                      {" "}
                      <img src="/assets/img/shape/blur-shape.png" alt="" />{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>
              <div className="col-xl-4 col-md-6 mt-30">
                <div className="fs-feature-item light_cream">
                  <div className="xb-item--top mb-45">
                    {" "}
                    <h2 className="xb-item--title">Accept online payments</h2>{" "}
                    <p className="xb-item--content">
                      Make online payments simple, secure, and completely hassle-free for your clients.
                    </p>{" "}
                  </div>
                  <div className="xb-item--dashboard_img">
                    <div className="img img--one">
                      <img src="/assets/img/feature/fea-img03.png" alt="" />
                    </div>
                    <div className="img img--two">
                      <div className="img">
                        {" "}
                        <img src="/assets/img/feature/fea-img04.png" alt="" />
                        <div className="round-circle">
                          {" "}
                          <img src="/assets/img/shape/round-shape03.png" alt="" />{" "}
                        </div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>
                  <div className="xb-item--shape">
                    <div className="shape shape--1">
                      {" "}
                      <img src="/assets/img/shape/fea_shape01.png" alt="" />{" "}
                    </div>
                    <div className="shape shape--2 updown">
                      {" "}
                      <img src="/assets/img/shape/arrow_shape.png" alt="" />{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>
              <div className="col-xl-4 col-md-6 mt-30">
                <div className="fs-feature-item light_pink">
                  <div className="xb-item--top mb-45">
                    {" "}
                    <h2 className="xb-item--title">Accept online payments</h2>{" "}
                    <p className="xb-item--content">
                      Make online payments simple, secure, and completely hassle-free for your clients.
                    </p>{" "}
                  </div>
                  <div className="xb-item--review_container wow">
                    <div className="xb-item--review_box">
                      {" "}
                      <h2 className="xb-title">Revenue Overview</h2>
                      <div className="xb-chart">
                        <div className="chart-item">
                          {" "}
                          <span></span> <p>Jan</p>{" "}
                        </div>
                        <div className="chart-item">
                          {" "}
                          <span></span> <p>Feb</p>{" "}
                        </div>
                        <div className="chart-item">
                          {" "}
                          <span></span> <p>Mar</p>{" "}
                        </div>
                        <div className="chart-item">
                          {" "}
                          <span></span> <p>Apr</p>{" "}
                        </div>
                        <div className="chart-item">
                          {" "}
                          <span></span> <p>May</p>{" "}
                        </div>
                        <div className="chart-item">
                          {" "}
                          <span></span> <p>Jun</p>{" "}
                        </div>
                        <div className="chart-item">
                          {" "}
                          <span></span> <p>Jul</p>{" "}
                        </div>
                        <div className="chart-item">
                          {" "}
                          <span></span> <p>Aug</p>{" "}
                        </div>{" "}
                      </div>
                      <div className="xb-item--price_box ul_li">
                        {" "}
                        <h3 className="xb-price">
                          <sup>$</sup>3,286
                        </h3>{" "}
                        <span className="xb-discount">
                          <i className="fa-regular fa-arrow-up"></i> 125%
                        </span>{" "}
                      </div>{" "}
                      <p className="xb-item--text">
                        Revenue is <span>up +$427</span> compared to last month.
                      </p>{" "}
                    </div>{" "}
                  </div>
                  <div className="xb-item--shape">
                    <div className="shape shape--1">
                      {" "}
                      <img src="/assets/img/shape/fea_shape02.png" alt="" />{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>
              <div className="col-xl-4 col-md-6 mt-30">
                <div className="fs-feature-item Pale_green">
                  <div className="xb-item--top mb-45">
                    {" "}
                    <h2 className="xb-item--title">Enable any billing model</h2>{" "}
                    <p className="xb-item--content">
                      Easily support any billing model and from subscriptions to one-time payments.
                    </p>{" "}
                  </div>
                  <div className="xb-item--img">
                    <div className="img-3">
                      <img src="/assets/img/feature/fea-img05.png" alt="" />
                    </div>
                    <div className="img-4 updown">
                      {" "}
                      <img src="/assets/img/feature/fea-img06.png" alt="" />{" "}
                    </div>
                    <div className="line">
                      {" "}
                      <img src="/assets/img/feature/line08.png" alt="" />{" "}
                    </div>{" "}
                  </div>
                  <div className="xb-item--shape">
                    <div className="shape shape--1">
                      {" "}
                      <img src="/assets/img/shape/fea_shape03.png" alt="" />{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>
              <div className="col-lg-12 mt-30">
                <div className="fs-feature-item large-bottom-item">
                  <div className="xb-item--top mb-35">
                    {" "}
                    <h2 className="xb-item--title">Your Card, Your Control</h2>{" "}
                    <p className="xb-item--content">
                      Take full control of your card, managing payments securely and effortlessly anytime, anywhere.
                    </p>{" "}
                  </div>
                  <div className="xb-item--large_img">
                    {" "}
                    <img src="/assets/img/feature/fea-img07.png" alt="" />{" "}
                  </div>
                  <div className="xb-item--btn_box">
                    <div className="arrow-line">
                      <img src="/assets/img/shape/arrow_shape02.png" alt="" />
                    </div>{" "}
                    <a href="#!" className="cart-btn updown">
                      {" "}
                      <span>
                        <img src="/assets/img/icon/cart-icon.svg" alt="" />
                      </span>{" "}
                    </a>{" "}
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
                    </div>
                    <div className="shape shape--5"></div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>
            <div
              className="fs-feature-btn gap-10 mt-60 ul_li justify-content-center wow fadeInUp"
              data-wow-delay="0ms"
              data-wow-duration="600ms"
            >
              {" "}
              <Button
                variant="fintech"
                size="fintech"
                className="shrink gap-0 thm-btn fintech-btn"
                nativeButton={false}
                render={<a href="https://ai-greentick-dashboard-one.vercel.app/signup" />}
              >
                Start free trial
              </Button>{" "}
              <Button
                variant="fintechOutline"
                size="fintech"
                className="shrink gap-0 thm-btn fintech-btn fintech-btn--white"
                nativeButton={false}
                render={<Link href="/contact" />}
              >
                Book a demo
              </Button>{" "}
            </div>{" "}
          </div>{" "}
        </div>
        <div className="xb-dot-box">
          {" "}
          <span></span> <span></span>{" "}
        </div>{" "}
      </section>
      <section className="security z-1 pt-120 pt-xs-125 pos-rel">
        <div className="container mxw-1330">
          <div className="fs-security-wrap o-hidden">
            <div className="xb-item--top text-center">
              {" "}
              <h2 className="xb-item--title">Enterprise Security &amp; Scale</h2>
              <div className="xb-item--counter_box pos-rel">
                {" "}
                <h1 className="xb-item--number">62,0000+</h1>{" "}
                <span className="xb-item--text ul_li wow zoomIn" data-wow-delay="0ms" data-wow-duration="600ms">
                  {" "}
                  <img src="/assets/img/icon/profile.svg" alt="" /> our trusted users{" "}
                </span>{" "}
              </div>
              <div className="xb-item--earth">
                {" "}
                <video
                  className="responsive-video"
                  src="/assets/img/security/earth.mp4"
                  loop
                  muted
                  playsInline
                  autoPlay
                  poster="/assets/img/security/earth.png"
                >
                  {" "}
                </video>
                <div className="cloud-shape">
                  {" "}
                  <img src="/assets/img/security/cloud.png" alt="" />{" "}
                </div>{" "}
              </div>
              <div
                className="fs-security-brand bg_img"
                style={{ backgroundImage: "url(/assets/img/security/bg-shape.png)" }}
              >
                <Marquee className="xb-item--list_wrap marquee-left" direction="left">
                  <ul className="xb-item--list ul_li">
                    <li>
                      <img src="/assets/img/security/logo01.png" alt="" />
                    </li>
                    <li>
                      <img src="/assets/img/security/logo02.png" alt="" />
                    </li>
                    <li>
                      <img src="/assets/img/security/logo03.png" alt="" />
                    </li>
                    <li>
                      <img src="/assets/img/security/logo04.png" alt="" />
                    </li>
                    <li>
                      <img src="/assets/img/security/logo05.png" alt="" />
                    </li>
                    <li>
                      <img src="/assets/img/security/logo01.png" alt="" />
                    </li>
                    <li>
                      <img src="/assets/img/security/logo02.png" alt="" />
                    </li>
                    <li>
                      <img src="/assets/img/security/logo03.png" alt="" />
                    </li>
                    <li>
                      <img src="/assets/img/security/logo04.png" alt="" />
                    </li>
                    <li>
                      <img src="/assets/img/security/logo05.png" alt="" />
                    </li>{" "}
                  </ul>
                </Marquee>
                <div className="xb-item--logo">
                  <img src="/assets/img/security/logo06-greentick.png" alt="" />
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>
          <div className="xb-section-shape xb-security-shape">
            <div className="shape shape--1">
              {" "}
              <img className="updown-2" src="/assets/img/shape/sec_img01.png" alt="" />{" "}
            </div>
            <div className="shape shape--2">
              {" "}
              <img className="updown-2" src="/assets/img/shape/sec_img02.png" alt="" />{" "}
            </div>
            <div className="shape shape--3">
              {" "}
              <img className="updown-2" src="/assets/img/shape/sec_img03.png" alt="" />{" "}
            </div>
            <div className="shape shape--4">
              {" "}
              <img className="updown-2" src="/assets/img/shape/sec_img04.png" alt="" />{" "}
            </div>
            <div className="shape shape--5">
              {" "}
              <img className="updown-2" src="/assets/img/security/vactor02.png" alt="" />{" "}
            </div>
            <div className="shape shape--6">
              {" "}
              <img className="updown" src="/assets/img/security/vactor01.png" alt="" />{" "}
            </div>{" "}
          </div>
          <div className="xb-dot-box">
            {" "}
            <span></span> <span></span>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="process pt-125">
        <div className="container mxw-1330">
          <div className="fs-process-wrapper plr-20">
            <div className="sec-title text-center mb-65">
              {" "}
              <h2 className="title wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms">
                Streamlined Billing Process
              </h2>{" "}
            </div>
            <div className="fs-process-wrap">
              <div className="row mt-none-30">
                <div className="col-lg-6 mt-30">
                  <div className="fs-process-container">
                    <div className="fs-process-item active">
                      <div className="xb-item--icon">
                        {" "}
                        <img src="/assets/img/icon/process-icon01.svg" alt="" />{" "}
                      </div>{" "}
                      <h2 className="xb-item--title">01. Accept and Manage Payments.</h2>{" "}
                      <p className="xb-item--content">Accept payments and manage everything in one place..</p>{" "}
                    </div>
                    <div className="fs-process-item">
                      <div className="xb-item--icon">
                        {" "}
                        <img src="/assets/img/icon/process-icon02.svg" alt="" />{" "}
                      </div>{" "}
                      <h2 className="xb-item--title">02. Effortless Customer Experience.</h2>{" "}
                      <p className="xb-item--content">Fast, secure checkout experience that builds trust.</p>{" "}
                    </div>
                    <div className="fs-process-item">
                      <div className="xb-item--icon">
                        {" "}
                        <img src="/assets/img/icon/process-icon03.svg" alt="" />{" "}
                      </div>{" "}
                      <h2 className="xb-item--title">03. Automate Operations and Scale.</h2>{" "}
                      <p className="xb-item--content">Automate workflows to grow your business faster.</p>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>
                <div className="col-lg-6 mt-30">
                  <div className="fs-process-image-wrap">
                    <div
                      className="fs-process-image-inner bg_img"
                      style={{ backgroundImage: "url(/assets/img/process/bg-img.png)" }}
                    >
                      <div className="img active">
                        <img src="/assets/img/process/img01.png" alt="process image" />
                      </div>
                      <div className="img">
                        <img src="/assets/img/process/img02.png" alt="process image" />
                      </div>
                      <div className="img">
                        <img src="/assets/img/process/img03.png" alt="process image" />
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="story border-btm pos-rel pt-125 pb-160 pb-xs-130">
        <div className="container mxw-1330">
          <Home2StoryCarousel />{" "}
        </div>
        <div className="xb-dot-box">
          {" "}
          <span></span> <span></span>{" "}
        </div>{" "}
      </section>
      <section className="pricing pos-rel pt-125" id="pricing">
        <div className="container mxw-1330">
          <Home2Pricing />{" "}
        </div>
        <div className="xb-dot-box">
          {" "}
          <span></span> <span></span>{" "}
        </div>{" "}
      </section>
      <FaqSection items={ACCORDION_1} />
      <section className="transaction-feed pos-rel">
        <div className="container mxw-1330">
          <div className="fs-transaction-wrapper">
            <div className="fs-transaction-inner">
              <Marquee className="fs-transaction-marquee marquee-left" direction="left">
                <div className="fs-transaction-row">
                  <div className="fs-transaction-item ul_li_between">
                    <div className="xb-item--author ul_li">
                      <div className="xb-item--avatar bg-Pale2">
                        {" "}
                        <img src="/assets/img/avatar/transaction_avatar01.png" alt="" />{" "}
                      </div>
                      <div className="xb-item--holder">
                        {" "}
                        <h3 className="xb-item--name">Joshua White</h3>{" "}
                        <p className="xb-item--desig">Bank Transfer</p>{" "}
                      </div>{" "}
                    </div>{" "}
                    <h2 className="xb-item--price">$900.00</h2>{" "}
                  </div>
                  <div className="fs-transaction-item ul_li_between">
                    <div className="xb-item--author ul_li">
                      <div className="xb-item--avatar bg-sky">
                        {" "}
                        <img src="/assets/img/avatar/transaction_avatar02.png" alt="" />{" "}
                      </div>
                      <div className="xb-item--holder">
                        {" "}
                        <h3 className="xb-item--name">Bryan Alice</h3>{" "}
                        <p className="xb-item--desig">Bank Transfer</p>{" "}
                      </div>{" "}
                    </div>{" "}
                    <h2 className="xb-item--price">$500.00</h2>{" "}
                  </div>
                  <div className="fs-transaction-item ul_li_between">
                    <div className="xb-item--author ul_li">
                      <div className="xb-item--avatar bg-brown">
                        {" "}
                        <img src="/assets/img/avatar/transaction_avatar03.png" alt="" />{" "}
                      </div>
                      <div className="xb-item--holder">
                        {" "}
                        <h3 className="xb-item--name">Tyler Garcia</h3>{" "}
                        <p className="xb-item--desig">Bank Transfer</p>{" "}
                      </div>{" "}
                    </div>{" "}
                    <h2 className="xb-item--price">$2200.78</h2>{" "}
                  </div>
                  <div className="fs-transaction-item ul_li_between">
                    <div className="xb-item--author ul_li">
                      <div className="xb-item--avatar bg-Pale">
                        {" "}
                        <img src="/assets/img/avatar/transaction_avatar04.png" alt="" />{" "}
                      </div>
                      <div className="xb-item--holder">
                        {" "}
                        <h3 className="xb-item--name">Ryan Martin</h3>{" "}
                        <p className="xb-item--desig">Bank Transfer</p>{" "}
                      </div>{" "}
                    </div>{" "}
                    <h2 className="xb-item--price">$5803.00</h2>{" "}
                  </div>{" "}
                </div>
              </Marquee>{" "}
            </div>
            <div className="fs-transaction-inner">
              <Marquee className="fs-transaction-marquee marquee-right" direction="right">
                <div className="fs-transaction-row">
                  <div className="fs-transaction-item ul_li_between">
                    <div className="xb-item--author ul_li">
                      <div className="xb-item--avatar bg-Pale2">
                        {" "}
                        <img src="/assets/img/avatar/transaction_avatar05.png" alt="" />{" "}
                      </div>
                      <div className="xb-item--holder">
                        {" "}
                        <h3 className="xb-item--name">Joshua White</h3>{" "}
                        <p className="xb-item--desig">Bank Transfer</p>{" "}
                      </div>{" "}
                    </div>{" "}
                    <h2 className="xb-item--price">$900.00</h2>{" "}
                  </div>
                  <div className="fs-transaction-item ul_li_between">
                    <div className="xb-item--author ul_li">
                      <div className="xb-item--avatar bg-sky">
                        {" "}
                        <img src="/assets/img/avatar/transaction_avatar06.png" alt="" />{" "}
                      </div>
                      <div className="xb-item--holder">
                        {" "}
                        <h3 className="xb-item--name">Bryan Alice</h3>{" "}
                        <p className="xb-item--desig">Bank Transfer</p>{" "}
                      </div>{" "}
                    </div>{" "}
                    <h2 className="xb-item--price">$7700.52</h2>{" "}
                  </div>
                  <div className="fs-transaction-item ul_li_between">
                    <div className="xb-item--author ul_li">
                      <div className="xb-item--avatar bg-brown">
                        {" "}
                        <img src="/assets/img/avatar/transaction_avatar07.png" alt="" />{" "}
                      </div>
                      <div className="xb-item--holder">
                        {" "}
                        <h3 className="xb-item--name">Ava Rogers</h3>{" "}
                        <p className="xb-item--desig">Bank Transfer</p>{" "}
                      </div>{" "}
                    </div>{" "}
                    <h2 className="xb-item--price">$7600.78</h2>{" "}
                  </div>
                  <div className="fs-transaction-item ul_li_between">
                    <div className="xb-item--author ul_li">
                      <div className="xb-item--avatar bg-Pale">
                        {" "}
                        <img src="/assets/img/avatar/transaction_avatar01.png" alt="" />{" "}
                      </div>
                      <div className="xb-item--holder">
                        {" "}
                        <h3 className="xb-item--name">Joseph Moore</h3>{" "}
                        <p className="xb-item--desig">Bank Transfer</p>{" "}
                      </div>{" "}
                    </div>{" "}
                    <h2 className="xb-item--price">$8803.00</h2>{" "}
                  </div>{" "}
                </div>
              </Marquee>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
    </div>
  );
}
