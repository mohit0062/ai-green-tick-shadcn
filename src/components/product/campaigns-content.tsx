// Generated from sastik-frontend/product/campaigns/index.html — markup ported to JSX with shadcn components.
import { CtaSection } from "@/components/shared/cta-section";
import Link from "next/link";
import { BroadcastFan } from "@/components/product/motion/broadcast-fan";
import { ScrollReveal } from "@/components/product/motion/scroll-reveal";
import { PhotoVisual, PRODUCT_IMG } from "@/components/product/photo-visual";
import { Button } from "@/components/ui/button";
import { Eyebrow, LegacyCard } from "@/components/legacy/legacy-ui";
import { CampaignPreviewTabs } from "./campaign-preview-tabs";
import { LegacyFaq, type FaqItem } from "@/components/legacy/legacy-faq";
import { FeatureShowcase, ProductHero } from "@/components/site";

const FAQS: FaqItem[] = [
  {
    q: "What is WhatsApp marketing software?",
    a: (
      <>
        <p>
          WhatsApp marketing software is a platform that helps businesses manage marketing communication through
          WhatsApp. Depending on its capabilities, it can support campaign creation, broadcast messaging, audience
          management, message templates and campaign reporting.{" "}
        </p>
      </>
    ),
  },
  {
    q: "What is WhatsApp broadcast messaging?",
    a: (
      <>
        <p>
          WhatsApp broadcast messaging allows businesses to distribute business messages to multiple recipients through
          WhatsApp. Businesses using the official WhatsApp Business Platform can manage business-initiated messaging
          through connected software and approved templates.
        </p>
      </>
    ),
  },
  {
    q: "How are WhatsApp marketing and broadcasting related?",
    a: (
      <>
        <p>
          WhatsApp marketing is the broader strategy of using WhatsApp to promote products, communicate offers, engage
          customers and support business growth. Broadcasting is one method of distributing a message to multiple
          intended recipients.
        </p>
      </>
    ),
  },
  {
    q: "How do I send WhatsApp marketing messages?",
    a: (
      <>
        <p>
          Businesses can use the official WhatsApp Business Platform through a connected marketing solution such as AI
          GreenTick. Business-initiated messaging must follow applicable opt-in requirements, message template rules and
          WhatsApp policies.
        </p>
      </>
    ),
  },
  {
    q: "Can I send offers and promotions on WhatsApp?",
    a: (
      <>
        <p>
          Yes. Businesses can send approved WhatsApp marketing messages about promotions, offers, launches and other
          marketing activities to customers who have opted in to receive them.
        </p>
      </>
    ),
  },
  {
    q: "Is WhatsApp marketing suitable for small businesses?",
    a: (
      <>
        <p>
          Yes. WhatsApp marketing can be useful for small businesses, retailers, online stores, restaurants, education
          businesses and service providers that want to communicate with their customer audience.
        </p>
      </>
    ),
  },
  {
    q: "Which WhatsApp platform supports business messaging at scale?",
    a: (
      <>
        <p>
          For business messaging at scale, the official WhatsApp Business Platform provides the infrastructure for
          connecting business communication with software. AI GreenTick provides a platform through which businesses can
          manage their WhatsApp campaigns.
        </p>
      </>
    ),
  },
  {
    q: "Can WhatsApp campaigns help increase sales?",
    a: (
      <>
        <p>
          WhatsApp campaigns can help businesses promote products, communicate offers, generate enquiries and reconnect
          with previous customers. Sales outcomes depend on factors such as audience quality, message relevance, offer,
          pricing and the customer experience.
        </p>
      </>
    ),
  },
  {
    q: "Do customers need to opt in to receive marketing messages?",
    a: (
      <>
        <p>
          Yes. Businesses must obtain appropriate opt-in before sending business-initiated marketing messages and follow
          WhatsApp&apos;s applicable messaging policies.
        </p>
      </>
    ),
  },
  {
    q: "How much does WhatsApp marketing cost?",
    a: (
      <>
        <p>
          The overall cost can include your platform subscription and applicable WhatsApp messaging charges. Visit the{" "}
          <Link href="/pricing">AI GreenTick pricing page</Link> for current plan information.{" "}
        </p>
      </>
    ),
  },
];

