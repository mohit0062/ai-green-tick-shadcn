// Generated from sastik-frontend/whatsapp.html — markup ported to JSX with shadcn components.
import { CtaSection } from "@/components/shared/cta-section";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/legacy/legacy-ui";
import { Marquee } from "@/components/home/marquee";
import { JourneySteps } from "@/components/site";

export function WhatsappContent() {
  return (
    <div className="solution-page">
      <section
        className="hero-area hero-area--four pos-rel"
        style={{
          paddingTop: "48px",
          paddingBottom: "35px",
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(5, 150, 105, 0.09) 0%, transparent 65%), radial-gradient(ellipse at 85% 35%, rgba(4, 120, 87, 0.08) 0%, transparent 55%), radial-gradient(ellipse at 15% 75%, rgba(16, 185, 129, 0.08) 0%, transparent 55%), #ffffff",
          overflow: "hidden",
        }}
      >
        <div className="container mxw-1330">
          <div className="hero-wrapper plr-20">
            <div className="row justify-content-center">
              <div className="col-xl-10 col-lg-12">
                <div className="xb-hero-content text-center">
                  <div className="shadcn-pill-badge">
                    {" "}
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: "#10b981",
                        display: "inline-block",
                      }}
                    ></span>{" "}
                    <i className="fa-brands fa-whatsapp" style={{ fontSize: "16px", color: "#10b981" }}></i>{" "}
                    <span>Official WhatsApp Business Solution</span>{" "}
                  </div>
                  <div className="sec-title">
                    {" "}
                    <h1
                      className="title xb-blur-title heroTitleUp"
                      data-animation-delay="0ms"
                      style={{
                        fontSize: "46px",
                        lineHeight: "1.18",
                        fontWeight: "700",
                        color: "#0f172a",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {" "}
                      Turn Customer Conversations into Sales{" "}
                    </h1>{" "}
                  </div>{" "}
                  <p
                    className="xb-item--content xb-blur-content xbFadeUpContent"
                    data-animation-delay="100ms"
                    style={{
                      fontSize: "17px",
                      fontWeight: "500",
                      color: "#475569",
                      maxWidth: "780px",
                      marginLeft: "auto",
                      marginRight: "auto",
                      lineHeight: "1.6",
                    }}
                  >
                    {" "}
                    Connect with customers, automate everyday communication, and keep your business moving forward with
                    AI GreenTick.{" "}
                  </p>
                  <div
                    className="xb-hero-btn xb-item--btn ul_li justify-content-center xbFadeUpItem"
                    data-animation-delay="200ms"
                    style={{ marginBottom: "36px !important" }}
                  >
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
                    <Button
                      variant="fintechOutline"
                      size="fintech"
                      className="shrink gap-0 thm-btn fintech-btn fintech-btn--white"
                      nativeButton={false}
                      render={<Link href="/contact" />}
                    >
                      Talk to Our Team
                    </Button>{" "}
                  </div>
                  <div aria-hidden style={{ height: "36px" }} />{" "}
                </div>{" "}
              </div>{" "}
            </div>
            <div className="row justify-content-center">
              <div className="col-12 col-xl-12 col-lg-12">
                <div
                  className="hero-merged-banner-container text-center pos-rel wow fadeInUp"
                  data-wow-delay="200ms"
                  data-wow-duration="700ms"
                >
                  <div
                    className="hero-green-ambient-glow"
                    style={{
                      position: "absolute",
                      bottom: "-20px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "88%",
                      height: "120px",
                      background:
                        "radial-gradient(ellipse at center bottom, rgba(16, 185, 129, 0.45) 0%, rgba(16, 185, 129, 0.20) 45%, rgba(16, 185, 129, 0) 75%)",
                      filter: "blur(36px)",
                      zIndex: "0",
                      pointerEvents: "none",
                      borderRadius: "50%",
                    }}
                  ></div>{" "}
                  <img
                    src="/assets/img/hero/ai-greentick-hero-banner.png"
                    alt="AI GreenTick WhatsApp Customer Conversations to Sales - Instant Replies, Order Confirmation, Delivery"
                    className="img-fluid hero-banner-floating-img pos-rel"
                    style={{
                      zIndex: "1",
                      display: "block",
                      margin: "0 auto",
                      width: "100%",
                      maxWidth: "1040px",
                      height: "auto",
                      filter:
                        "drop-shadow(0 20px 36px rgba(16, 185, 129, 0.24)) drop-shadow(0 8px 16px rgba(15, 23, 42, 0.06))",
                      transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), filter 0.4s ease",
                    }}
                  />{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="brand pt-35 pb-35" style={{ borderBottom: "1px solid #e2e8f0", background: "#ffffff" }}>
        <div className="container mxw-1330">
          <div className="fs-brand-wrapper plr-20 text-center">
            {" "}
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
                </li>{" "}
              </ul>
            </Marquee>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="solution pt-120 pb-120" id="solution" style={{ background: "#f8fafc" }}>
        <div className="container mxw-1330">
          <div className="fs-solution-wrapper plr-20">
            <div className="sec-title text-center mb-65">
              {" "}
              <Eyebrow className="shadcn-pill-badge purple mb-15">
                {" "}
                <i className="fa-solid fa-diagram-project"></i> CUSTOMER COMMUNICATION THAT WORKS FOR YOUR BUSINESS{" "}
              </Eyebrow>{" "}
              <h2
                className="title wow fadeInUp"
                data-wow-delay="0ms"
                data-wow-duration="600ms"
                style={{
                  fontSize: "38px",
                  fontWeight: "700",
                  color: "#0f172a",
                  letterSpacing: "-0.015em",
                  marginBottom: "18px",
                }}
              >
                {" "}
                Every Customer Interaction Is an Opportunity{" "}
              </h2>{" "}
              <p className="mx-auto text-muted" style={{ maxWidth: "840px", fontSize: "17px", lineHeight: "1.65" }}>
                {" "}
                A customer asks about a product. Someone places an order. Another customer needs an update. Someone else
                is ready to buy again. AI GreenTick helps you stay connected at every stage with timely messages, faster
                responses, and automated conversations.{" "}
              </p>{" "}
            </div>
            <div className="stacking-cards-wrapper mb-45">
              <div className="stacking-card-item stage-card-1" style={{ backgroundColor: "#e3f5ff" }}>
                <div className="row align-items-center g-4">
                  <div className="col-lg-6">
                    <div className="d-flex align-items-center gap-3 mb-20">
                      {" "}
                      <span
                        className="stage-pill-badge"
                        style={{
                          background: "#ffffff",
                          color: "#059669",
                          border: "1px solid rgba(5, 150, 105, 0.22)",
                          boxShadow: "0 2px 8px rgba(15, 23, 42, 0.05)",
                        }}
                      >
                        {" "}
                        <i className="fa-solid fa-comments"></i> STAGE 01{" "}
                      </span>{" "}
                      <span
                        className="text-uppercase fw-bold"
                        style={{ fontSize: "12px", color: "#334155", letterSpacing: "0.06em" }}
                      >
                        Lead Discovery &amp; Consideration
                      </span>{" "}
                    </div>{" "}
                    <h3
                      className="stage-card-title mb-15"
                      style={{
                        fontSize: "28px",
                        fontWeight: "700",
                        color: "#0f172a",
                        letterSpacing: "-0.015em",
                        lineHeight: "1.25",
                      }}
                    >
                      {" "}
                      Before the Sale{" "}
                    </h3>{" "}
                    <p
                      className="stage-card-desc mb-25"
                      style={{ fontSize: "16px", lineHeight: "1.65", color: "#334155" }}
                    >
                      {" "}
                      Answer product enquiries, share offers, and help customers make purchase decisions without making
                      them wait.{" "}
                    </p>
                    <div className="stage-feature-list d-flex flex-column gap-2 mb-30">
                      <div
                        className="d-flex align-items-center gap-2"
                        style={{ fontSize: "15px", color: "#0f172a", fontWeight: "500" }}
                      >
                        {" "}
                        <i className="fa-solid fa-circle-check" style={{ color: "#059669" }}></i>{" "}
                        <span>Instant automated answers to product questions, availability, and sizing</span>{" "}
                      </div>
                      <div
                        className="d-flex align-items-center gap-2"
                        style={{ fontSize: "15px", color: "#0f172a", fontWeight: "500" }}
                      >
                        {" "}
                        <i className="fa-solid fa-circle-check" style={{ color: "#059669" }}></i>{" "}
                        <span>Send targeted catalog links and festive promotional discount coupons</span>{" "}
                      </div>
                      <div
                        className="d-flex align-items-center gap-2"
                        style={{ fontSize: "15px", color: "#0f172a", fontWeight: "500" }}
                      >
                        {" "}
                        <i className="fa-solid fa-circle-check" style={{ color: "#059669" }}></i>{" "}
                        <span>Re-engage potential buyers who drop off before completing checkout</span>{" "}
                      </div>{" "}
                    </div>
                    <div className="d-flex align-items-center gap-3 flex-wrap">
                      {" "}
                      <Button
                        variant="fintech"
                        size="fintech"
                        style={{ padding: "10px 24px", fontSize: "14px" }}
                        className="shrink gap-0 thm-btn fintech-btn"
                        nativeButton={false}
                        render={<Link href="/contact" />}
                      >
                        Explore Pre-Sale Bot
                      </Button>{" "}
                    </div>{" "}
                  </div>
                  <div className="col-lg-6 text-center">
                    <div className="stage-mockup-wrapper d-flex align-items-center justify-content-center p-2">
                      {" "}
                      <img
                        src="/assets/img/solution/before-the-sale.png"
                        alt="Before the Sale - WhatsApp Pre-Sale Bot"
                        className="img-fluid"
                        style={{
                          maxHeight: "460px",
                          width: "100%",
                          maxWidth: "480px",
                          objectFit: "contain",
                          filter: "drop-shadow(0 16px 36px rgba(5, 150, 105, 0.12))",
                        }}
                      />{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>
              <div className="stacking-card-item stage-card-2" style={{ backgroundColor: "#d8fae9" }}>
                <div className="row align-items-center g-4">
                  <div className="col-lg-6">
                    <div className="d-flex align-items-center gap-3 mb-20">
                      {" "}
                      <span
                        className="stage-pill-badge"
                        style={{
                          background: "#ffffff",
                          color: "#059669",
                          border: "1px solid rgba(5, 150, 105, 0.22)",
                          boxShadow: "0 2px 8px rgba(15, 23, 42, 0.05)",
                        }}
                      >
                        {" "}
                        <i className="fa-solid fa-receipt"></i> STAGE 02{" "}
                      </span>{" "}
                      <span
                        className="text-uppercase fw-bold"
                        style={{ fontSize: "12px", color: "#334155", letterSpacing: "0.06em" }}
                      >
                        Checkout &amp; Purchase Experience
                      </span>{" "}
                    </div>{" "}
                    <h3
                      className="stage-card-title mb-15"
                      style={{
                        fontSize: "28px",
                        fontWeight: "700",
                        color: "#0f172a",
                        letterSpacing: "-0.015em",
                        lineHeight: "1.25",
                      }}
                    >
                      {" "}
                      During the Purchase{" "}
                    </h3>{" "}
                    <p
                      className="stage-card-desc mb-25"
                      style={{ fontSize: "16px", lineHeight: "1.65", color: "#334155" }}
                    >
                      {" "}
                      Keep customers informed with order confirmations, payment updates, and other relevant
                      notifications.{" "}
                    </p>
                    <div className="stage-feature-list d-flex flex-column gap-2 mb-30">
                      <div
                        className="d-flex align-items-center gap-2"
                        style={{ fontSize: "15px", color: "#0f172a", fontWeight: "500" }}
                      >
                        {" "}
                        <i className="fa-solid fa-circle-check" style={{ color: "#10b981" }}></i>{" "}
                        <span>Instant WhatsApp order confirmation receipts with order summary</span>{" "}
                      </div>
                      <div
                        className="d-flex align-items-center gap-2"
                        style={{ fontSize: "15px", color: "#0f172a", fontWeight: "500" }}
                      >
                        {" "}
                        <i className="fa-solid fa-circle-check" style={{ color: "#10b981" }}></i>{" "}
                        <span>Clear payment receipt &amp; real-time order tracking link updates</span>{" "}
                      </div>{" "}
                    </div>
                    <div className="d-flex align-items-center gap-3 flex-wrap">
                      {" "}
                      <Button
                        variant="fintech"
                        size="fintech"
                        style={{ padding: "10px 24px", fontSize: "14px" }}
                        className="shrink gap-0 thm-btn fintech-btn"
                        nativeButton={false}
                        render={<Link href="/contact" />}
                      >
                        Automate Notifications
                      </Button>{" "}
                    </div>{" "}
                  </div>
                  <div className="col-lg-6 text-center">
                    <div className="stage-mockup-wrapper d-flex align-items-center justify-content-center p-2">
                      {" "}
                      <img
                        src="/assets/img/solution/during-the-purchase.png"
                        alt="During the Purchase - WhatsApp Order Confirmation"
                        className="img-fluid"
                        style={{
                          maxHeight: "460px",
                          width: "100%",
                          maxWidth: "500px",
                          objectFit: "contain",
                          filter: "drop-shadow(0 16px 36px rgba(4, 120, 87, 0.14))",
                        }}
                      />{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>
              <div className="stacking-card-item stage-card-3" style={{ backgroundColor: "#fdeef2" }}>
                <div className="row align-items-center g-4">
                  <div className="col-lg-6">
                    <div className="d-flex align-items-center gap-3 mb-20">
                      {" "}
                      <span
                        className="stage-pill-badge"
                        style={{
                          background: "#ffffff",
                          color: "#059669",
                          border: "1px solid rgba(5, 150, 105, 0.22)",
                          boxShadow: "0 2px 8px rgba(15, 23, 42, 0.05)",
                        }}
                      >
                        {" "}
                        <i className="fa-solid fa-box-open"></i> STAGE 03{" "}
                      </span>{" "}
                      <span
                        className="text-uppercase fw-bold"
                        style={{ fontSize: "12px", color: "#334155", letterSpacing: "0.06em" }}
                      >
                        Post-Purchase &amp; Customer Loyalty
                      </span>{" "}
                    </div>{" "}
                    <h3
                      className="stage-card-title mb-15"
                      style={{
                        fontSize: "28px",
                        fontWeight: "700",
                        color: "#0f172a",
                        letterSpacing: "-0.015em",
                        lineHeight: "1.25",
                      }}
                    >
                      {" "}
                      After the Sale{" "}
                    </h3>{" "}
                    <p
                      className="stage-card-desc mb-25"
                      style={{ fontSize: "16px", lineHeight: "1.65", color: "#334155" }}
                    >
                      {" "}
                      Share delivery updates, collect feedback, offer support, and encourage repeat purchases.{" "}
                    </p>
                    <div className="stage-feature-list d-flex flex-column gap-2 mb-30">
                      <div
                        className="d-flex align-items-center gap-2"
                        style={{ fontSize: "15px", color: "#0f172a", fontWeight: "500" }}
                      >
                        {" "}
                        <i className="fa-solid fa-circle-check" style={{ color: "#10b981" }}></i>{" "}
                        <span>Collect 5-star customer reviews and NPS feedback directly inside chat</span>{" "}
                      </div>
                      <div
                        className="d-flex align-items-center gap-2"
                        style={{ fontSize: "15px", color: "#0f172a", fontWeight: "500" }}
                      >
                        {" "}
                        <i className="fa-solid fa-circle-check" style={{ color: "#10b981" }}></i>{" "}
                        <span>Automate repeat purchase campaigns with personalized VIP loyalty coupons</span>{" "}
                      </div>{" "}
                    </div>
                    <div className="d-flex align-items-center gap-3 flex-wrap">
                      {" "}
                      <Button
                        variant="fintech"
                        size="fintech"
                        style={{ padding: "10px 24px", fontSize: "14px" }}
                        className="shrink gap-0 thm-btn fintech-btn"
                        nativeButton={false}
                        render={<Link href="/contact" />}
                      >
                        Boost Retention
                      </Button>{" "}
                    </div>{" "}
                  </div>
                  <div className="col-lg-6 text-center">
                    <div className="stage-mockup-wrapper d-flex align-items-center justify-content-center p-2">
                      {" "}
                      <img
                        src="/assets/img/solution/after-the-sale.png"
                        alt="After the Sale - WhatsApp Customer Success & Retention"
                        className="img-fluid"
                        style={{
                          maxHeight: "460px",
                          width: "100%",
                          maxWidth: "500px",
                          objectFit: "contain",
                          filter: "drop-shadow(0 16px 36px rgba(5, 150, 105, 0.14))",
                        }}
                      />{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>
            <div
              className="result-banner p-4 rounded-4 d-flex align-items-center justify-content-between flex-wrap gap-3"
              style={{
                background: "#ffffff",
                border: "1.5px solid #e2e8f0",
                boxShadow: "0 4px 20px rgba(15, 23, 42, 0.04)",
              }}
            >
              <div className="d-flex align-items-center gap-3">
                {" "}
                <span
                  className="badge py-2 px-3 rounded-pill"
                  style={{ background: "#10b981", color: "#ffffff", fontSize: "13px", fontWeight: "700" }}
                >
                  The Result
                </span>{" "}
                <span className="fw-bold" style={{ color: "#0f172a", fontSize: "17px" }}>
                  A smoother customer experience and more opportunities to grow your sales.
                </span>{" "}
              </div>
              <div className="d-flex align-items-center gap-3">
                {" "}
                <Button
                  variant="fintech"
                  size="fintech"
                  style={{ padding: "10px 24px", fontSize: "14px" }}
                  className="shrink gap-0 thm-btn fintech-btn"
                  nativeButton={false}
                  render={<Link href="/contact" />}
                >
                  Get Started
                </Button>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      
      <section className="feature pt-125 pb-130" id="feature" style={{ background: "#fbfcfd" }}>
        <div className="container mxw-1330">
          <div className="fs-feature-wrapper plr-20">
            <div className="sec-title text-center mb-60">
              {" "}
              <Eyebrow className="shadcn-pill-badge purple mb-15">
                {" "}
                <i className="fa-solid fa-cubes"></i> EVERYTHING YOU NEED TO CONNECT AND SELL{" "}
              </Eyebrow>{" "}
              <h2
                className="title wow fadeInUp"
                data-wow-delay="0ms"
                data-wow-duration="600ms"
                style={{
                  fontSize: "42px",
                  fontWeight: "700",
                  color: "#0f172a",
                  letterSpacing: "-0.015em",
                  marginBottom: "14px",
                }}
              >
                {" "}
                Less Manual Work. More Meaningful Conversations.{" "}
              </h2>{" "}
              <p style={{ maxWidth: "680px", margin: "0 auto", color: "#475569", fontSize: "16px", lineHeight: "1.6" }}>
                {" "}
                Supercharge customer communication with enterprise WhatsApp automation and seamless eCommerce integrations.{" "}
              </p>{" "}
            </div>
            <section className="gt-reference-grid" aria-label="AI GreenTick features">
              <article className="wide top">
                <div className="copy">
                  <div className="label">
                    <i></i>Meta Cloud API
                  </div>
                  <h2>Official WhatsApp Business API</h2>
                  <p>Connect your business number and manage messaging templates and delivery from the WABA Manager.</p>
                </div>
                <div className="stage">
                  {" "}
                  <img
                    className="dashboard-shot api-shot"
                    src="/assets/img/feature/reference-api.jpg"
                    alt="WABA Manager showing two sample WhatsApp Business accounts"
                    loading="lazy"
                  />{" "}
                </div>{" "}
              </article>
              <article className="top">
                <div className="copy">
                  <div className="label">
                    <i></i>Real-time alerts
                  </div>
                  <h2>Order notifications</h2>
                  <p>Automatically send confirmations, shipping updates, and tracking details on WhatsApp.</p>
                </div>
                <div className="stage">
                  {" "}
                  <img
                    className="dashboard-shot alerts-shot"
                    src="/assets/img/feature/reference-alerts.jpg"
                    alt="Dashboard inbox showing an order record and WhatsApp confirmation message"
                    loading="lazy"
                  />{" "}
                </div>{" "}
              </article>
              <article>
                <div className="copy">
                  <div className="label">
                    <i></i>Multi-agent support
                  </div>
                  <h2>Shared team inbox</h2>
                  <p>Assign conversations and see who’s handling each customer request.</p>
                </div>
                <div className="stage blue">
                  {" "}
                  <img
                    className="dashboard-shot inbox-shot"
                    src="/assets/img/feature/reference-inbox.jpg"
                    alt="Team Inbox showing ticket queues, assignments, and status labels"
                    loading="lazy"
                  />{" "}
                </div>{" "}
              </article>
              <article>
                <div className="copy">
                  <div className="label">
                    <i></i>Targeted messaging
                  </div>
                  <h2>Campaigns &amp; broadcasts</h2>
                  <p>Schedule WhatsApp broadcasts and track delivery and replies after each send.</p>
                </div>
                <div className="stage violet">
                  {" "}
                  <img
                    className="dashboard-shot campaign-shot"
                    src="/assets/img/feature/reference-campaign.jpg"
                    alt="Campaigns Overview showing sent, delivered, read, and replied metrics"
                    loading="lazy"
                  />{" "}
                </div>{" "}
              </article>
              <article>
                <div className="copy">
                  <div className="label">
                    <i></i>Customer automation
                  </div>
                  <h2>Chatbot flow builder</h2>
                  <p>Build reply flows that guide customers to order updates or route them to your team.</p>
                </div>
                <div className="stage sand">
                  {" "}
                  <img
                    className="dashboard-shot bot-shot"
                    src="/assets/img/feature/reference-bot.jpg"
                    alt="Chatbot builder showing customer message, new lead, and webhook triggers"
                    loading="lazy"
                  />{" "}
                </div>{" "}
              </article>
              <article className="commerce">
                <div className="copy">
                  <div className="label">
                    <i></i>WhatsApp commerce
                  </div>
                  <h2>From catalogue to checkout</h2>
                  <p>Share products in WhatsApp and manage the orders that come in.</p>
                  <ul>
                    <li>Sync your WhatsApp product catalogue</li>
                    <li>Share products and checkout links in chat</li>
                    <li>View order and fulfilment status in one place</li>
                  </ul>{" "}
                </div>
                <div className="stage">
                  {" "}
                  <img
                    className="dashboard-shot shop-shot"
                    src="/assets/img/feature/reference-shop.jpg"
                    alt="Catalogue Order Management showing revenue, fulfilment, and order status totals"
                    loading="lazy"
                  />{" "}
                </div>{" "}
              </article>{" "}
            </section>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section
        className="audience pt-125 pb-120"
        id="audience"
        style={{ background: "#f8fafc", borderTop: "1px solid #e2e8f0" }}
      >
        <div className="container mxw-1330">
          <div className="fs-audience-wrapper plr-20">
            <div className="sec-title text-center mb-65">
              {" "}
              <Eyebrow className="shadcn-pill-badge purple mb-15">
                {" "}
                <i className="fa-solid fa-layer-group"></i> TAILORED FOR EVERY BUSINESS{" "}
              </Eyebrow>{" "}
              <h2
                className="title wow fadeInUp"
                data-wow-delay="0ms"
                data-wow-duration="600ms"
                style={{
                  fontSize: "38px",
                  fontWeight: "700",
                  color: "#0f172a",
                  letterSpacing: "-0.015em",
                  marginBottom: "18px",
                }}
              >
                {" "}
                One Platform. Different Ways to Grow.{" "}
              </h2>{" "}
              <p className="mx-auto text-muted" style={{ maxWidth: "820px", fontSize: "17px", lineHeight: "1.65" }}>
                {" "}
                Whether you run a neighbourhood store or a growing online brand, AI GreenTick helps you build stronger
                customer relationships through WhatsApp.{" "}
              </p>{" "}
            </div>
            <div className="row g-4">
              <div className="col-lg-3 col-md-6">
                <div className="persona-card wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms">
                  <div>
                    <div className="online-store-visual mb-20">
                      {" "}
                      <img
                        src="/assets/img/audience/online-stores.png"
                        alt="Online shopper receiving WhatsApp product replies and order updates"
                        width="1448"
                        height="1086"
                        loading="lazy"
                      />{" "}
                    </div>{" "}
                    <span className="badge bg-light text-muted fw-semibold mb-10" style={{ fontSize: "11px" }}>
                      E-COMMERCE
                    </span>{" "}
                    <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", marginBottom: "10px" }}>
                      For Online Stores
                    </h3>{" "}
                    <p style={{ color: "#475569", fontSize: "14px", lineHeight: "1.6" }}>
                      {" "}
                      Automate order updates, answer product questions, share promotions, and keep customers informed
                      throughout their shopping journey.{" "}
                    </p>{" "}
                  </div>
                  <div className="pt-3 border-top mt-2 text-muted" style={{ fontSize: "12px" }}>
                    {" "}
                    <i className="fa-solid fa-check text-success me-1"></i> Automated Shopify &amp; Woo tracking{" "}
                  </div>{" "}
                </div>{" "}
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="persona-card wow fadeInUp" data-wow-delay="150ms" data-wow-duration="600ms">
                  <div>
                    <div className="audience-card-visual mb-20">
                      {" "}
                      <img
                        src="/assets/img/audience/d2c-brands.png"
                        alt="Customer browsing a D2C brand catalogue and receiving shipping updates on WhatsApp"
                        width="1366"
                        height="1152"
                        loading="lazy"
                      />{" "}
                    </div>{" "}
                    <span className="badge bg-light text-muted fw-semibold mb-10" style={{ fontSize: "11px" }}>
                      D2C BRANDS
                    </span>{" "}
                    <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", marginBottom: "10px" }}>
                      For D2C Brands
                    </h3>{" "}
                    <p style={{ color: "#475569", fontSize: "14px", lineHeight: "1.6" }}>
                      {" "}
                      Engage your audience, announce new launches, reconnect with potential buyers, and encourage
                      customers to shop with you again.{" "}
                    </p>{" "}
                  </div>
                  <div className="pt-3 border-top mt-2 text-muted" style={{ fontSize: "12px" }}>
                    {" "}
                    <i className="fa-solid fa-check text-success me-1"></i> Broadcast launches &amp; VIP drops{" "}
                  </div>{" "}
                </div>{" "}
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="persona-card wow fadeInUp" data-wow-delay="300ms" data-wow-duration="600ms">
                  <div>
                    <div className="audience-card-visual mb-20">
                      {" "}
                      <img
                        src="/assets/img/audience/offline-retailers.png"
                        alt="Retailer confirming journal availability and store pickup through WhatsApp"
                        width="1366"
                        height="1152"
                        loading="lazy"
                      />{" "}
                    </div>{" "}
                    <span className="badge bg-light text-muted fw-semibold mb-10" style={{ fontSize: "11px" }}>
                      RETAIL
                    </span>{" "}
                    <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", marginBottom: "10px" }}>
                      For Offline Retailers
                    </h3>{" "}
                    <p style={{ color: "#475569", fontSize: "14px", lineHeight: "1.6" }}>
                      {" "}
                      Stay connected with your existing customers beyond the store. Share new arrivals, announce
                      seasonal offers, and invite customers back with timely updates.{" "}
                    </p>{" "}
                  </div>
                  <div className="pt-3 border-top mt-2 text-muted" style={{ fontSize: "12px" }}>
                    {" "}
                    <i className="fa-solid fa-check text-success me-1"></i> Local store reconnect campaigns{" "}
                  </div>{" "}
                </div>{" "}
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="persona-card wow fadeInUp" data-wow-delay="450ms" data-wow-duration="600ms">
                  <div>
                    <div className="audience-card-visual growing-business-visual mb-20">
                      {" "}
                      <img
                        src="/assets/img/audience/growing-businesses.png"
                        alt="Growing business managing a shared WhatsApp inbox and automated team assignments"
                        width="1366"
                        height="1152"
                        loading="lazy"
                      />{" "}
                    </div>{" "}
                    <span className="badge bg-light text-muted fw-semibold mb-10" style={{ fontSize: "11px" }}>
                      SCALE
                    </span>{" "}
                    <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", marginBottom: "10px" }}>
                      For Growing Businesses
                    </h3>{" "}
                    <p style={{ color: "#475569", fontSize: "14px", lineHeight: "1.6" }}>
                      {" "}
                      Manage customer conversations, streamline repetitive tasks, and build a communication process that
                      grows with your business.{" "}
                    </p>{" "}
                  </div>
                  <div className="pt-3 border-top mt-2 text-muted" style={{ fontSize: "12px" }}>
                    {" "}
                    <i className="fa-solid fa-check text-success me-1"></i> Team shared inbox with workflows{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="process pt-125 pb-120" id="journey" style={{ background: "#ffffff" }}>
        <div className="container mxw-1330">
          <div className="fs-process-wrapper plr-20">
            <div className="sec-title text-center mb-65">
              {" "}
              <Eyebrow className="shadcn-pill-badge purple mb-15">
                {" "}
                <i className="fa-regular fa-clock"></i> TIMELY CUSTOMER ENGAGEMENT{" "}
              </Eyebrow>{" "}
              <h2
                className="title wow fadeInUp"
                data-wow-delay="0ms"
                data-wow-duration="600ms"
                style={{
                  fontSize: "38px",
                  marginBottom: "18px",
                  fontWeight: "700",
                  color: "#0f172a",
                  letterSpacing: "-0.015em",
                }}
              >
                {" "}
                The Right Message. The Right Moment.{" "}
              </h2>{" "}
              <p className="mx-auto text-muted" style={{ maxWidth: "820px", fontSize: "17px", lineHeight: "1.65" }}>
                {" "}
                Customers may have questions before buying, need reassurance after placing an order, or simply forget
                about a product they liked. Stay connected with communication that helps move the customer journey
                forward.{" "}
              </p>{" "}
            </div>
            <JourneySteps />{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="integrations store-integrations" id="integrations" aria-labelledby="integrations-title">
        <div className="container mxw-1330">
          <div className="fs-integration-wrapper plr-20">
            <div className="store-integrations-layout">
              <div className="store-integrations-copy">
                {" "}
                <span className="store-integrations-eyebrow">CONNECT WITH YOUR EXISTING STORE</span>{" "}
                <h2 id="integrations-title">Your Store. Your Conversations. Connected.</h2>{" "}
                <p>
                  Connect Shopify, WooCommerce, or your custom website to keep orders and customer conversations in
                  sync.
                </p>{" "}
                <p className="store-integrations-summary">Use your existing tools. Simplify customer communication.</p>{" "}
                <Button
                  variant="fintech"
                  size="fintech"
                  className="shrink gap-0 thm-btn fintech-btn"
                  nativeButton={false}
                  render={<Link href="/contact" />}
                >
                  Explore Integrations <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </Button>{" "}
              </div>
              <div className="store-integrations-panel">
                <div className="store-integration-card">
                  {" "}
                  <span className="store-integration-icon shopify-icon" aria-hidden="true">
                    <i className="fa-brands fa-shopify"></i>
                  </span>{" "}
                  <h3>Shopify</h3> <p>Real-time order sync</p>{" "}
                </div>
                <div className="store-integration-card">
                  {" "}
                  <span className="store-integration-icon" aria-hidden="true">
                    <span className="woo-wordmark">Woo</span>
                  </span>{" "}
                  <h3>WooCommerce</h3> <p>Plug &amp; play notifications</p>{" "}
                </div>
                <div className="store-integration-card">
                  {" "}
                  <span className="store-integration-icon" aria-hidden="true">
                    <i className="fa-solid fa-code"></i>
                  </span>{" "}
                  <h3>Custom Websites</h3> <p>REST APIs &amp; webhooks</p>{" "}
                </div>
                <div className="store-integration-card">
                  {" "}
                  <span className="store-integration-icon" aria-hidden="true">
                    <i className="fa-brands fa-whatsapp"></i>
                  </span>{" "}
                  <h3>Meta Cloud API</h3>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section
        className="support pt-125 pb-120"
        id="support"
        style={{ background: "#ffffff", borderTop: "1px solid #e2e8f0" }}
      >
        <div className="container mxw-1330">
          <div className="fs-support-wrapper plr-20">
            <div className="sec-title text-center mb-65">
              {" "}
              <Eyebrow className="shadcn-pill-badge purple mb-15">
                {" "}
                <i className="fa-solid fa-headset"></i> DEDICATED SUPPORT &amp; ONBOARDING{" "}
              </Eyebrow>{" "}
              <h2
                className="title wow fadeInUp"
                data-wow-delay="0ms"
                data-wow-duration="600ms"
                style={{
                  fontSize: "38px",
                  marginBottom: "18px",
                  fontWeight: "700",
                  color: "#0f172a",
                  letterSpacing: "-0.015em",
                }}
              >
                {" "}
                From Setup to First Campaign, We&apos;re Here to Help.{" "}
              </h2>{" "}
              <p className="mx-auto text-muted" style={{ maxWidth: "820px", fontSize: "17px", lineHeight: "1.65" }}>
                {" "}
                Getting started with a new platform shouldn&apos;t feel like another full-time job. With AI GreenTick,
                you get a team that helps you understand the platform, get set up, and make the most of its
                capabilities.{" "}
              </p>{" "}
            </div>
            <div className="row g-4 mb-45">
              <div className="col-lg-3 col-md-6">
                <div className="support-pillar-card wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms">
                  <div>
                    <div
                      className="stage-icon-wrap mb-20"
                      style={{ background: "rgba(5, 150, 105, 0.09)", color: "#059669" }}
                    >
                      {" "}
                      <i className="fa-solid fa-compass"></i>{" "}
                    </div>{" "}
                    <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", marginBottom: "12px" }}>
                      Guided Setup
                    </h3>{" "}
                    <p style={{ color: "#475569", fontSize: "15px", lineHeight: "1.6", marginBottom: "0" }}>
                      {" "}
                      Get assistance setting up the platform and configuring the features relevant to your
                      business.{" "}
                    </p>{" "}
                  </div>{" "}
                </div>{" "}
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="support-pillar-card wow fadeInUp" data-wow-delay="150ms" data-wow-duration="600ms">
                  <div>
                    <div
                      className="stage-icon-wrap mb-20"
                      style={{ background: "rgba(16, 185, 129, 0.1)", color: "#10b981" }}
                    >
                      {" "}
                      <i className="fa-solid fa-headset"></i>{" "}
                    </div>{" "}
                    <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", marginBottom: "12px" }}>
                      Help When You Need It
                    </h3>{" "}
                    <p style={{ color: "#475569", fontSize: "15px", lineHeight: "1.6", marginBottom: "0" }}>
                      {" "}
                      Get guidance from a team that can explain the platform and help you navigate its
                      capabilities.{" "}
                    </p>{" "}
                  </div>{" "}
                </div>{" "}
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="support-pillar-card wow fadeInUp" data-wow-delay="300ms" data-wow-duration="600ms">
                  <div>
                    <div
                      className="stage-icon-wrap mb-20"
                      style={{ background: "rgba(14, 165, 233, 0.1)", color: "#0ea5e9" }}
                    >
                      {" "}
                      <i className="fa-solid fa-wand-magic-sparkles"></i>{" "}
                    </div>{" "}
                    <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", marginBottom: "12px" }}>
                      Simple for Non-Technical Users
                    </h3>{" "}
                    <p style={{ color: "#475569", fontSize: "15px", lineHeight: "1.6", marginBottom: "0" }}>
                      {" "}
                      Use an intuitive interface to manage campaigns, customer conversations, and automations without
                      needing to be a technical expert.{" "}
                    </p>{" "}
                  </div>{" "}
                </div>{" "}
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="support-pillar-card wow fadeInUp" data-wow-delay="450ms" data-wow-duration="600ms">
                  <div>
                    <div
                      className="stage-icon-wrap mb-20"
                      style={{ background: "rgba(245, 158, 11, 0.1)", color: "#f59e0b" }}
                    >
                      {" "}
                      <i className="fa-solid fa-seedling"></i>{" "}
                    </div>{" "}
                    <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", marginBottom: "12px" }}>
                      Room to Grow
                    </h3>{" "}
                    <p style={{ color: "#475569", fontSize: "15px", lineHeight: "1.6", marginBottom: "0" }}>
                      {" "}
                      Start with the capabilities your business needs today and explore more as your customer
                      communication evolves.{" "}
                    </p>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>
            <div className="text-center">
              {" "}
              <span
                className="d-inline-flex align-items-center gap-2 px-4 py-3 rounded-pill fw-semibold"
                style={{
                  background: "#f8fafc",
                  border: "1.5px solid #e2e8f0",
                  color: "#0f172a",
                  fontSize: "16px",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.03)",
                }}
              >
                {" "}
                <i className="fa-solid fa-heart" style={{ color: "#ef4444" }}></i> You focus on your business.
                We&apos;ll help you get comfortable with the platform.{" "}
              </span>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <CtaSection
        eyebrow="YOUR NEXT CUSTOMER COULD BE ONE CONVERSATION AWAY"
        title="Ready to Connect Better and Sell More?"
        paragraphs={["Bring customer communication, automation, and engagement together with AI GreenTick. Whether you're managing a local store, running an online business, or scaling a D2C brand, make it easier to reach your customers when it matters."]}
        primary={{ label: "Get Started with AI GreenTick", href: "https://ai-greentick-dashboard-one.vercel.app/signup" }}
        secondary={{ label: "Talk to Our Team", href: "/contact" }}
      />{" "}
    </div>
  );
}
