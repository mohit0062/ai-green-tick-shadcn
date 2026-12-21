import Link from "next/link";
import { Container, Eyebrow, SiteImage } from "@/components/site";
import { cn } from "@/lib/utils";
import { PhotoPops } from "@/components/product/motion/photo-pops";
import { SetupProgress } from "@/components/product/motion/setup-progress";

const H2 = "!m-0 font-heading text-[32px] leading-[1.12] font-bold tracking-[-0.03em] text-balance text-heading sm:text-[40px] lg:text-[46px]";
const LEAD = "!m-0 text-base leading-relaxed text-body sm:text-[17px]";

/** "Your customers use WhatsApp every day" */
export function OpportunitySection() {
  return (
    <section id="opportunity" className="py-20 lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div className="flex flex-col items-start gap-5">
          <Eyebrow icon="fa-brands fa-whatsapp">Your business. On WhatsApp.</Eyebrow>
          <h2 className={H2}>Your customers use WhatsApp every day. Make it part of your business strategy.</h2>
          <p className={LEAD}>
            WhatsApp has become more than a place for personal conversations. Customers use it to discover businesses, ask questions, enquire about
            products, receive updates and stay connected with brands.
          </p>
          <PhotoPops
            className="mt-2"
            ratio="aspect-[5/4]"
            src="/assets/img/products/sec-opportunity.webp"
            alt="Commuter on a Mumbai local train smiling at messages on her phone"
            pops={[
              { icon: "fa-solid fa-magnifying-glass", tone: "blue", title: "Discover", body: "Aarna Fashion shared a catalogue" },
              { icon: "fa-solid fa-comment-dots", title: "Enquire", body: "“Is this kurta available in M?”" },
              { icon: "fa-solid fa-bell", tone: "amber", title: "Get updates", body: "Your order ships tomorrow 📦" },
            ]}
          />
        </div>

        <div className="relative flex flex-col gap-5">
          <div className="flex gap-5 rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#fff4e5] text-xl text-[#f97316]">
              <i className="fa-solid fa-comments" aria-hidden />
            </span>
            <div className="flex flex-col gap-3">
              <p className="!m-0 font-heading text-xs font-bold tracking-wider text-[#f97316] uppercase">The opportunity</p>
              <p className="!m-0 leading-relaxed text-heading">
                For businesses, this creates an opportunity to bring customer communication onto a channel people already know and use.
              </p>
              <p className="!m-0 leading-relaxed text-body">
                But as your business grows, relying entirely on individual conversations and manual messaging can become limiting.
              </p>
            </div>
          </div>

          <span aria-hidden className="mx-auto flex size-10 items-center justify-center rounded-full border border-line bg-white text-teal shadow-card">
            <i className="fa-solid fa-arrow-down" />
          </span>

          <div className="relative flex gap-5 overflow-hidden rounded-2xl bg-[linear-gradient(135deg,var(--color-brand)_0%,var(--color-brand-dark)_55%,var(--color-ink)_100%)] p-6 text-white shadow-[0_30px_60px_-25px_rgb(5_150_105/0.6)] sm:p-8">
            <span aria-hidden className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-action/25 blur-3xl" />
            <span className="relative flex size-12 shrink-0 items-center justify-center rounded-2xl bg-action text-xl text-brand">
              <i className="fa-solid fa-plug" aria-hidden />
            </span>
            <div className="relative flex flex-col gap-3">
              <p className="!m-0 font-heading text-xs font-bold tracking-wider text-action uppercase">The platform</p>
              <p className="!m-0 leading-relaxed text-white">
                The WhatsApp Business Platform gives businesses official messaging infrastructure that connects with business software, supports
                communication at scale and enables more structured customer interactions.
              </p>
              <p className="!m-0 flex items-center gap-2 font-semibold text-white">
                <i className="fa-solid fa-circle-check text-action" aria-hidden />
                With AI GreenTick, you have a platform to get started and build on that foundation.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

const SETUP = [
  {
    icon: "fa-solid fa-user-plus",
    tone: "bg-[#e8f8ef] text-[#16a34a]",
    title: "Set up independently",
    text: "Want to take control of your onboarding? Create your AI GreenTick account and follow the setup process to connect your WhatsApp Business account.",
  },
  {
    icon: "fa-solid fa-headset",
    tone: "bg-[#eaf3ff] text-[#2563eb]",
    title: "Get guided setup assistance",
    text: "Prefer someone to walk you through the process? Our team can assist with account creation, number verification and onboarding.",
  },
  {
    icon: "fa-solid fa-right-left",
    tone: "bg-[#f1edff] text-[#7c3aed]",
    title: "Switch from another provider",
    text: "Already on another WhatsApp Business API platform? Our team can help migrate your existing number, subject to WhatsApp migration requirements.",
  },
  {
    icon: "fa-solid fa-hand-holding-heart",
    tone: "bg-[#ffeef4] text-[#db2777]",
    title: "No separate setup fees",
    text: "Get assistance with the setup and migration process without paying an additional service fee specifically for this support.",
  },
];

/** "Getting started should be the easiest part" */
export function SetupSection() {
  return (
    <section id="setup" className="relative overflow-hidden bg-mint-soft py-20 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute -top-32 left-1/2 size-[520px] -translate-x-1/2 rounded-full bg-action/10 blur-3xl" />
      <Container className="relative flex flex-col gap-12">
        <div className="mx-auto flex max-w-[820px] flex-col items-center gap-5 text-center">
          <Eyebrow icon="fa-solid fa-bolt">WhatsApp Business API, without the setup headache</Eyebrow>
          <h2 className={H2}>Getting started should be the easiest part of your WhatsApp journey.</h2>
          <p className={LEAD}>
            Choosing a WhatsApp Business API provider shouldn&apos;t mean spending days figuring out account setup, number verification and migration.
            Get started independently or with help from a team that understands the process.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SETUP.map((c) => (
            <div
              key={c.title}
              className="group flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 text-left shadow-card transition-all duration-300 hover:border-teal/40 hover:shadow-card-hover"
            >
              <span className={cn("flex size-12 items-center justify-center rounded-2xl text-xl transition-transform group-hover:scale-110", c.tone)}>
                <i className={c.icon} aria-hidden />
              </span>
              <h3 className="!m-0 font-heading text-lg leading-snug font-bold text-heading">{c.title}</h3>
              <p className="!m-0 text-[15px] leading-relaxed text-body">{c.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

const STEPS = [
  { icon: "fa-solid fa-user-plus", title: "Create your AI GreenTick account", text: "Sign up and begin your WhatsApp Business API onboarding." },
  {
    icon: "fa-solid fa-link",
    title: "Connect your business",
    text: "Follow the setup flow to connect your business details and phone number through the WhatsApp Business Platform.",
  },
  { icon: "fa-solid fa-shield-check", title: "Complete verification", text: "Complete the applicable Meta business and phone number verification." },
  { icon: "fa-solid fa-circle-check", title: "Get connected", text: "Once approvals are done, access your WhatsApp Business API connection in AI GreenTick." },
];

/** "Go from sign-up to WhatsApp Business API with confidence" */
export function OnboardingSection() {
  return (
    <section id="onboarding" className="relative overflow-hidden py-20 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-2/3 bg-[linear-gradient(180deg,var(--color-mint-soft),#fff)]" />
      <Container className="flex flex-col gap-14">
        <div className="mx-auto flex max-w-[760px] flex-col items-center gap-5 text-center">
          <Eyebrow icon="fa-solid fa-route" className="max-w-full whitespace-normal">
            Simple onboarding. Flexible setup.
          </Eyebrow>
          <h2 className={H2}>Go from sign-up to WhatsApp Business API with confidence.</h2>
        </div>

        <SetupProgress steps={STEPS} doneLabel="WhatsApp Business API connected" />

      </Container>
    </section>
  );
}

const BENEFITS = [
  { icon: "fa-solid fa-comments", tone: "bg-[#e8f8ef] text-[#16a34a]", title: "Communicate at scale", text: "Go beyond individual manual messages. Reach customers through official business messaging infrastructure and connected software." },
  { icon: "fa-solid fa-diagram-project", tone: "bg-[#eaf3ff] text-[#2563eb]", title: "Build connected customer experiences", text: "Bring WhatsApp into your existing business processes and create more organised ways to communicate with customers." },
  { icon: "fa-solid fa-file-lines", tone: "bg-[#f1edff] text-[#7c3aed]", title: "Support business messaging workflows", text: "Use approved message templates for notifications, updates and promotional communication." },
  { icon: "fa-solid fa-plug", tone: "bg-[#fff4e5] text-[#f97316]", title: "Connect with business tools", text: "Integrate WhatsApp with compatible platforms and software to bring customer communication closer to your operations." },
  { icon: "fa-solid fa-chart-line", tone: "bg-[#ffeef4] text-[#db2777]", title: "Create opportunities for growth", text: "Make WhatsApp part of your wider marketing, sales and customer support strategy." },
];

/** "Give your business more room to communicate and grow" */
export function BenefitsSection() {
  return (
    <section id="benefits" className="bg-soft py-20 lg:py-28">
      <Container className="flex flex-col gap-12">
        <div className="mx-auto flex max-w-[780px] flex-col items-center gap-5 text-center">
          <Eyebrow icon="fa-brands fa-whatsapp">Beyond everyday WhatsApp messaging</Eyebrow>
          <h2 className={H2}>Give your business more room to communicate and grow</h2>
          <p className="!m-0 text-base leading-relaxed text-body sm:text-[17px]">
            The regular WhatsApp Business App is built for everyday customer conversations. As your customer base grows, you need more flexibility,
            integrations and structured messaging.
          </p>
          <p className="!m-0 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-4 py-2 text-sm font-semibold text-teal shadow-card">
            <i className="fa-solid fa-circle-check text-brand" aria-hidden />
            That&apos;s where the WhatsApp Business API comes in.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {BENEFITS.map((b, i) => (
            <div
              key={b.title}
              className={cn(
                "flex flex-col gap-3 rounded-2xl border border-line bg-white p-6 text-left shadow-card transition-colors hover:border-brand/40",
                i < 3 ? "lg:col-span-2" : "lg:col-span-3",
              )}
            >
              <span className={cn("flex size-11 items-center justify-center rounded-xl text-lg", b.tone)}>
                <i className={b.icon} aria-hidden />
              </span>
              <h3 className="!m-0 font-heading text-lg leading-snug font-semibold text-heading">{b.title}</h3>
              <p className="!m-0 text-[15px] leading-relaxed text-body">{b.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

const TOOLS = [
  { icon: "fa-solid fa-bullhorn", tone: "bg-[#e8f8ef] text-[#16a34a]", title: "Campaigns & broadcasts", text: "Plan promotions, announce new products and share business updates with your audience.", href: "/product/campaigns", img: "/assets/img/dashboard/campaign-overview.webp", w: 1412, h: 796 },
  { icon: "fa-solid fa-inbox", tone: "bg-[#eaf3ff] text-[#2563eb]", title: "Shared team inbox", text: "Bring customer conversations into one workspace your whole team can manage.", href: "/product/inbox", img: "/assets/img/dashboard/inbox-overview.webp", w: 1668, h: 836 },
  { icon: "fa-solid fa-robot", tone: "bg-[#f1edff] text-[#7c3aed]", title: "Chatbot & flow builder", text: "Automate repetitive conversations and guide customers through defined journeys.", href: "/product/chatbot", img: "/assets/img/dashboard/chatbot-triggers.webp", w: 1412, h: 806 },
  { icon: "fa-solid fa-address-book", tone: "bg-[#fff4e5] text-[#f97316]", title: "Contacts & CRM", text: "Organise customer information and manage contacts in a structured way.", img: "/assets/img/dashboard/inbox-step-4.webp", w: 1650, h: 990 },
  { icon: "fa-solid fa-bag-shopping", tone: "bg-[#ffeef4] text-[#db2777]", title: "Catalogue & commerce", text: "Bring product discovery and orders into your WhatsApp customer journey.", img: "/assets/img/dashboard/catalogue-orders.webp", w: 1412, h: 806 },
];

/** "Your WhatsApp API is just the beginning" */
export function ToolsSection() {
  return (
    <section id="products" className="py-20 lg:py-28">
      <Container className="flex flex-col gap-12">
        <div className="mx-auto flex max-w-[780px] flex-col items-center gap-5 text-center">
          <Eyebrow icon="fa-solid fa-layer-group">The AI GreenTick messaging ecosystem</Eyebrow>
          <h2 className={H2}>Your WhatsApp API is just the beginning</h2>
          <p className="!m-0 text-base leading-relaxed text-body sm:text-[17px]">
            Connecting to WhatsApp is the foundation. What you build on top of it transforms how your business talks to customers.
          </p>
          <p className="!m-0 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-4 py-2 text-sm font-semibold text-teal shadow-card">
            <i className="fa-solid fa-circle-check text-brand" aria-hidden />
            AI GreenTick tools that work alongside your WhatsApp Business API.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {TOOLS.map((t, i) => {
            const body = (
              <>
                <div className="flex flex-col gap-3 p-6">
                  <span className={cn("flex size-11 items-center justify-center rounded-xl text-lg", t.tone)}>
                    <i className={t.icon} aria-hidden />
                  </span>
                  <h3 className="!m-0 flex items-center gap-2 font-heading text-lg leading-snug font-semibold text-heading">
                    {t.title}
                    {t.href && <i className="fa-solid fa-arrow-right text-xs text-brand transition-transform group-hover:translate-x-1" aria-hidden />}
                  </h3>
                  <p className="!m-0 text-[15px] leading-relaxed text-body">{t.text}</p>
                </div>
                <div className="mt-auto h-[200px] overflow-hidden bg-soft pt-5 pl-6">
                  <SiteImage
                    src={t.img}
                    alt={`${t.title} in the AI GreenTick dashboard`}
                    width={t.w}
                    height={t.h}
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="!m-0 block h-auto w-[160%] max-w-none rounded-tl-xl border-t border-l border-line shadow-card"
                  />
                </div>
              </>
            );
            const cls = cn(
              "group flex flex-col overflow-hidden rounded-2xl border border-line bg-white text-left shadow-card transition-colors hover:border-brand/40",
              i < 3 ? "lg:col-span-2" : "lg:col-span-3",
            );
            return t.href ? (
              <Link key={t.title} href={t.href} className={cls}>
                {body}
              </Link>
            ) : (
              <div key={t.title} className={cls}>
                {body}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