export function CampaignsContent() {
  return (
    <div id="api-product" className="campaigns-page">
      <ScrollReveal root="#api-product" />
      <ProductHero
        photo="/assets/img/products/hero-campaigns.webp"
        photoAlt="Boutique owner handing a festive shopping bag to a customer"
        image="/assets/img/dashboard/greentick-01-hero.webp"
        imageAlt="AI GreenTick Campaigns Overview with sent, delivered, read and replied stats"
        bubble="Festive sale is live! Flat 30% off on your favourites."
        highlight="campaigns & broadcasts"
        eyebrow="WhatsApp Marketing & Broadcast Software"
        title="WhatsApp marketing for campaigns & broadcasts"
        description="Your next customer could be someone who has already bought from you. Your next sale could come from someone who is waiting to hear about your latest offer."
        intro={[
          "Stop treating your customer database as a static contact list. Turn it into an active marketing channel.",
          "AI GreenTick helps businesses create and manage WhatsApp marketing campaigns to promote products, announce offers and stay connected with their customer audience. Whether you're planning a product launch, a festive promotion or your next big sale, put your business communication to work.",
        ]}
      />
      <section id="audience" className="api-section api-soft">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <div className="api-opportunity-layout">
              <div className="api-intro">
                {" "}
                <Eyebrow className="api-eyebrow">MAKE MORE OF THE AUDIENCE YOU ALREADY HAVE</Eyebrow>{" "}
                <h2>Every customer interaction represents a marketing opportunity.</h2>
                <div className="cmp-moment-grid">
                  <div className="cmp-moment-item">
                    {" "}
                    <span className="cmp-moment-icon">
                      <i className="fa-solid fa-store" aria-hidden="true"></i>
                    </span>{" "}
                    <span>Someone visited your store.</span>{" "}
                  </div>
                  <div className="cmp-moment-item">
                    {" "}
                    <span className="cmp-moment-icon">
                      <i className="fa-solid fa-comments" aria-hidden="true"></i>
                    </span>{" "}
                    <span>Someone enquired about your services.</span>{" "}
                  </div>
                  <div className="cmp-moment-item">
                    {" "}
                    <span className="cmp-moment-icon">
                      <i className="fa-solid fa-bag-shopping" aria-hidden="true"></i>
                    </span>{" "}
                    <span>Someone purchased from your website.</span>{" "}
                  </div>
                  <div className="cmp-moment-item">
                    {" "}
                    <span className="cmp-moment-icon">
                      <i className="fa-solid fa-heart" aria-hidden="true"></i>
                    </span>{" "}
                    <span>Someone showed interest but hasn&apos;t returned.</span>{" "}
                  </div>{" "}
                </div>{" "}
              </div>
              <div className="cmp-opp-card">
                <div className="cmp-opp-head">
                  {" "}
                  <strong>Turn Existing Audiences Into Repeat Growth</strong> <span>WhatsApp Direct</span>{" "}
                </div>
                <div className="cmp-opp-body">
                  {" "}
                  <p>
                    Yet businesses often spend most of their marketing budgets acquiring new customers while overlooking
                    the audience they&apos;ve already built.
                  </p>{" "}
                  <p>
                    The problem isn&apos;t always finding more people. Sometimes it&apos;s communicating better with the
                    people who already know your brand.
                  </p>{" "}
                  <p>
                    WhatsApp marketing gives businesses a direct channel to reconnect with opted-in customers, introduce
                    new products, communicate relevant offers and create opportunities for repeat business.
                  </p>
                  <div className="cmp-opp-highlight">
                    {" "}
                    <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>{" "}
                    <p>
                      Don&apos;t let your customer relationships end after the first interaction. Keep your brand part
                      of their next buying decision.
                    </p>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section id="objectives" className="api-section ">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <header className="api-intro mx-auto! flex w-full max-w-[820px]! flex-col items-center text-center!">
              <Eyebrow className="api-eyebrow">ONE PLATFORM. MULTIPLE MARKETING OBJECTIVES.</Eyebrow>{" "}
              <h2>Your marketing calendar is full of opportunities. Make WhatsApp part of the plan.</h2>{" "}
            </header>
            <div className="api-card-grid">
              <LegacyCard className="api-card">
                <PhotoVisual className="mb-4" src={PRODUCT_IMG("cmp-festive")} alt="Gift-shop owner setting up a Diwali display with diyas and marigolds" chip="Diwali offer sent" chipIcon="fa-solid fa-gift" />
                {" "}
                <h3>Turn special occasions into sales opportunities.</h3>{" "}
                <p>
                  From Diwali and Christmas to Black Friday, Valentine&apos;s Day and seasonal sales, announce your
                  promotions and share special offers with customers who want to hear from your business.
                </p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <PhotoVisual className="mb-4" src={PRODUCT_IMG("cmp-launch")} alt="Jewellery designer photographing her new collection for launch" chip="New collection announced" chipIcon="fa-solid fa-gem" />
                {" "}
                <h3>Give your latest products the attention they deserve.</h3>{" "}
                <p>
                  Introducing a new collection, launching a service or adding something exciting to your catalogue? Put
                  your announcement directly in front of your opted-in audience.
                </p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <PhotoVisual className="mb-4" src={PRODUCT_IMG("cmp-offer")} alt="Two friends leaving a clothing store with shopping bags" chip="Weekend offer redeemed" chipIcon="fa-solid fa-tag" />
                {" "}
                <h3>Give customers a reason to choose your brand again.</h3>{" "}
                <p>
                  Share special promotions, limited-period offers and exclusive deals to encourage customers to explore
                  your products and services.
                </p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <PhotoVisual className="mb-4" ratio="aspect-[16/9]" src={PRODUCT_IMG("cmp-reconnect")} alt="Bakery owner greeting a regular customer at the counter" chip="Welcome back message sent" chipIcon="fa-solid fa-heart" />
                {" "}
                <h3>Reconnect with customers who already know your business.</h3>{" "}
                <p>
                  Bring your brand back into the conversation with relevant updates, new launches and offers that give
                  previous customers a reason to return.
                </p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <PhotoVisual className="mb-4" ratio="aspect-[16/9]" src={PRODUCT_IMG("cmp-announce")} alt="Yoga studio owner setting up for a weekend workshop" chip="Workshop update sent" chipIcon="fa-solid fa-bullhorn" />
                {" "}
                <h3>Keep your audience informed about what matters.</h3>{" "}
                <p>
                  Share important business updates, event announcements, new services and other relevant information
                  through WhatsApp.
                </p>
              </LegacyCard>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <FeatureShowcase
        layout="bento"
        id="workspace"
        eyebrow="Your WhatsApp campaign workspace"
        eyebrowIcon="fa-solid fa-bullhorn"
        title="Manage WhatsApp campaigns in one workspace"
        description="Move beyond sending individual messages. Use AI GreenTick's Campaigns & Broadcasts module to organise your business messaging and manage your WhatsApp marketing activities."
        items={[
          {
            icon: "fa-solid fa-wand-magic-sparkles",
            title: "Create campaigns",
            text: "Prepare WhatsApp marketing campaigns for your promotions, product launches, business announcements and customer communication.",
            image: "/assets/img/dashboard/campaign-create.webp",
            alt: "Create New Campaign screen with a live WhatsApp preview in AI GreenTick",
            width: 1412,
            height: 796,
          },
          {
            icon: "fa-solid fa-bullhorn",
            title: "Broadcast messages",
            text: "Reach multiple intended recipients through WhatsApp Business Platform messaging rather than handling every communication individually.",
            image: "/assets/img/dashboard/campaign-overview.webp",
            alt: "Campaigns Overview with sent, delivered, read and replied stats in AI GreenTick",
            width: 1412,
            height: 796,
          },
          {
            icon: "fa-solid fa-file-circle-check",
            title: "Use approved templates",
            text: "Use approved WhatsApp message templates for business-initiated messaging and keep your communication aligned with WhatsApp's requirements.",
            image: "/assets/img/dashboard/campaign-templates.webp",
            alt: "Your Templates list with approved WhatsApp message templates in AI GreenTick",
            width: 1412,
            height: 796,
          },
          {
            icon: "fa-solid fa-comments",
            title: "Start conversations",
            text: "Use your WhatsApp campaigns as a starting point for customer enquiries, product discovery and ongoing conversations.",
            image: "/assets/img/dashboard/campaign-conversation.webp",
            alt: "Inbox conversation thread in AI GreenTick",
            width: 1634,
            height: 794,
          },
        ]}
      />
      <section id="relevance" className="api-section ">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <div className="api-split">
              <header className="api-intro">
                <Eyebrow className="api-eyebrow">RELEVANCE OVER REPETITION</Eyebrow>{" "}
                <h2>Imagine sending the same generic promotion to every customer in your database.</h2>{" "}
                <p>
                  A new customer sees an offer meant for a repeat buyer. Someone interested in one product receives a
                  promotion for something entirely different. Your message reaches people, but does it reach the right
                  people with the right reason to engage?
                </p>{" "}
                <p>
                  Effective WhatsApp marketing starts with understanding your audience and the purpose of your
                  communication.
                </p>{" "}
              </header>
              <div className="cmp-examples-card">
                <div className="cmp-examples-head">
                  {" "}
                  <h3>Campaign examples</h3> <span>Targeted Messaging</span>{" "}
                </div>
                <ul className="cmp-example-list">
                  <li className="cmp-example-item">
                    {" "}
                    <span className="cmp-example-icon">
                      <i className="fa-solid fa-shirt" aria-hidden="true"></i>
                    </span>
                    <div className="cmp-example-body">
                      {" "}
                      <strong>Fashion &amp; Retail</strong>{" "}
                      <p>
                        A fashion retailer announcing a new collection to customers interested in its latest styles.
                      </p>{" "}
                    </div>{" "}
                  </li>
                  <li className="cmp-example-item">
                    {" "}
                    <span className="cmp-example-icon">
                      <i className="fa-solid fa-cart-shopping" aria-hidden="true"></i>
                    </span>
                    <div className="cmp-example-body">
                      {" "}
                      <strong>E-commerce</strong>{" "}
                      <p>An online store sharing a festive promotion with its opted-in customer audience.</p>{" "}
                    </div>{" "}
                  </li>
                  <li className="cmp-example-item">
                    {" "}
                    <span className="cmp-example-icon">
                      <i className="fa-solid fa-graduation-cap" aria-hidden="true"></i>
                    </span>
                    <div className="cmp-example-body">
                      {" "}
                      <strong>Education</strong>{" "}
                      <p>An education business announcing admissions for an upcoming programme.</p>{" "}
                    </div>{" "}
                  </li>
                  <li className="cmp-example-item">
                    {" "}
                    <span className="cmp-example-icon">
                      <i className="fa-solid fa-utensils" aria-hidden="true"></i>
                    </span>
                    <div className="cmp-example-body">
                      {" "}
                      <strong>Restaurants</strong>{" "}
                      <p>A restaurant introducing a seasonal menu to its regular customers.</p>{" "}
                    </div>{" "}
                  </li>{" "}
                </ul>{" "}
              </div>{" "}
            </div>
            <div className="cmp-relevance-callout">
              {" "}
              <span className="cmp-callout-icon">
                <i className="fa-solid fa-bullseye" aria-hidden="true"></i>
              </span>
              <div>
                {" "}
                <p>
                  The message is different. The business objective is different. The customer context is different.
                </p>{" "}
                <p>Build campaigns around what your customers may actually want to hear.</p>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section id="journey" className="api-section api-soft">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <header className="api-intro">
              <Eyebrow className="api-eyebrow">MARKETING THAT STARTS CONVERSATIONS</Eyebrow>{" "}
              <h2>From campaign to customer conversation</h2>{" "}
              <p>
                Sending a campaign is one step. What happens after a customer receives it is where new business
                opportunities can emerge.
              </p>{" "}
            </header>
            <BroadcastFan className="mb-10 text-left" />
            <ol className="api-steps campaigns-steps">
              <li>
                <span aria-hidden="true">01</span> <h3>Attract Attention</h3>{" "}
                <p>
                  Introduce your brand, showcase your products and put relevant offers in front of your audience.
                </p>{" "}
              </li>
              <li>
                <span aria-hidden="true">02</span> <h3>Create Interest</h3>{" "}
                <p>
                  Give customers a reason to explore your website, discover a product or learn more about your services.
                </p>{" "}
              </li>
              <li>
                <span aria-hidden="true">03</span> <h3>Generate Enquiries</h3>{" "}
                <p>Make it easier for interested customers to ask questions and connect with your business.</p>{" "}
              </li>
              <li>
                <span aria-hidden="true">04</span> <h3>Move Towards Purchase</h3>{" "}
                <p>
                  Continue the conversation, address customer questions and help them make informed buying decisions.
                </p>{" "}
              </li>
              <li>
                <span aria-hidden="true">05</span> <h3>Build Repeat Business</h3>{" "}
                <p>Stay connected after the purchase and create new opportunities for customers to return.</p>{" "}
              </li>{" "}
            </ol>
            <div className="cmp-tools-wrap">
              <div className="cmp-tools-head">
                {" "}
                <h3>Tools for the conversations that follow</h3> <span>Connected Ecosystem</span>{" "}
              </div>
              <div className="cmp-tools-grid">
                {" "}
                <Link className="cmp-tool-card" href="/product/inbox">
                  <div className="cmp-tool-top">
                    {" "}
                    <span className="api-icon">
                      <i className="fa-solid fa-inbox" aria-hidden="true"></i>
                    </span>{" "}
                    <i className="fa-solid fa-arrow-right cmp-tool-arrow" aria-hidden="true"></i>{" "}
                  </div>{" "}
                  <h4>Shared Inbox</h4> <p>Bring customer conversations into one workspace.</p>{" "}
                </Link>{" "}
                <Link className="cmp-tool-card" href="/product/chatbot">
                  <div className="cmp-tool-top">
                    {" "}
                    <span className="api-icon">
                      <i className="fa-solid fa-diagram-project" aria-hidden="true"></i>
                    </span>{" "}
                    <i className="fa-solid fa-arrow-right cmp-tool-arrow" aria-hidden="true"></i>{" "}
                  </div>{" "}
                  <h4>Chatbot &amp; Flow Builder</h4> <p>Create automated customer conversation journeys.</p>{" "}
                </Link>
                <LegacyCard className="cmp-tool-card">
                  <div className="cmp-tool-top">
                    {" "}
                    <span className="api-icon">
                      <i className="fa-solid fa-address-book" aria-hidden="true"></i>
                    </span>{" "}
                  </div>{" "}
                  <h4>Contacts &amp; CRM</h4> <p>Organise your customer information.</p>
                </LegacyCard>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <LegacyFaq className="faq pt-130" titleClassName="title wow fadeInUp" items={FAQS} />
      <CtaSection
        eyebrow="MAKE YOUR NEXT CAMPAIGN COUNT"
        title="A new product. A special offer. Your next big launch."
        paragraphs={[
          "Whatever you're planning, bring your marketing communication to WhatsApp with AI GreenTick.",
          "Create campaigns, reach your customer audience and build more opportunities for your business.",
        ]}
        note="AI GreenTick – Make Every Campaign Count."
      />{" "}
    </div>
  );
}
