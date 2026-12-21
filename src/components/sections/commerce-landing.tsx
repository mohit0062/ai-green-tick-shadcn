import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PillBadge } from "@/components/shared/pill-badge";
import { BrandMarquee } from "@/components/shared/brand-marquee";
import { WhatsAppMockup } from "@/components/shared/whatsapp-mockup";
import { FaqSection } from "@/components/home/faq-section";
import { CtaSection } from "@/components/shared/cta-section";

const journeyStages = [
  {
    stage: "Stage 01 • Pre-Sale",
    title: "Capture & Qualify Every Lead Automatically",
    description:
      "Greet website and Click-to-WhatsApp ad visitors instantly. AI chatbots answer product questions, share catalogs, and qualify high-intent buyers 24/7.",
    bullets: [
      "Click-to-WhatsApp Ads auto-trigger instant replies",
      "Rich media product carousels & size guides",
      "Smart lead scoring & CRM sync",
    ],
    image: "/assets/img/solution/before-the-sale.png",
    topOffset: "lg:top-[90px] z-10",
    chat: [
      { sender: "user" as const, text: "Hi! Do you have the Emerald Linen Kurta Set in Size M?", time: "10:14 AM" },
      {
        sender: "bot" as const,
        text: "Yes! Emerald Linen Kurta Set (Size M) is in stock ✨\nPrice: ₹2,499 (Free Express Shipping).\nWould you like me to reserve it for you?",
        time: "10:14 AM",
      },
      { sender: "user" as const, text: "Yes, send me the checkout link!", time: "10:15 AM" },
    ],
  },
  {
    stage: "Stage 02 • During Purchase",
    title: "Recover Abandoned Carts & Close Orders in Chat",
    description:
      "Send automated cart recovery nudges with one-tap checkout links, COD verification prompts, and instant payment confirmations directly inside WhatsApp.",
    bullets: [
      "Recover up to 38% of abandoned Shopify & WooCommerce carts",
      "Automated COD-to-Prepaid conversion offers",
      "Native WhatsApp Catalog & UPI payment links",
    ],
    image: "/assets/img/solution/during-the-purchase.png",
    topOffset: "lg:top-[130px] z-20",
    chat: [
      {
        sender: "bot" as const,
        text: "Hey Priya! You left 1 item in your cart. Complete your order in the next 15 mins and enjoy an extra 10% off with code GREEN10 💚",
        time: "11:02 AM",
      },
      { sender: "user" as const, text: "Awesome, just paid via UPI!", time: "11:05 AM" },
      {
        sender: "bot" as const,
        text: "Payment confirmed! 🎉 Order #AG-4821 is being packed and will ship today.",
        time: "11:05 AM",
      },
    ],
  },
  {
    stage: "Stage 03 • Post-Sale",
    title: "Delight Customers & Drive Repeat Purchases",
    description:
      "Automate shipping updates, collect verified reviews, and send personalized restock or VIP broadcast campaigns that keep customers coming back.",
    bullets: [
      "Real-time tracking & delivery notifications",
      "One-tap reorder & loyalty reward reminders",
      "Segmented WhatsApp broadcasts with 98% open rates",
    ],
    image: "/assets/img/solution/after-the-sale.png",
    topOffset: "lg:top-[170px] z-30",
    chat: [
      {
        sender: "bot" as const,
        text: "Your order #AG-4821 has been delivered! 📦 How did you like the fit?",
        time: "4:30 PM",
      },
      { sender: "user" as const, text: "Loved the fabric! 5/5 ⭐", time: "4:32 PM" },
      {
        sender: "bot" as const,
        text: "Thank you! Here is ₹300 VIP credit for your next order.",
        time: "4:32 PM",
      },
    ],
  },
];

