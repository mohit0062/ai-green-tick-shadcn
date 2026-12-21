/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Check, Icon, Kicker, Lead, LOGO_WHITE, Page, Screen, Stat, Title } from "@/components/brochure/parts";

export const metadata: Metadata = {
  title: "Brochure",
  description: "AI GreenTick — official WhatsApp Business API platform brochure.",
  robots: { index: false, follow: false },
};

const PHOTO = (id: string) => `/brand-kit/photos/${id}.jpg`;
const DASH = (f: string) => `/assets/img/dashboard/${f}`;
const BRO = (f: string) => `/brochure/${f}`;
const STOCK = (f: string) => `/brochure/stock/${f}.jpg`;

export default function BrochurePage() {
  return (
    <div className="brochure-root flex flex-col items-center gap-8 bg-[#e2e8f0] py-10 print:gap-0 print:bg-white print:py-0">
      <style>{`
        @page { size: A4; margin: 0; }
        @media print {
          body header, body footer, nextjs-portal { display: none !important; }
          main { padding: 0 !important; background: none !important; }
          .brochure-page { break-after: page; box-shadow: none !important; }
        }
        .brochure-page { box-shadow: 0 30px 60px -30px rgb(15 23 42 / 0.35); }
        .brochure-light [class*="border-line"]:not([class*="bg-"]) { background-color: #fff; box-shadow: 0 1px 2px rgb(15 23 42 / 0.04), 0 8px 24px -16px rgb(0 61 31 / 0.18); }
        .brochure-light .border-line { border-color: #ebe6da; }
        .brochure-light .bg-\[\#f8fafc\] { background-color: #f3f1ea; }
        .brochure-light .bg-\[\#ecfdf5\] { background-color: #e7f6ee; }
        .brochure-dark .bg-\[\#005c2b\] { background-color: rgb(0 0 0 / 0.18); }
      `}</style>

      {/* ─────────── 01 COVER ─────────── */}
      <Page dark bare>
        <div className="absolute inset-0">
          <img src={STOCK("woman-phone")} alt="" className="absolute inset-x-0 top-0 h-[640px] w-full object-cover object-[60%_30%]" />
          <div className="absolute inset-x-0 top-0 h-[640px] bg-[linear-gradient(180deg,rgb(0_92_43/0.55)_0%,rgb(0_92_43/0.15)_35%,rgb(0_92_43/0.85)_80%,#005c2b_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-[520px] bg-[#005c2b]" />
          <div className="absolute right-[-160px] bottom-[-200px] size-[560px] rounded-full bg-[#10b981]/35 blur-[120px]" />
        </div>
        <div className="relative flex h-full flex-col">
          <div className="flex items-center justify-between">
            <img src={LOGO_WHITE} alt="AI GreenTick" className="h-14 w-auto" />
            <span className="rounded-full border border-white/30 bg-black/15 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur">Product brochure · 2026</span>
          </div>
          <div className="mt-auto">
            <Kicker dark>Official WhatsApp Business API platform</Kicker>
            <p className="!m-0 mt-5 font-heading text-[56px] leading-[1.02] font-bold tracking-[-0.04em]">
              Turn every WhatsApp conversation into <span className="font-serif font-medium tracking-[-0.01em] text-[#6ee7b7] italic">business growth</span>
            </p>
            <p className="!m-0 mt-4 max-w-[560px] text-[15px] leading-[1.6] text-white/80">
              Campaigns, a shared team inbox, AI chatbots, catalogues and Click-to-WhatsApp ads — one platform built for growing Indian businesses.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-[1fr_250px] items-end gap-5">
            <Screen src={BRO("dashboard.webp")} alt="AI GreenTick dashboard" />
            <div className="flex flex-col gap-3">
              {[
                ["fa-solid fa-bullhorn", "Campaigns", "Broadcast to your audience"],
                ["fa-solid fa-inbox", "Team inbox", "Every chat, owned"],
                ["fa-solid fa-robot", "AI chatbot", "Replies 24/7"],
                ["fa-solid fa-bag-shopping", "Commerce", "Orders inside WhatsApp"],
              ].map(([i, t, d]) => (
                <div key={t} className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/8 p-3">
                  <Icon icon={i} tone="white" size={34} />
                  <span className="flex flex-col">
                    <span className="font-heading text-[13px] font-semibold">{t}</span>
                    <span className="text-[10.5px] text-white/65">{d}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-7 flex items-center justify-between border-t border-white/15 pt-4 text-[11px] text-white/60">
            <span>Sales · Marketing · Support · Commerce — on WhatsApp</span>
            <span className="font-semibold text-white">aigreentick.com</span>
          </div>
        </div>
      </Page>

      {/* ─────────── 02 CONTENTS ─────────── */}
      <Page n={2} section="Contents">
        <div className="flex h-full flex-col gap-5">
          <div className="flex items-end justify-between">
            <div>
              <Kicker>Index</Kicker>
              <Title className="mt-3 text-[40px]">What’s <em>inside</em></Title>
            </div>
            <p className="!m-0 max-w-[260px] text-right text-[11.5px] leading-[1.55] text-body">Six chapters across 20 pages — from why WhatsApp matters to choosing a plan. Read it in order or jump straight to what you need.</p>
          </div>
          <div className="grid flex-1 grid-cols-2 grid-rows-3 gap-3.5">
            {[
              { n: "01", t: "The opportunity", img: "market", pages: "04", items: ["WhatsApp in India", "What customers expect"] },
              { n: "02", t: "The problem", img: "stressed-man", pages: "05–06", items: ["6 problems on one phone", "Without vs with AI GreenTick"] },
              { n: "03", t: "The platform", img: "office-meeting", pages: "07–13", items: ["WhatsApp Business API", "Campaigns · Inbox · Chatbot", "Commerce · Ads · Security"] },
              { n: "04", t: "How it works", img: "students-group", pages: "14–16", items: ["Before, during, after the sale", "Industry solutions", "Example scenarios"] },
              { n: "05", t: "Why AI GreenTick", img: "store-owner", pages: "17–18", items: ["Why adopt the API", "What makes us different"] },
              { n: "06", t: "Getting started", img: "woman-tablet", pages: "19–20", items: ["Your first 30 days", "Plans, FAQs & contact"] },
            ].map((c) => (
              <div key={c.n} className="group relative overflow-hidden rounded-2xl">
                <img src={STOCK(c.img)} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(2_44_34/0.15)_0%,rgb(2_44_34/0.55)_45%,rgb(2_44_34/0.95)_100%)]" />
                <div className="relative flex h-full flex-col justify-between p-5 text-white">
                  <div className="flex items-start justify-between">
                    <span className="font-heading text-[44px] leading-none font-bold tracking-[-0.04em] text-[#6ee7b7]">{c.n}</span>
                    <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold backdrop-blur">p. {c.pages}</span>
                  </div>
                  <div>
                    <p className="!m-0 font-heading text-[19px] leading-tight font-semibold">{c.t}</p>
                    <ul className="!m-0 mt-2 flex list-none flex-col gap-0.5 !p-0 text-[10.5px] text-white/80">
                      {c.items.map((it) => (
                        <li key={it}>→ {it}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Page>

      {/* ─────────── 03 ABOUT ─────────── */}
      <Page n={3} section="About us">
        <div className="grid h-full grid-cols-[1fr_250px] gap-8">
          <div className="flex flex-col gap-5">
            <Kicker>Who we are</Kicker>
            <Title>One platform for WhatsApp <em>sales, marketing and support</em></Title>
            <Lead>
              AI GreenTick is an official WhatsApp Business API platform. We help businesses move from one shared phone and manual replies to an organised,
              automated and measurable WhatsApp operation — without needing a technical team.
            </Lead>
            <Lead>
              From the first enquiry to the repeat order, every conversation lives in one place: broadcast offers, answer questions with AI, take orders,
              assign chats to the right person and see what is working — all on the number your customers already message.
            </Lead>
            <div className="mt-2 grid grid-cols-3 gap-4 rounded-2xl border border-line bg-[#f8fafc] p-5">
              <Stat value="10+" label="modules in one dashboard" />
              <Stat value="5" label="industry-ready solutions" />
              <Stat value="₹0" label="separate setup-assistance fee" />
            </div>
            <div className="mt-auto overflow-hidden rounded-2xl">
              <img src={PHOTO("team")} alt="Team working on WhatsApp" className="h-[300px] w-full object-cover" />
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex-1 overflow-hidden rounded-2xl">
              <img src={STOCK("office-meeting")} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col gap-3 rounded-2xl bg-[linear-gradient(135deg,#003d1f,#047857)] p-5 text-white">
              <p className="!m-0 font-heading text-[15px] leading-snug font-semibold">Our mission</p>
              <p className="!m-0 text-[12px] leading-[1.6] text-white/80">Help every Indian business — from a single store to a national brand — sell, market and support customers on the app they already use every day.</p>
              <div className="flex flex-col gap-2 border-t border-white/15 pt-3 text-[11px] text-white/80">
                <span><i className="fa-solid fa-circle-check mr-2 text-[#6ee7b7]" />Official WhatsApp Business API</span>
                <span><i className="fa-solid fa-circle-check mr-2 text-[#6ee7b7]" />Built for Indian businesses</span>
                <span><i className="fa-solid fa-circle-check mr-2 text-[#6ee7b7]" />Setup & support included</span>
              </div>
            </div>
          </div>
        </div>
      </Page>

      {/* ─────────── 03 OPPORTUNITY ─────────── */}
      <Page n={4} section="The opportunity" dark>
        <div className="absolute top-20 -right-32 size-[480px] rounded-full bg-[#10b981]/30 blur-[100px]" />
        <div className="relative flex h-full flex-col gap-6">
          <Kicker dark>Why WhatsApp, why now</Kicker>
          <Title dark>Your customers already live on WhatsApp. <em>Your business should too.</em></Title>
          <Lead dark className="max-w-[600px]">
            In India, WhatsApp is where people talk to family, friends — and increasingly, to the shops, clinics, schools and brands they buy from. A message
            arrives in the same app customers open dozens of times a day, not in a crowded email inbox.
          </Lead>
          <div className="grid grid-cols-3 gap-4">
            {[
              { v: "535M+", l: "WhatsApp users in India (DataReportal, Digital 2025)" },
              { v: "3B+", l: "monthly WhatsApp users worldwide (Meta, 2025)" },
              { v: "Free", l: "replies to customer-initiated chats (Meta per-message pricing, 2025)" },
            ].map((s) => (
              <div key={s.v} className="rounded-2xl border border-white/15 bg-white/8 p-5">
                <Stat dark value={s.v} label={s.l} />
              </div>
            ))}
          </div>
          <div className="grid flex-1 grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-2xl">
              <img src={STOCK("market")} alt="Local market in India" className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col justify-center gap-4 rounded-2xl bg-white p-6 text-heading">
              <p className="!m-0 font-heading text-[17px] font-semibold">What customers expect today</p>
              <ul className="!m-0 flex list-none flex-col gap-2.5 !p-0">
                <Check>Answers in minutes, not hours — even after closing time</Check>
                <Check>Order, booking and delivery updates without having to ask</Check>
                <Check>Offers that are relevant to them, not spam</Check>
                <Check>One conversation, even when different staff reply</Check>
                <Check>Buying, paying and tracking without leaving the chat</Check>
              </ul>
            </div>
          </div>
          <p className="!m-0 text-[9px] leading-snug text-white/45">
            Sources: DataReportal “Digital 2025: India” (via public summaries); Meta WhatsApp Business Platform pricing documentation (per-message pricing
            effective 1 July 2025). Figures change over time — verify before quoting.
          </p>
        </div>
      </Page>

      {/* ─────────── 04 PROBLEMS ─────────── */}
      <Page n={5} section="The problem">
        <div className="flex h-full flex-col gap-5">
          <Kicker>The problem</Kicker>
          <Title>WhatsApp is busy. Managing it on one phone <em>isn’t working.</em></Title>
          <Lead className="max-w-[620px]">
            Most businesses start with the WhatsApp Business App on one phone. As enquiries grow, the cracks show — and every crack is a lost sale or an
            unhappy customer.
          </Lead>
          <div className="grid grid-cols-[1fr_250px] gap-5">
            <div className="grid grid-cols-2 gap-3">
              {[
                { i: "fa-solid fa-mobile-screen", t: "One phone, many people", d: "Staff pass a single phone around. Chats get missed, replies clash, nobody owns the customer." },
                { i: "fa-solid fa-clock", t: "Slow or no replies after hours", d: "Enquiries at 10 pm wait until morning — by then the customer has bought elsewhere." },
                { i: "fa-solid fa-bullhorn", t: "Broadcasts that don’t scale", d: "App broadcast lists cap at 256 contacts, and only reach people who saved your number." },
                { i: "fa-solid fa-chart-line", t: "No visibility", d: "No way to see delivered vs read, which offer sold, or how fast the team responds." },
                { i: "fa-solid fa-layer-group", t: "Scattered tools", d: "Catalogue in one place, payments in another, ads leads in a spreadsheet." },
                { i: "fa-solid fa-user-slash", t: "Context lost", d: "When an employee leaves or is off, their chats and customer history leave with them." },
              ].map((p) => (
                <div key={p.t} className="flex flex-col gap-2 rounded-2xl border border-[#fecaca] bg-[#fffafa] p-4">
                  <Icon icon={p.i} tone="red" size={34} />
                  <p className="!m-0 font-heading text-[13.5px] font-semibold text-heading">{p.t}</p>
                  <p className="!m-0 text-[11.5px] leading-[1.5] text-body">{p.d}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <div className="overflow-hidden rounded-2xl bg-[#f0fbf7]">
                <img src="/assets/img/process/inbox-problem.svg" alt="One phone, many people, missed chats" className="block w-full" />
              </div>
              <div className="relative flex flex-1 flex-col justify-end overflow-hidden rounded-2xl p-5 text-white">
                <img src={STOCK("shop-phone")} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_20%,rgb(0_40_20/0.92)_100%)]" />
                <p className="relative !m-0 font-heading text-[14px] leading-snug font-semibold">“The problem isn’t the number of messages. It’s the lack of a system to manage them.”</p>
              </div>
            </div>
          </div>
          <div className="mt-auto flex items-center gap-4 rounded-2xl border border-line bg-[#f8fafc] p-4">
            <Icon icon="fa-solid fa-triangle-exclamation" tone="amber" />
            <p className="!m-0 text-[12px] leading-[1.55] text-heading">
              <b>The hidden cost:</b> every unanswered enquiry, forgotten follow-up and untracked campaign is revenue you already paid to attract — through ads,
              shop rent or word of mouth — walking away.
            </p>
          </div>
        </div>
      </Page>

      {/* ─────────── 05 WITHOUT vs WITH ─────────── */}
      <Page n={6} section="Before & after">
        <div className="flex h-full flex-col gap-5">
          <Kicker>Before & after</Kicker>
          <Title>From chaos on one phone to <em>a system that sells</em></Title>
          <div className="overflow-hidden rounded-2xl border border-line">
            <div className="grid grid-cols-[150px_1fr_1fr] bg-[#f8fafc] text-[10px] font-semibold tracking-wider text-subtle uppercase">
              <span className="px-4 py-3">Area</span>
              <span className="flex items-center gap-2 px-4 py-3 text-[#dc2626]">
                <i className="fa-solid fa-xmark" /> Without AI GreenTick
              </span>
              <span className="flex items-center gap-2 bg-[#ecfdf5] px-4 py-3 text-[#047857]">
                <i className="fa-solid fa-check" /> With AI GreenTick
              </span>
            </div>
            {[
              ["Replies", "Manual, when someone sees the phone", "Instant AI & chatbot replies 24/7, humans take over when needed"],
              ["Team", "One phone passed around", "Many agents on one official number, each chat assigned"],
              ["Broadcasts", "256-contact lists, only saved contacts", "Approved templates to your opted-in audience at scale"],
              ["Follow-ups", "Remembered — or forgotten", "Scheduled campaigns, reminders and lead-stage tracking"],
              ["Customer data", "Lost in chat history", "Contacts CRM with tags, owner, source and history"],
              ["Selling", "Photos sent one by one, payment by bank transfer", "Catalogue, cart and order management inside WhatsApp"],
              ["Ads", "Leads copied from Meta into sheets", "Click-to-WhatsApp ads managed from the same dashboard"],
              ["Results", "Gut feeling", "Delivered, read, replied, revenue and team-SLA analytics"],
              ["Trust", "A plain number", "Official API account, path to Meta verification & green tick"],
            ].map(([a, b, c]) => (
              <div key={a} className="grid grid-cols-[150px_1fr_1fr] border-t border-line text-[11.5px] leading-[1.45]">
                <span className="px-4 py-3 font-heading font-semibold text-heading">{a}</span>
                <span className="px-4 py-3 text-body">{b}</span>
                <span className="bg-[#f6fef9] px-4 py-3 font-medium text-heading">{c}</span>
              </div>
            ))}
          </div>
          <div className="mt-auto grid flex-1 grid-cols-2 gap-3">
            {[
              ["overwhelmed", "Before", "Missed chats, manual replies, no visibility", "bg-[#dc2626]"],
              ["team-standup", "After", "One organised team on one official number", "bg-[#059669]"],
            ].map(([img, tag, d, c]) => (
              <div key={tag} className="relative overflow-hidden rounded-2xl">
                <img src={STOCK(img)} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(0_0_0/0.75)_100%)]" />
                <span className={`absolute top-3 left-3 rounded-full px-3 py-1 text-[10px] font-bold text-white ${c}`}>{tag}</span>
                <p className="absolute right-4 bottom-3 left-4 !m-0 text-[12px] font-semibold text-white">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </Page>

      {/* ─────────── 06 PLATFORM AT A GLANCE ─────────── */}
      <Page n={7} section="The solution">
        <div className="flex h-full flex-col gap-5">
          <Kicker>The solution</Kicker>
          <Title>Everything WhatsApp, <em>in one dashboard</em></Title>
          <Lead className="max-w-[620px]">
            AI GreenTick connects to the official WhatsApp Business Platform and gives your team one place to market, sell and support — on desktop and on the
            mobile app.
          </Lead>
          <Screen src={BRO("dashboard.webp")} alt="AI GreenTick home dashboard with campaigns, delivery rate, wallet and system health" />
          <div className="grid grid-cols-4 gap-2.5">
            {[
              ["fa-brands fa-whatsapp", "WABA Manager", "Numbers, templates, quality"],
              ["fa-solid fa-bullhorn", "Campaigns", "Broadcasts & scheduling"],
              ["fa-solid fa-inbox", "Team Inbox", "Assign, tag, resolve"],
              ["fa-solid fa-robot", "Chatbot", "Flows + AI replies"],
              ["fa-solid fa-address-book", "Contacts CRM", "Tags, stages, owners"],
              ["fa-solid fa-bag-shopping", "Catalogue", "Products & orders"],
              ["fa-solid fa-utensils", "Food Ordering", "Outlets & live orders"],
              ["fa-brands fa-meta", "Ads Manager", "Click-to-WhatsApp ads"],
              ["fa-solid fa-chart-pie", "Analytics", "Delivery, replies, SLA"],
              ["fa-solid fa-users-gear", "User Access", "Roles & permissions"],
              ["fa-solid fa-wallet", "Billing & Wallet", "Credits, plan, spend"],
              ["fa-solid fa-mobile-screen", "Mobile App", "iOS & Android"],
            ].map(([i, t, d]) => (
              <div key={t} className="flex items-center gap-2.5 rounded-xl border border-line bg-white p-2.5">
                <Icon icon={i} size={30} />
                <span className="flex min-w-0 flex-col">
                  <span className="font-heading text-[11.5px] font-semibold text-heading">{t}</span>
                  <span className="truncate text-[10px] text-subtle">{d}</span>
                </span>
              </div>
            ))}
          </div>
          <div className="relative flex-1 overflow-hidden rounded-2xl">
            <img src={STOCK("phone-laptop")} alt="" className="absolute inset-0 h-full w-full object-cover object-[50%_35%]" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(0_92_43/0.95)_0%,rgb(0_92_43/0.7)_45%,transparent_80%)]" />
            <div className="relative flex h-full max-w-[380px] flex-col justify-center gap-2 p-6 text-white">
              <p className="!m-0 font-heading text-[19px] leading-snug font-semibold">Desktop for the team. Mobile app for on-the-go.</p>
              <p className="!m-0 text-[11.5px] leading-[1.55] text-white/80">Reply to customers, approve orders and launch campaigns from your laptop or the AI GreenTick app on iOS and Android.</p>
            </div>
          </div>
        </div>
      </Page>

      {/* ─────────── 07 WABA ─────────── */}
      <Page n={8} section="WhatsApp Business API">
        <div className="flex h-full flex-col gap-5">
          <Kicker>Module 01 · WhatsApp Business API</Kicker>
          <Title>Get the official WhatsApp Business API — <em>without the setup headache</em></Title>
          <div className="grid grid-cols-[1fr_1fr] gap-6">
            <div className="flex flex-col gap-4">
              <Lead>
                The WhatsApp Business App was built for a single phone. The API is Meta’s official route for businesses that need multiple agents, automation,
                integrations and messaging at scale. AI GreenTick gets you there and manages it with you.
              </Lead>
              <ul className="!m-0 flex list-none flex-col gap-2.5 !p-0">
                <Check>Set up independently, or let our team guide account creation, number and business verification</Check>
                <Check>Migrate an existing number from another WhatsApp API provider (subject to Meta’s requirements)</Check>
                <Check>No separate setup-assistance fee</Check>
                <Check>WABA Manager: connected numbers, display names, templates and quality rating in one place</Check>
                <Check>Built on Meta Cloud API — secure, reliable, official</Check>
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <Screen src={BRO("waba.webp")} alt="WABA Manager" />
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#ecfdf5] p-3">
                  <p className="!m-0 font-heading text-[12px] font-semibold text-heading">Green tick ready</p>
                  <p className="!m-0 mt-1 text-[10.5px] leading-snug text-body">Guidance on Meta verification for the trusted badge.</p>
                </div>
                <div className="rounded-xl bg-[#ecfdf5] p-3">
                  <p className="!m-0 font-heading text-[12px] font-semibold text-heading">Quality monitoring</p>
                  <p className="!m-0 mt-1 text-[10.5px] leading-snug text-body">Track quality rating and daily messaging limit.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-line p-5">
            <p className="!m-0 mb-4 font-heading text-[14px] font-semibold text-heading">Go live in four steps</p>
            <div className="grid grid-cols-4 gap-3">
              {[
                ["fa-solid fa-user-plus", "Create account", "Sign up on AI GreenTick"],
                ["fa-solid fa-link", "Connect business", "Business details & phone number"],
                ["fa-solid fa-shield-check", "Verify", "Meta business & number checks"],
                ["fa-solid fa-paper-plane", "Start messaging", "Templates, inbox & campaigns"],
              ].map(([i, t, d], k) => (
                <div key={t} className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded-full bg-[#059669] font-heading text-[12px] font-bold text-white">{k + 1}</span>
                    {k < 3 && <span className="h-px flex-1 bg-[repeating-linear-gradient(90deg,#10b981_0_4px,transparent_4px_8px)]" />}
                  </div>
                  <i className={`${i} text-[16px] text-[#059669]`} />
                  <p className="!m-0 font-heading text-[12px] font-semibold text-heading">{t}</p>
                  <p className="!m-0 text-[10.5px] text-body">{d}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative flex-1 overflow-hidden rounded-2xl">
            <img src={PHOTO("team")} alt="" className="absolute inset-0 h-full w-full object-cover object-[50%_35%]" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(0_92_43/0.92)_0%,rgb(0_92_43/0.6)_45%,transparent_75%)]" />
            <div className="relative flex h-full max-w-[330px] flex-col justify-center gap-2 p-6 text-white">
              <p className="!m-0 font-heading text-[18px] leading-snug font-semibold">Already on another provider?</p>
              <p className="!m-0 text-[11.5px] leading-[1.55] text-white/80">Bring your existing WhatsApp API number. Our team helps plan the migration so your customer conversations continue.</p>
            </div>
          </div>
        </div>
      </Page>

      {/* ─────────── 08 CAMPAIGNS ─────────── */}
      <Page n={9} section="Campaigns & broadcasts">
        <div className="flex h-full flex-col gap-5">
          <Kicker>Module 02 · Campaigns & broadcasts</Kicker>
          <Title>Reach your whole audience — <em>and see exactly what worked</em></Title>
          <Screen src={DASH("campaign-overview.webp")} alt="Campaigns overview: sent, delivered, read, replied" />
          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-3">
              <Lead>
                Launch festive offers, new arrivals, admission drives or appointment reminders to opted-in customers with Meta-approved templates — then track
                every step from sent to replied.
              </Lead>
              <ul className="!m-0 flex list-none flex-col gap-2 !p-0">
                <Check>Create campaigns with a live WhatsApp preview</Check>
                <Check>Template library: marketing, utility & authentication</Check>
                <Check>Segment by tags, lead stage, source or groups</Check>
                <Check>Schedule now or later; retarget non-readers</Check>
                <Check>Buttons for “Shop now”, “Book”, “Call” and quick replies</Check>
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <Screen src={DASH("campaign-create.webp")} alt="Create campaign with WhatsApp preview" />
              <div className="grid grid-cols-3 gap-2 rounded-xl bg-[#ecfdf5] p-3 text-center">
                {[
                  ["Sent", "fa-solid fa-paper-plane"],
                  ["Delivered", "fa-solid fa-check-double"],
                  ["Read & replied", "fa-solid fa-reply"],
                ].map(([t, i]) => (
                  <span key={t} className="flex flex-col items-center gap-1 text-[10.5px] font-medium text-heading">
                    <i className={`${i} text-[#059669]`} />
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-auto flex items-center gap-4 rounded-2xl bg-[linear-gradient(135deg,#003d1f,#047857)] p-4 text-white">
            <Icon icon="fa-solid fa-lightbulb" tone="white" />
            <p className="!m-0 text-[12px] leading-[1.5]">
              <b>Use cases:</b> Diwali & End-of-Season sales · back-in-stock alerts · abandoned-cart reminders · fee & EMI reminders · webinar invites ·
              appointment confirmations · re-order nudges.
            </p>
          </div>
        </div>
      </Page>

      {/* ─────────── 09 INBOX + CRM ─────────── */}
      <Page n={10} section="Team inbox & CRM">
        <div className="flex h-full flex-col gap-5">
          <Kicker>Module 03 · Shared team inbox & contacts CRM</Kicker>
          <Title>One number. Your whole team. <em>Every chat owned.</em></Title>
          <Screen src={DASH("inbox-overview.webp")} alt="Shared team inbox with queues and assigned chats" />
          <div className="grid grid-cols-3 gap-3">
            {[
              ["fa-solid fa-user-check", "Assign & own", "Route each chat to the right agent; see who is handling what."],
              ["fa-solid fa-tags", "Tags & queues", "Open, pending, resolved, unassigned and SLA-at-risk queues."],
              ["fa-solid fa-note-sticky", "Notes & context", "Internal notes and full history travel with the conversation."],
              ["fa-solid fa-stopwatch", "SLA alerts", "Spot overdue chats before the customer complains."],
              ["fa-solid fa-message", "Canned replies", "Saved answers for the questions you get every day."],
              ["fa-solid fa-mobile-screen", "Reply on mobile", "Agents answer from the AI GreenTick app too."],
            ].map(([i, t, d]) => (
              <div key={t} className="flex flex-col gap-1.5 rounded-xl border border-line p-3.5">
                <Icon icon={i} size={30} />
                <p className="!m-0 font-heading text-[12.5px] font-semibold text-heading">{t}</p>
                <p className="!m-0 text-[10.5px] leading-snug text-body">{d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-[1fr_250px] items-center gap-5">
            <Screen src={BRO("contacts.webp")} alt="Contacts CRM with lead stage, owner and follow-up" />
            <div className="flex flex-col gap-2">
              <p className="!m-0 font-heading text-[14px] font-semibold text-heading">Built-in contacts CRM</p>
              <Lead className="text-[12px]">Every number becomes a customer record: tags, lead stage, owner, next follow-up, source (ads, website, organic) and status.</Lead>
            </div>
          </div>
        </div>
      </Page>

      {/* ─────────── 10 CHATBOT ─────────── */}
      <Page n={11} section="AI chatbot & flows">
        <div className="flex h-full flex-col gap-5">
          <Kicker>Module 04 · AI chatbot & flow builder</Kicker>
          <Title>Answer instantly, 24/7 — <em>and hand over to a human when it matters</em></Title>
          <div className="grid grid-cols-[1fr_270px] gap-6">
            <div className="flex flex-col gap-4">
              <Screen src={DASH("chatbot-triggers.webp")} alt="Chatbot builder: choose how the chatbot begins" />
              <ul className="!m-0 grid list-none grid-cols-2 gap-2.5 !p-0">
                <Check>Drag-and-drop visual flow builder</Check>
                <Check>Buttons, lists, questions & inputs</Check>
                <Check>Conditional branching by answer</Check>
                <Check>AI replies to free-text questions</Check>
                <Check>Triggers: keyword, first message, campaign reply, new lead, webhook</Check>
                <Check>Seamless human handover to the inbox</Check>
              </ul>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-[250px] rounded-[36px] bg-[#0b1220] p-2.5 shadow-2xl">
                <div className="overflow-hidden rounded-[28px] bg-[#efeae2]">
                  <div className="flex items-center gap-2 bg-[#075e54] px-4 py-3 text-white">
                    <span className="flex size-7 items-center justify-center rounded-full bg-[#10b981] text-[11px]">
                      <i className="fa-solid fa-robot" />
                    </span>
                    <span className="text-[12px] font-semibold">GreenMart Support</span>
                  </div>
                  <div className="flex flex-col gap-2 p-3 text-[11px] text-[#111b21]">
                    <span className="max-w-[85%] self-start rounded-lg rounded-tl-none bg-white px-2.5 py-1.5 shadow-sm">Hi! How can I help with your order?</span>
                    {["Track my order", "Ask a question", "Talk to an agent"].map((b) => (
                      <span key={b} className="max-w-[85%] self-start rounded-lg bg-white px-2.5 py-1.5 text-center font-semibold text-[#047857] shadow-sm">
                        {b}
                      </span>
                    ))}
                    <span className="max-w-[85%] self-end rounded-lg rounded-tr-none bg-[#d9fdd3] px-2.5 py-1.5 shadow-sm">Can I change my delivery address?</span>
                    <span className="max-w-[90%] self-start rounded-lg rounded-tl-none bg-white px-2.5 py-1.5 shadow-sm">
                      <span className="mb-1 block text-[9px] font-bold text-[#7c3aed]">✨ AI reply</span>
                      Sure — share your order number and the new address, I’ll update it.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {[
              ["fa-solid fa-user-plus", "Lead qualification"],
              ["fa-solid fa-calendar-check", "Bookings & appointments"],
              ["fa-solid fa-circle-question", "FAQs & support"],
              ["fa-solid fa-cart-shopping", "Product discovery"],
            ].map(([i, t]) => (
              <div key={t} className="flex items-center gap-2.5 rounded-xl bg-[#ecfdf5] p-3">
                <i className={`${i} text-[#059669]`} />
                <span className="text-[11.5px] font-semibold text-heading">{t}</span>
              </div>
            ))}
          </div>
          <div className="grid flex-1 grid-cols-[1fr_1.2fr] gap-4">
            <div className="overflow-hidden rounded-2xl">
              <img src={STOCK("students-writing")} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col justify-center gap-3 rounded-2xl bg-[#ecfdf5] p-5">
              <p className="!m-0 font-heading text-[15px] font-semibold text-heading">Example: a coaching institute at 11 pm</p>
              <ol className="!m-0 flex list-none flex-col gap-2 !p-0 text-[11.5px] leading-[1.5] text-heading">
                {[
                  "A student taps a Click-to-WhatsApp ad and asks about the course.",
                  "The bot shares course options and fees as buttons.",
                  "AI answers a free-text question about batch timings.",
                  "The bot books a demo class and tags the lead “Hot”.",
                  "Next morning, a counsellor sees the full chat and follows up.",
                ].map((t, i) => (
                  <li key={t} className="flex gap-2.5">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#059669] text-[10px] font-bold text-white">{i + 1}</span>
                    {t}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </Page>

      {/* ─────────── 11 COMMERCE, ADS, ANALYTICS ─────────── */}
      <Page n={12} section="Commerce, ads & analytics">
        <div className="flex h-full flex-col gap-4">
          <Kicker>Modules 05–07</Kicker>
          <Title>Sell, advertise and measure — <em>without leaving WhatsApp</em></Title>
          <div className="grid grid-cols-2 gap-5">
            <div className="flex flex-col gap-2.5">
              <Screen src={BRO("food.webp")} alt="Food ordering workspace with live orders" />
              <p className="!m-0 font-heading text-[14px] font-semibold text-heading">Catalogue, orders & food ordering</p>
              <Lead className="text-[11.5px]">
                Products & inventory, a storefront, live orders, outlets and order history in one workspace. Customers browse, add to cart and order inside the
                chat; you accept, fulfil and track.
              </Lead>
            </div>
            <div className="flex flex-col gap-2.5">
              <Screen src={BRO("ads.webp")} alt="Ads Manager for Click-to-WhatsApp ads" />
              <p className="!m-0 font-heading text-[14px] font-semibold text-heading">Click-to-WhatsApp Ads Manager</p>
              <Lead className="text-[11.5px]">
                Connect your Meta ad account, launch ads that open a WhatsApp chat, and see leads, CTR, cost per lead and spend next to the conversations they
                started.
              </Lead>
            </div>
          </div>
          <div className="grid grid-cols-[1fr_260px] items-center gap-5 rounded-2xl border border-line p-4">
            <Screen src={BRO("analytics.webp")} alt="Analytics" />
            <div className="flex flex-col gap-2">
              <p className="!m-0 font-heading text-[14px] font-semibold text-heading">Analytics that answer “is it working?”</p>
              <ul className="!m-0 flex list-none flex-col gap-1.5 !p-0">
                <Check>Delivery, read & reply rates</Check>
                <Check>Messaging charges split by category</Check>
                <Check>Daily Meta limit & quality rating</Check>
                <Check>Team: opened, pending, solved, solved by bot</Check>
              </ul>
            </div>
          </div>
          <div className="grid flex-1 grid-cols-3 gap-3">
            {[["thali", "Restaurants"], ["shopping-couple", "Shoppers"], ["woman-laptop", "Online sellers"]].map(([img, t]) => (
              <div key={t} className="relative overflow-hidden rounded-2xl">
                <img src={STOCK(img)} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgb(0_0_0/0.7)_100%)]" />
                <span className="absolute bottom-3 left-4 font-heading text-[13px] font-semibold text-white">{t}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-[#f8fafc] p-4">
            <Icon icon="fa-solid fa-plug" />
            <p className="!m-0 text-[11.5px] leading-[1.5] text-heading">
              <b>Integrations:</b> Shopify · WooCommerce · custom websites via REST API & webhooks · Meta Cloud API · payment links.
            </p>
          </div>
        </div>
      </Page>

      {/* ─────────── SECURITY & TRUST ─────────── */}
      <Page n={13} section="Security & trust">
        <div className="flex h-full flex-col gap-5">
          <Kicker>Security, compliance & trust</Kicker>
          <Title>Built on official infrastructure — <em>so your number stays healthy</em></Title>
          <div className="grid grid-cols-[1fr_260px] gap-5">
            <div className="grid grid-cols-2 gap-3">
              {[
                ["fa-brands fa-meta", "Official Meta Cloud API", "Messages travel through Meta’s official WhatsApp Business Platform — no unofficial automation tools."],
                ["fa-solid fa-user-check", "Opt-in first", "Campaigns go to customers who chose to hear from you, protecting your quality rating."],
                ["fa-solid fa-file-circle-check", "Approved templates", "Business-initiated messages use Meta-approved templates from one library."],
                ["fa-solid fa-users-gear", "Roles & permissions", "Control who can send campaigns, see contacts, change settings or manage billing."],
                ["fa-solid fa-chart-pie", "Quality & limit tracking", "Watch your quality rating and daily messaging limit before they affect delivery."],
                ["fa-solid fa-lock", "Your data, your business", "Chats and contacts stay in your workspace, with export when you need it."],
              ].map(([i, t, d]) => (
                <div key={t} className="flex flex-col gap-2 rounded-2xl border border-line p-4">
                  <Icon icon={i} size={34} />
                  <p className="!m-0 font-heading text-[13px] font-semibold text-heading">{t}</p>
                  <p className="!m-0 text-[11px] leading-[1.5] text-body">{d}</p>
                </div>
              ))}
            </div>
            <div className="relative overflow-hidden rounded-2xl">
              <img src={STOCK("entrepreneur")} alt="" className="absolute inset-0 h-full w-full object-cover object-[50%_20%]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(0_40_20/0.92)_100%)]" />
              <p className="absolute right-4 bottom-4 left-4 !m-0 font-heading text-[14px] leading-snug font-semibold text-white">“A healthy WhatsApp number is a business asset. We help you protect it.”</p>
            </div>
          </div>
          <div className="rounded-2xl bg-[linear-gradient(135deg,#003d1f,#047857)] p-5 text-white">
            <p className="!m-0 mb-3 font-heading text-[14px] font-semibold">How Meta messaging charges work</p>
            <div className="grid grid-cols-4 gap-3 text-[11px]">
              {[
                ["Marketing", "Offers, launches, re-engagement", "Charged per message"],
                ["Utility", "Orders, bookings, updates", "Free inside an open chat window"],
                ["Authentication", "OTPs & logins", "Charged per message"],
                ["Service", "Replies to customer chats", "Free"],
              ].map(([t, d, c]) => (
                <div key={t} className="flex flex-col gap-1 rounded-xl bg-white/10 p-3">
                  <span className="font-heading text-[13px] font-semibold text-[#6ee7b7]">{t}</span>
                  <span className="text-white/80">{d}</span>
                  <span className="mt-1 font-semibold text-white">{c}</span>
                </div>
              ))}
            </div>
            <p className="!m-0 mt-3 text-[9.5px] text-white/55">Per-message pricing set by Meta from 1 July 2025; rates vary by category and country and are billed separately from plans.</p>
          </div>
          <div className="grid flex-1 grid-cols-3 gap-3">
            {["woman-founder", "man-texting", "doctor-man"].map((img) => (
              <div key={img} className="overflow-hidden rounded-2xl">
                <img src={STOCK(img)} alt="" className="h-full w-full object-cover object-[50%_25%]" />
              </div>
            ))}
          </div>
        </div>
      </Page>

      {/* ─────────── 12 HOW IT WORKS (JOURNEY) ─────────── */}
      <Page n={14} section="How it works">
        <div className="flex h-full flex-col gap-5">
          <Kicker>How AI GreenTick works</Kicker>
          <Title>One connected journey — <em>before, during and after the sale</em></Title>
          <div className="grid grid-cols-3 gap-4">
            {[
              {
                stage: "Before the sale",
                img: "/assets/img/process/journey-01.svg",
                pts: ["Click-to-WhatsApp ads bring leads", "Chatbot answers & qualifies 24/7", "Catalogue shows the right products"],
              },
              {
                stage: "During the purchase",
                img: "/assets/img/process/journey-03.svg",
                pts: ["Cart, order & payment in chat", "Order confirmation & COD verification", "Shipping & delivery updates"],
              },
              {
                stage: "After the sale",
                img: "/assets/img/process/journey-04.svg",
                pts: ["Feedback & reviews", "Re-order and loyalty campaigns", "Support through the shared inbox"],
              },
            ].map((s, i) => (
              <div key={s.stage} className="flex flex-col overflow-hidden rounded-2xl border border-line">
                <div className="bg-[#ecfdf5] p-2">
                  <img src={s.img} alt="" className="block w-full" />
                </div>
                <div className="flex flex-col gap-2 p-4">
                  <span className="font-heading text-[11px] font-semibold text-[#059669]">STAGE {i + 1}</span>
                  <p className="!m-0 font-heading text-[14px] font-semibold text-heading">{s.stage}</p>
                  <ul className="!m-0 flex list-none flex-col gap-1.5 !p-0">
                    {s.pts.map((p) => (
                      <Check key={p}>{p}</Check>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <div className="grid flex-1 grid-cols-3 gap-4">
            {[
              ["man-phone", "Discovery", "Customers find you through ads, your website or a QR code and start a chat."],
              ["shopping-couple", "Purchase", "They browse, order and pay — and get every update on WhatsApp."],
              ["store-owner", "Loyalty", "Thoughtful follow-ups turn one-time buyers into regulars."],
            ].map(([img, t, d]) => (
              <div key={t} className="relative overflow-hidden rounded-2xl">
                <img src={STOCK(img)} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgb(2_44_34/0.9)_100%)]" />
                <div className="absolute right-0 bottom-0 left-0 p-4 text-white">
                  <p className="!m-0 font-heading text-[14px] font-semibold">{t}</p>
                  <p className="!m-0 mt-1 text-[10.5px] leading-snug text-white/80">{d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-2xl bg-[linear-gradient(135deg,#003d1f,#047857)] p-5 text-white">
            <p className="!m-0 mb-3 font-heading text-[14px] font-semibold">Behind the scenes, every message flows through one system</p>
            <div className="flex items-center justify-between gap-2 text-center text-[10.5px]">
              {[
                ["fa-brands fa-meta", "Ad / website / QR"],
                ["fa-brands fa-whatsapp", "Customer messages"],
                ["fa-solid fa-robot", "Chatbot / AI"],
                ["fa-solid fa-inbox", "Assigned agent"],
                ["fa-solid fa-bag-shopping", "Order & payment"],
                ["fa-solid fa-chart-pie", "Analytics & CRM"],
              ].map(([i, t], k, arr) => (
                <div key={t} className="flex flex-1 items-center gap-2">
                  <div className="flex flex-1 flex-col items-center gap-1.5">
                    <span className="flex size-9 items-center justify-center rounded-full bg-white/12 text-[#6ee7b7]">
                      <i className={i} />
                    </span>
                    <span className="text-white/85">{t}</span>
                  </div>
                  {k < arr.length - 1 && <i className="fa-solid fa-arrow-right text-[10px] text-white/40" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Page>

      {/* ─────────── 13 INDUSTRIES ─────────── */}
      <Page n={15} section="Industries">
        <div className="flex h-full flex-col gap-5">
          <Kicker>Built for your industry</Kicker>
          <Title>Ready-made WhatsApp flows <em>for the way you work</em></Title>
          <div className="grid grid-cols-2 gap-4">
            {[
              { img: "classroom", t: "Education & coaching", d: "Course enquiries, demo-class booking, batch updates, fee reminders and admission follow-ups." },
              { img: "doctor-woman", t: "Healthcare & clinics", d: "Appointment booking and reminders, reports, follow-ups and patient enquiries." },
              { img: "food-vendor", t: "Restaurants & food", d: "Menus, table bookings, online orders across outlets and delivery updates." },
              { img: "freelancer", t: "Agencies & IT", d: "Lead capture from ads, client campaigns, qualification bots and team routing." },
              { img: "woman-laptop", t: "D2C & e-commerce", d: "Catalogue, cart recovery, COD confirmation, shipping updates and re-orders." },
              { img: "shopkeeper", t: "Retail & local stores", d: "Back-in-stock alerts, offers, pickup-ready messages and loyalty." },
            ].map((x) => (
              <div key={x.t} className="flex overflow-hidden rounded-2xl border border-line">
                <img src={STOCK(x.img)} alt="" className="h-[200px] w-[150px] shrink-0 object-cover" />
                <div className="flex flex-col justify-center gap-1.5 p-4">
                  <p className="!m-0 font-heading text-[13.5px] font-semibold text-heading">{x.t}</p>
                  <p className="!m-0 text-[11.5px] leading-[1.55] text-body">{x.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-auto flex items-center gap-4 rounded-2xl bg-[#ecfdf5] p-5">
            <Icon icon="fa-solid fa-building" />
            <p className="!m-0 text-[12px] leading-[1.55] text-heading">
              <b>Also used by</b> real estate, travel, salons & fitness, financial services, events and B2B distributors — any business where customers ask
              questions before they buy.
            </p>
          </div>
        </div>
      </Page>

      {/* ─────────── EXAMPLE SCENARIOS ─────────── */}
      <Page n={16} section="Example scenarios">
        <div className="flex h-full flex-col gap-4">
          <Kicker>What it looks like in practice</Kicker>
          <Title>Three businesses, <em>one platform</em></Title>
          <Lead className="max-w-[640px]">Illustrative scenarios based on common AI GreenTick use cases — how a typical business in each industry puts the platform to work.</Lead>
          {[
            { img: "doctor-woman", tag: "Healthcare", t: "A multi-doctor clinic in Pune", before: "The receptionist juggles 150+ calls and WhatsApps a day; no-shows are common.", how: ["Chatbot books appointments by doctor & slot", "Automatic reminders the day before", "Reports and follow-ups shared on WhatsApp"] },
            { img: "classroom", tag: "Education", t: "A coaching institute in Kota", before: "Ad leads arrive at night and go cold before counsellors call back.", how: ["Click-to-WhatsApp ads open an instant course chat", "Bot qualifies leads and books demo classes 24/7", "Counsellors pick up hot leads from the inbox"] },
            { img: "shopping-couple", tag: "D2C & retail", t: "An ethnic-wear brand in Jaipur", before: "Orders confirmed by phone, high COD returns, festive offers sent one by one.", how: ["Catalogue & cart inside WhatsApp", "COD confirmation & shipping updates", "Festive broadcasts to opted-in customers"] },
          ].map((c) => (
            <div key={c.t} className="grid flex-1 grid-cols-[230px_1fr] overflow-hidden rounded-2xl border border-line">
              <div className="relative">
                <img src={STOCK(c.img)} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <span className="absolute top-3 left-3 rounded-full bg-[#059669] px-2.5 py-1 text-[10px] font-bold text-white">{c.tag}</span>
              </div>
              <div className="flex flex-col justify-center gap-2.5 p-5">
                <p className="!m-0 font-heading text-[16px] font-semibold text-heading">{c.t}</p>
                <p className="!m-0 flex gap-2 text-[11.5px] leading-[1.5] text-body">
                  <span className="h-fit shrink-0 rounded bg-[#fef2f2] px-1.5 py-0.5 text-[9.5px] font-bold text-[#dc2626]">BEFORE</span>
                  {c.before}
                </p>
                <div className="flex gap-2">
                  <span className="h-fit shrink-0 rounded bg-[#ecfdf5] px-1.5 py-0.5 text-[9.5px] font-bold text-[#047857]">AFTER</span>
                  <ul className="!m-0 flex list-none flex-col gap-1 !p-0">
                    {c.how.map((h) => (
                      <Check key={h}>{h}</Check>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Page>

      {/* ─────────── 14 WHY ADOPT ─────────── */}
      <Page n={17} section="Why adopt">
        <div className="flex h-full flex-col gap-5">
          <Kicker>Why adopt the WhatsApp Business API</Kicker>
          <Title>What changes when you move to the API <em>with AI GreenTick</em></Title>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["fa-solid fa-bolt", "Faster response, more conversions", "Instant replies and smart routing catch buyers while they are still interested."],
              ["fa-solid fa-indian-rupee-sign", "Lower cost per sale", "Replies to customer-started chats are free under Meta’s pricing; you pay mainly for the templates you send."],
              ["fa-solid fa-users", "A team, not a phone", "Many agents on one official number, with ownership, notes and SLAs."],
              ["fa-solid fa-repeat", "More repeat business", "Timely follow-ups and re-order campaigns bring customers back."],
              ["fa-solid fa-shield-halved", "Trust & compliance", "Official API, opt-in based messaging, approved templates and verification path."],
              ["fa-solid fa-chart-line", "Decisions on data", "See which campaigns, agents and channels actually drive revenue."],
            ].map(([i, t, d]) => (
              <div key={t} className="flex gap-3 rounded-2xl border border-line p-4">
                <Icon icon={i} size={36} />
                <div className="flex flex-col gap-1">
                  <p className="!m-0 font-heading text-[13px] font-semibold text-heading">{t}</p>
                  <p className="!m-0 text-[11px] leading-[1.5] text-body">{d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="overflow-hidden rounded-2xl border border-line">
            <div className="grid grid-cols-[1.1fr_1fr_1fr] bg-[#f8fafc] text-[10px] font-semibold tracking-wider text-subtle uppercase">
              <span className="px-4 py-2.5">Capability</span>
              <span className="px-4 py-2.5">WhatsApp Business App</span>
              <span className="bg-[#ecfdf5] px-4 py-2.5 text-[#047857]">API with AI GreenTick</span>
            </div>
            {[
              ["Users on one number", "Limited linked devices", "Multiple agents & roles"],
              ["Broadcast", "256 contacts/list, saved contacts only", "Opted-in audience at scale"],
              ["Automation", "Basic greeting & away messages", "Chatbot flows + AI replies"],
              ["Integrations", "—", "Shopify, WooCommerce, API, webhooks"],
              ["Analytics", "Basic message stats", "Campaign, revenue & team analytics"],
              ["Green tick path", "—", "Official API + verification guidance"],
            ].map(([a, b, c]) => (
              <div key={a} className="grid grid-cols-[1.1fr_1fr_1fr] border-t border-line text-[11px]">
                <span className="px-4 py-2 font-semibold text-heading">{a}</span>
                <span className="px-4 py-2 text-body">{b}</span>
                <span className="bg-[#f6fef9] px-4 py-2 font-medium text-heading">{c}</span>
              </div>
            ))}
          </div>
          <div className="grid flex-1 grid-cols-3 gap-3">
            {[["kiosk", "Local shops"], ["woman-laptop", "Online sellers"], ["doctor-smile", "Clinics & services"]].map(([img, t]) => (
              <div key={t} className="relative overflow-hidden rounded-2xl">
                <img src={STOCK(img)} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgb(0_0_0/0.7)_100%)]" />
                <span className="absolute bottom-3 left-4 font-heading text-[13px] font-semibold text-white">{t}</span>
              </div>
            ))}
          </div>
          <p className="!m-0 text-[9px] text-subtle">App limits as publicly documented in 2025; Meta may change limits and pricing. Messaging charges are set by Meta and billed separately.</p>
        </div>
      </Page>

      {/* ─────────── 15 WHY AI GREENTICK ─────────── */}
      <Page n={18} section="Why AI GreenTick" dark>
        <div className="absolute -top-20 left-1/3 size-[480px] rounded-full bg-[#10b981]/30 blur-[110px]" />
        <div className="relative flex h-full flex-col gap-5">
          <Kicker dark>What makes us different</Kicker>
          <Title dark>Why businesses <em>choose AI GreenTick</em></Title>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["fa-solid fa-cubes", "Truly all-in-one", "Inbox, campaigns, chatbot, CRM, catalogue, food ordering, ads and analytics in one login — no stitching tools together."],
              ["fa-solid fa-handshake", "Setup done with you", "Guided onboarding, verification help and number migration, with no separate setup-assistance fee."],
              ["fa-solid fa-industry", "Industry-ready", "Pre-built flows for education, healthcare, restaurants, agencies, D2C and retail."],
              ["fa-solid fa-wand-magic-sparkles", "AI built in", "AI replies, AI credits and smart automation — not a costly add-on."],
              ["fa-solid fa-mobile-screen", "Desktop + mobile app", "Run campaigns and reply to customers from anywhere on iOS and Android."],
              ["fa-solid fa-indian-rupee-sign", "Transparent, India-first pricing", "Plans in ₹ from ₹1,500/month, a prepaid wallet and clear Meta charge breakdowns."],
              ["fa-solid fa-heart-pulse", "Health at a glance", "System health, quality rating and daily-limit tracking so campaigns never stall."],
              ["fa-solid fa-headset", "Support when you need it", "A team that understands WhatsApp API — help with templates, flows and campaigns."],
            ].map(([i, t, d]) => (
              <div key={t} className="flex gap-3 rounded-2xl border border-white/15 bg-white/8 p-5">
                <Icon icon={i} tone="white" size={40} />
                <div className="flex flex-col gap-1">
                  <p className="!m-0 font-heading text-[14px] font-semibold text-white">{t}</p>
                  <p className="!m-0 text-[11.5px] leading-[1.6] text-white/75">{d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="grid flex-1 grid-cols-3 gap-3">
            {["shop-phone", "woman-founder", "food-vendor"].map((img) => (
              <div key={img} className="overflow-hidden rounded-2xl border border-white/15">
                <img src={STOCK(img)} alt="" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-[1fr_200px] items-center gap-5 overflow-hidden rounded-2xl bg-white p-5 text-heading">
            <div>
              <p className="!m-0 font-heading text-[18px] leading-snug font-semibold">“You focus on your business. We’ll help you get comfortable with the platform.”</p>
              <p className="!m-0 mt-2 text-[11px] text-subtle">— The AI GreenTick onboarding promise</p>
            </div>
            <img src={STOCK("office-meeting")} alt="" className="-my-5 -mr-5 ml-auto h-[150px] w-[220px] object-cover" />
          </div>
        </div>
      </Page>

      {/* ─────────── FIRST 30 DAYS ─────────── */}
      <Page n={19} section="Getting started">
        <div className="flex h-full flex-col gap-5">
          <Kicker>Your first 30 days</Kicker>
          <Title>From sign-up to a WhatsApp channel <em>that sells</em></Title>
          <div className="relative h-[220px] overflow-hidden rounded-2xl">
            <img src={STOCK("team-standup")} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(0_92_43/0.92)_0%,rgb(0_92_43/0.5)_55%,transparent_100%)]" />
            <div className="relative flex h-full max-w-[360px] flex-col justify-center gap-2 p-6 text-white">
              <p className="!m-0 font-heading text-[20px] leading-snug font-semibold">A guided rollout, not a DIY project</p>
              <p className="!m-0 text-[11.5px] leading-[1.55] text-white/80">Our team works with you through setup, your first campaign and your first chatbot.</p>
            </div>
          </div>
          <div className="relative flex flex-1 flex-col justify-between gap-3">
            <span className="absolute top-6 bottom-6 left-[27px] w-0.5 bg-[linear-gradient(#10b981,#d1fae5)]" />
            {[
              ["Day 1–2", "Account & number", "Sign up, connect your business and number, start Meta verification. Import contacts.", "fa-solid fa-user-plus"],
              ["Day 3–7", "Inbox live", "Invite your team, set roles, canned replies and assignment rules. Answer customers from one inbox.", "fa-solid fa-inbox"],
              ["Week 2", "First chatbot", "Launch a welcome flow and FAQ bot; hand over to agents for complex questions.", "fa-solid fa-robot"],
              ["Week 3", "First campaign", "Get templates approved, segment your audience and send your first broadcast.", "fa-solid fa-bullhorn"],
              ["Week 4", "Measure & scale", "Review delivery, replies and team performance; add catalogue, ads or integrations.", "fa-solid fa-chart-line"],
            ].map(([w, t, d, i]) => (
              <div key={w} className="relative flex gap-4">
                <span className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#059669] text-[18px] text-white shadow-[0_0_0_6px_white]">
                  <i className={i} />
                </span>
                <div className="flex flex-1 flex-col gap-1 rounded-2xl border border-line p-4">
                  <span className="font-heading text-[10.5px] font-semibold tracking-wider text-[#059669] uppercase">{w}</span>
                  <p className="!m-0 font-heading text-[14px] font-semibold text-heading">{t}</p>
                  <p className="!m-0 text-[11.5px] leading-[1.5] text-body">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Page>

      {/* ─────────── 16 PLANS + CTA ─────────── */}
      <Page n={20} section="Plans & getting started">
        <div className="flex h-full flex-col gap-5">
          <Kicker>Plans</Kicker>
          <Title>Simple plans <em>that grow with you</em></Title>
          <div className="grid grid-cols-4 gap-3">
            {[
              { n: "Basic", p: "₹1,500", f: "Getting started", pts: ["WhatsApp API access", "Inbox & contacts", "Campaigns & broadcasts", "Automation basics"] },
              { n: "Pro", p: "₹3,200", f: "Ready to grow", pts: ["Everything in Basic", "Advanced campaigns", "Team collaboration", "Engagement insights"] },
              { n: "Premium", p: "₹9,100", f: "Scaling engagement", pts: ["Everything in Pro", "Advanced chatbot flows", "AI-powered replies", "Enhanced analytics"], hot: true },
              { n: "Unlimited", p: "₹45,000", f: "High volume", pts: ["Everything in Premium", "Higher limits", "Advanced integrations", "Priority support"] },
            ].map((x) => (
              <div key={x.n} className={`flex flex-col gap-3 rounded-2xl p-4 ${x.hot ? "bg-[#005c2b] text-white" : "border border-line bg-white"}`}>
                <div className="flex items-center justify-between">
                  <span className={`font-heading text-[14px] font-semibold ${x.hot ? "text-white" : "text-heading"}`}>{x.n}</span>
                  {x.hot && <span className="rounded-full bg-[#10b981] px-2 py-0.5 text-[8.5px] font-bold">POPULAR</span>}
                </div>
                <div>
                  <span className={`font-heading text-[22px] font-bold ${x.hot ? "text-[#6ee7b7]" : "text-[#059669]"}`}>{x.p}</span>
                  <span className={`text-[10px] ${x.hot ? "text-white/60" : "text-subtle"}`}> /month</span>
                  <p className={`!m-0 text-[10px] ${x.hot ? "text-white/60" : "text-subtle"}`}>{x.f}</p>
                </div>
                <ul className="!m-0 flex list-none flex-col gap-1.5 !p-0">
                  {x.pts.map((p) => (
                    <li key={p} className={`flex gap-1.5 text-[10.5px] leading-snug ${x.hot ? "text-white/85" : "text-heading"}`}>
                      <i className={`fa-solid fa-check mt-[2px] text-[9px] ${x.hot ? "text-[#6ee7b7]" : "text-[#059669]"}`} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="!m-0 text-[9.5px] text-subtle">
            Reference prices from aigreentick.com; may be revised. Taxes and Meta messaging charges are additional. Yearly pricing available on request. Photography: Unsplash.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["Do I need a new phone number?", "You can use a new number or migrate an eligible existing one. Our team guides you through either path."],
              ["What are Meta messaging charges?", "Meta charges per delivered template message by category. Replies to customer-started chats are free. Charges are shown in your wallet."],
              ["Can my team use it together?", "Yes — multiple agents share one official number, with roles, assignment and notes."],
              ["How long does setup take?", "Most businesses can start once Meta approves the number and business details; our team helps you get there faster."],
            ].map(([q, a]) => (
              <div key={q} className="rounded-2xl border border-line p-4">
                <p className="!m-0 flex items-start gap-2 font-heading text-[12.5px] font-semibold text-heading">
                  <i className="fa-solid fa-circle-question mt-[2px] text-[#059669]" /> {q}
                </p>
                <p className="!m-0 mt-1.5 pl-5 text-[11px] leading-[1.55] text-body">{a}</p>
              </div>
            ))}
          </div>
          <div className="relative mt-auto overflow-hidden rounded-3xl bg-[#005c2b] p-8 text-white">
            <img src={STOCK("woman-tablet")} alt="" className="absolute inset-0 h-full w-full object-cover object-[30%_40%] opacity-30" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#005c2b_35%,rgb(0_92_43/0.6)_100%)]" />
            <div className="relative grid grid-cols-[1fr_220px] items-center gap-6">
              <div className="flex flex-col gap-3">
                <img src={LOGO_WHITE} alt="AI GreenTick" className="h-12 w-auto self-start" />
                <p className="!m-0 font-heading text-[28px] leading-[1.1] font-bold tracking-[-0.03em]">Ready to turn chats into customers?</p>
                <p className="!m-0 text-[12.5px] leading-[1.55] text-white/75">Start a free trial or book a 20-minute demo — we’ll show AI GreenTick working on your own use case.</p>
                <div className="mt-1 flex flex-wrap gap-2.5">
                  <span className="rounded-xl bg-white px-4 py-2.5 text-[12px] font-semibold text-[#047857]">Start free trial →</span>
                  <span className="rounded-xl border border-white/30 px-4 py-2.5 text-[12px] font-semibold">Book a demo</span>
                </div>
              </div>
              <div className="flex flex-col gap-2.5 rounded-2xl bg-white/10 p-4 text-[11.5px]">
                <span className="flex items-center gap-2">
                  <i className="fa-solid fa-globe text-[#6ee7b7]" /> aigreentick.com
                </span>
                <span className="flex items-center gap-2">
                  <i className="fa-solid fa-envelope text-[#6ee7b7]" /> contact@aigreentick.com
                </span>
                <span className="flex items-center gap-2">
                  <i className="fa-solid fa-calendar-check text-[#6ee7b7]" /> aigreentick.com/book-a-demo
                </span>
              </div>
            </div>
          </div>
        </div>
      </Page>
    </div>
  );
}