const bentoFeatures = [
  {
    title: "Official WhatsApp Business API",
    description: "Meta-verified Green Tick onboarding with 99.9% uptime and zero ban risk.",
    stat: "99.9% Delivery",
    image: "/assets/img/feature/reference-api.jpg",
    href: "/product/whatsapp-api",
  },
  {
    title: "High-Converting Broadcasts",
    description: "Send personalized offers, catalogs, and festive campaigns to thousands in one click.",
    stat: "98% Open Rate",
    image: "/assets/img/feature/reference-campaign.jpg",
    href: "/product/campaigns",
  },
  {
    title: "Shared Team Inbox",
    description: "Assign chats, add internal notes, and collaborate across sales & support on one number.",
    stat: "3x Faster Replies",
    image: "/assets/img/feature/reference-inbox.jpg",
    href: "/product/inbox",
  },
  {
    title: "No-Code AI Chatbot Builder",
    description: "Build drag-and-drop qualification flows and AI FAQ bots that work 24/7.",
    stat: "24/7 Automation",
    image: "/assets/img/feature/reference-bot.jpg",
    href: "/product/chatbot",
  },
  {
    title: "Real-Time Order Alerts",
    description: "Automated order confirmations, shipping updates, and COD verification webhooks.",
    stat: "< 2s Latency",
    image: "/assets/img/feature/reference-alerts.jpg",
    href: "/whatsapp",
  },
  {
    title: "Audience Segmentation",
    description: "Group contacts by purchase history, tags, and engagement for hyper-targeted ROI.",
    stat: "4.2x Campaign ROI",
    image: "/assets/img/feature/edu-contacts-retina.webp",
    href: "/product/campaigns",
  },
];

const integrations = [
  { name: "Shopify", desc: "Sync orders, carts & catalogs in real time", img: "/assets/img/integrate/shopify.png" },
  { name: "WooCommerce", desc: "Instant order alerts & cart recovery", img: "/assets/img/integrate/woo.png" },
  { name: "Razorpay", desc: "In-chat payment links & confirmations", img: "/assets/img/integrate/razorpay.png" },
  { name: "HubSpot", desc: "Two-way lead & deal pipeline sync", img: "/assets/img/integrate/hubspot.png" },
  { name: "Zoho CRM", desc: "Log every WhatsApp chat to contacts", img: "/assets/img/integrate/zoho.png" },
  { name: "Zapier & Webhooks", desc: "Connect 5,000+ apps with custom APIs", img: "/assets/img/integrate/zapier.png" },
];

const faqs = [
  {
    question: "How fast can we get started with AI GreenTick?",
    answer:
      "You can connect your Facebook Business Manager and go live with the official WhatsApp Business API in under 10 minutes using our guided embedded signup.",
  },
  {
    question: "Do I get the official WhatsApp Green Tick badge?",
    answer:
      "Yes! Our team assists eligible brands with the Meta Official Business Account (Green Tick) verification process at no extra platform fee.",
  },
  {
    question: "Can multiple agents use the same WhatsApp number?",
    answer:
      "Yes. With our Shared Team Inbox, unlimited agents can reply, assign tickets, tag leads, and track SLAs from one centralized WhatsApp number.",
  },
  {
    question: "Does it integrate with Shopify, WooCommerce, and CRMs?",
    answer:
      "Absolutely. AI GreenTick offers native integrations for Shopify, WooCommerce, Razorpay, Zoho, HubSpot, Google Sheets, and custom REST webhooks.",
  },
];

export function CommerceLanding({
  badge = "Official WhatsApp Business Platform",
  title = "Turn Customer Conversations into Sales",
  subtitle = "Convert everyday WhatsApp chats into repeat revenue with Official WhatsApp Business API, automated broadcasts, shared team inbox, and AI chatbots.",
}: {
  badge?: string;
  title?: string;
  subtitle?: string;
}) {
  return (
    <div>
      {/* Hero Section */}
      <section className="pt-14 pb-16 lg:pt-20 lg:pb-24 px-5 lg:px-8">
        <div className="mxw-1330 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <PillBadge variant="teal" icon={<Sparkles className="h-3.5 w-3.5" />}>
              {badge}
            </PillBadge>
            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-bold leading-[1.12] tracking-tight text-[#0f172a]">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
              {subtitle}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-1">
              <div className="rounded-xl bg-[#ecfdf5] border border-[#059669]/15 p-3">
                <div className="text-xl font-bold text-[#059669]">98%</div>
                <div className="text-xs text-[#475569]">Message Open Rate</div>
              </div>
              <div className="rounded-xl bg-[#ecfdf5] border border-[#059669]/15 p-3">
                <div className="text-xl font-bold text-[#059669]">38%</div>
                <div className="text-xs text-[#475569]">Carts Recovered</div>
              </div>
              <div className="col-span-2 sm:col-span-1 rounded-xl bg-[#ecfdf5] border border-[#059669]/15 p-3">
                <div className="text-xl font-bold text-[#059669]">4.2x</div>
                <div className="text-xs text-[#475569]">Higher Campaign ROI</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="https://ai-greentick-dashboard-one.vercel.app/signup"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="fintech-btn h-12 px-7 text-base gap-2">
                  Start free trial <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              <Link href="/book-a-demo">
                <Button variant="outline" className="fintech-btn--white h-12 px-7 text-base">
                  Book a Demo
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[#e2e8f0] bg-white p-3 shadow-2xl">
              <img
                src="/assets/img/hero/ai-greentick-hero-banner.png"
                alt="AI GreenTick WhatsApp Business Platform"
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <BrandMarquee />

      {/* Sequential Sticky Stacking Cards - Customer Journey */}
      <section className="py-20 lg:py-28 px-5 lg:px-8">
        <div className="mxw-1330">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <PillBadge variant="forest">Full-Funnel WhatsApp Commerce</PillBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight text-[#0f172a]">
              Automate Every Stage of the Customer Journey
            </h2>
            <p className="text-base sm:text-lg text-[#475569]">
              From first ad click to repeat order, AI GreenTick orchestrates every conversation with
              human-like speed and official Meta reliability.
            </p>
          </div>

          <div className="relative space-y-12">
            {journeyStages.map((stage, idx) => (
              <Card
                key={idx}
                className={`lg:sticky ${stage.topOffset} rounded-3xl border-[1.5px] border-[#e2e8f0] bg-white p-6 sm:p-10 shadow-xl`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-6 space-y-5">
                    <PillBadge variant="teal">{stage.stage}</PillBadge>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#0f172a]">
                      {stage.title}
                    </h3>
                    <p className="text-base text-[#475569] leading-relaxed">
                      {stage.description}
                    </p>
                    <ul className="space-y-2.5">
                      {stage.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm font-medium text-[#0f172a]">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#047857] mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2">
                      <Link href="/book-a-demo">
                        <Button className="fintech-btn h-10 px-5 text-sm gap-2">
                          See it in action <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                  <div className="lg:col-span-6 space-y-4">
                    <WhatsAppMockup messages={stage.chat} />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Bento Grid (3x2) */}
      <section id="feature" className="py-20 lg:py-28 px-5 lg:px-8 bg-[#f8fafc]">
        <div className="mxw-1330">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
            <PillBadge variant="teal">All-In-One Platform</PillBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight text-[#0f172a]">
              Everything You Need to Win on WhatsApp
            </h2>
            <p className="text-base sm:text-lg text-[#475569]">
              Built with crisp Shadcn-inspired clarity so your marketing, sales, and support teams
              move faster together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bentoFeatures.map((feat, idx) => (
              <Link key={idx} href={feat.href} className="group block">
                <Card className="feature-bento-card h-full overflow-hidden p-0">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#ecfdf5] border-b border-[#e2e8f0]">
                    <img
                      src={feat.image}
                      alt={feat.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="inline-flex items-center rounded-full bg-[#d1fae5] px-2.5 py-0.5 text-xs font-bold text-[#059669]">
                        {feat.stat}
                      </span>
                      <ArrowRight className="h-4 w-4 text-[#047857] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <CardTitle className="text-xl font-bold text-[#0f172a] group-hover:text-[#059669] transition-colors">
                      {feat.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm text-[#475569] leading-relaxed">
                      {feat.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Solutions Tabs */}
      <section className="py-20 lg:py-24 px-5 lg:px-8">
        <div className="mxw-1330">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <PillBadge variant="forest">Industry Solutions</PillBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0f172a]">
              Tailored Workflows for Every Industry
            </h2>
          </div>

          <Tabs defaultValue="education" className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-2 sm:grid-cols-4 h-auto p-1.5 bg-[#ecfdf5] border border-[#059669]/15 rounded-2xl mb-8">
              <TabsTrigger value="education" className="rounded-xl py-2.5 text-xs sm:text-sm font-semibold data-[state=active]:bg-[#059669] data-[state=active]:text-white">
                Education
              </TabsTrigger>
              <TabsTrigger value="healthcare" className="rounded-xl py-2.5 text-xs sm:text-sm font-semibold data-[state=active]:bg-[#059669] data-[state=active]:text-white">
                Healthcare
              </TabsTrigger>
              <TabsTrigger value="restaurants" className="rounded-xl py-2.5 text-xs sm:text-sm font-semibold data-[state=active]:bg-[#059669] data-[state=active]:text-white">
                Restaurants
              </TabsTrigger>
              <TabsTrigger value="agencies" className="rounded-xl py-2.5 text-xs sm:text-sm font-semibold data-[state=active]:bg-[#059669] data-[state=active]:text-white">
                Agencies
              </TabsTrigger>
            </TabsList>

            {[
              {
                key: "education",
                title: "Turn Student Enquiries into Enrolments",
                desc: "Automate prospectus sharing, counseling slot bookings, fee reminders, and admission follow-ups on WhatsApp.",
                img: "/assets/img/hero/education-student-banner-transparent.png",
                href: "/education",
              },
              {
                key: "healthcare",
                title: "Simplify Patient Communication & Bookings",
                desc: "Reduce no-shows with automated appointment confirmations, lab report alerts, and 24/7 patient triage bots.",
                img: "/assets/img/hero/healthcare-reception.webp",
                href: "/healthcare",
              },
              {
                key: "restaurants",
                title: "Turn Conversations into Direct Orders",
                desc: "Share digital menus, accept table reservations, and send zero-commission repeat dining offers on WhatsApp.",
                img: "/assets/img/hero/restaurant-whatsapp.webp",
                href: "/restaurants",
              },
              {
                key: "agencies",
                title: "Scale Client Campaigns & Lead Qualification",
                desc: "Capture Click-to-WhatsApp leads, automate client reporting, and manage multi-brand inboxes effortlessly.",
                img: "/assets/img/hero/agency-whatsapp.webp",
                href: "/agencies",
              },
            ].map((item) => (
              <TabsContent key={item.key} value={item.key}>
                <Card className="rounded-3xl border-[#e2e8f0] p-6 sm:p-10 shadow-md">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-6 space-y-4">
                      <h3 className="text-2xl sm:text-3xl font-bold text-[#0f172a]">{item.title}</h3>
                      <p className="text-base text-[#475569] leading-relaxed">{item.desc}</p>
                      <Link href={item.href} className="inline-block pt-2">
                        <Button className="fintech-btn h-11 px-6 gap-2">
                          Explore Solution <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                    <div className="lg:col-span-6">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-full max-h-[340px] object-contain rounded-2xl bg-[#f8fafc] p-4"
                      />
                    </div>
                  </div>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Integrations Section */}
      <section id="integrations" className="py-20 px-5 lg:px-8 bg-[#ecfdf5]/60 border-y border-[#e2e8f0]">
        <div className="mxw-1330">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <PillBadge variant="teal">Seamless Integrations</PillBadge>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a]">
              Connects With Your Existing Stack
            </h2>
            <p className="text-base text-[#475569]">
              Sync e-commerce stores, CRMs, payment gateways, and custom webhooks in minutes.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {integrations.map((item, idx) => (
              <Card key={idx} className="rounded-2xl border-[#e2e8f0] bg-white p-5 flex items-center gap-4 hover:border-[#047857] transition-colors">
                <div className="h-12 w-12 shrink-0 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] flex items-center justify-center p-2">
                  <Zap className="h-6 w-6 text-[#059669]" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0f172a]">{item.name}</h4>
                  <p className="text-xs text-[#475569] mt-0.5">{item.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FaqSection items={faqs.map((f) => ({ q: f.question, a: f.answer }))} />

      <CtaSection title="Turn Every WhatsApp Conversation Into Measurable Revenue" paragraphs={["Launch your official WhatsApp Business API, broadcast campaigns, shared team inbox and AI chatbots in under 10 minutes."]} />
    </div>
  );
}
