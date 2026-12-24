import Link from "next/link";
import { Container, Eyebrow, SiteImage } from "@/components/site";
import { cn } from "@/lib/utils";
import { PhotoVisual } from "@/components/product/photo-visual";
import { ChatDemo } from "@/components/product/motion/chat-demo";
import { FlowBuilder } from "@/components/product/motion/flow-builder";
import type {
  ChatbotBuilder,
  ChatbotResponses,
  ChatbotTriggers,
  ChatbotUseCases,
} from "@/cms/sections/product-chatbot";

const H2 =
  "!m-0 font-heading text-[32px] leading-[1.12] font-bold tracking-[-0.03em] text-balance text-heading sm:text-[40px] lg:text-[46px]";

function BrowserFrame({
  src,
  alt,
  width,
  height,
  url,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  url: string;
}) {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[40px] bg-[linear-gradient(135deg,rgb(16_185_129/0.22),transparent_70%)] blur-2xl"
      />
      <div className="overflow-hidden rounded-[18px] border border-line bg-white shadow-[0_40px_80px_-30px_rgb(5_150_105/0.45)]">
        <div className="flex items-center gap-3 border-b border-line bg-soft px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="mx-auto flex items-center gap-1.5 rounded-md border border-line bg-white px-3 py-0.5 text-[11px] text-subtle">
            <i className="fa-solid fa-lock text-[9px] text-teal" aria-hidden />
            {url}
          </span>
        </div>
        <SiteImage
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(min-width: 1024px) 700px, 100vw"
          className="!m-0 block h-auto w-full"
        />
      </div>
    </div>
  );
}

const BUILDER_LOOK = [
  { icon: "fa-solid fa-hand-pointer", tone: "bg-[#e8f8ef] text-[#16a34a]" },
  { icon: "fa-solid fa-cubes", tone: "bg-[#eaf3ff] text-[#2563eb]" },
  { icon: "fa-solid fa-code-branch", tone: "bg-[#f1edff] text-[#7c3aed]" },
  { icon: "fa-solid fa-list-ol", tone: "bg-[#fff4e5] text-[#f97316]" },
];

/** "Build customer journeys with the visual Flow Builder" */
export function BuilderSection({ d }: { d: ChatbotBuilder }) {
  return (
    <section id="builder" className="py-20 lg:py-28">
      <Container className="flex flex-col gap-12">
        <div className="mx-auto flex max-w-[780px] flex-col items-center gap-5 text-center">
          {d.eyebrow && <Eyebrow icon="fa-solid fa-diagram-project">{d.eyebrow}</Eyebrow>}
          <h2 className={H2}>{d.title}</h2>
          {d.text && (
            <p className="!m-0 text-base leading-relaxed text-body sm:text-[17px]">{d.text}</p>
          )}
        </div>
        <FlowBuilder />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {d.items.map((b, i) => (
            <div
              key={i}
              className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 text-left shadow-card"
            >
              <span
                className={cn(
                  "flex size-12 items-center justify-center rounded-2xl text-xl",
                  BUILDER_LOOK[i % BUILDER_LOOK.length].tone,
                )}
              >
                <i className={BUILDER_LOOK[i % BUILDER_LOOK.length].icon} aria-hidden />
              </span>
              <h3 className="!m-0 font-heading text-lg leading-snug font-bold text-heading">
                {b.title}
              </h3>
              <p className="!m-0 text-[15px] leading-relaxed text-body">
                {b.text}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** "Combine interactive messages with AI responses" */
export function ResponsesSection({ d }: { d: ChatbotResponses }) {
  return (
    <section
      id="responses"
      className="relative overflow-hidden bg-mint-soft py-20 lg:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -bottom-32 size-[460px] rounded-full bg-action/15 blur-3xl"
      />
      <Container className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* phone */}
        <div className="order-2 flex justify-center lg:order-1">
          <ChatDemo
            name="GreenMart Support"
            status="Chatbot · online"
            messages={[
              { from: "bot", text: "Hi! 👋 How can I help with your order?", buttons: ["Track my order", "Ask a question"] },
              { from: "user", text: "Track my order" },
              { from: "bot", text: "Sure — please share your order number." },
              { from: "user", text: "GM-48213. Also, can I change the delivery address?" },
              { from: "bot", tag: "AI reply", text: "Order GM-48213 ships tomorrow 📦 Yes, you can change the address before dispatch — shall I connect you to our team?" },
            ]}
          />
        </div>

        <div className="order-1 flex min-w-0 flex-col items-start gap-5 text-left lg:order-2">
          {d.eyebrow && <Eyebrow icon="fa-solid fa-wand-magic-sparkles">{d.eyebrow}</Eyebrow>}
          <h2 className={H2}>{d.title}</h2>
          {d.text && (
            <p className="!m-0 text-base leading-relaxed text-body sm:text-[17px]">{d.text}</p>
          )}
          <div className="mt-2 grid w-full gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-2 rounded-2xl border border-line bg-white p-5 shadow-card">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#e8f8ef] text-[#16a34a]">
                <i className="fa-solid fa-list-check" aria-hidden />
              </span>
              <h3 className="!m-0 font-heading text-base font-bold text-heading">
                {d.cardTitle}
              </h3>
              <p className="!m-0 text-sm leading-relaxed text-body">
                {d.cardText}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

const TRIGGER_LOOK = [
  { icon: "fa-solid fa-key", tone: "bg-[#fff4e5] text-[#f97316]" },
  { icon: "fa-solid fa-message", tone: "bg-[#eaf3ff] text-[#2563eb]" },
  { icon: "fa-solid fa-bullhorn", tone: "bg-[#ffeef4] text-[#db2777]" },
];

/** "Choose what starts a chatbot conversation" */
export function TriggersSection({ d }: { d: ChatbotTriggers }) {
  return (
    <section id="triggers" className="py-20 lg:py-28">
      <Container className="flex flex-col gap-12">
        <div className="mx-auto flex max-w-[760px] flex-col items-center gap-5 text-center">
          {d.eyebrow && <Eyebrow icon="fa-solid fa-bolt">{d.eyebrow}</Eyebrow>}
          <h2 className={H2}>{d.title}</h2>
          {d.text && (
            <p className="!m-0 text-base leading-relaxed text-body sm:text-[17px]">{d.text}</p>
          )}
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <ol className="!m-0 flex min-w-0 flex-col gap-3 !p-0">
            {d.items.map((t, i) => (
              <li
                key={i}
                className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5 text-left shadow-card"
              >
                <span
                  className={cn(
                    "flex size-12 shrink-0 items-center justify-center rounded-2xl text-lg",
                    TRIGGER_LOOK[i % TRIGGER_LOOK.length].tone,
                  )}
                >
                  <i className={TRIGGER_LOOK[i % TRIGGER_LOOK.length].icon} aria-hidden />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="!m-0 font-heading text-lg font-bold text-heading">
                    {t.title}
                  </h3>
                  <p className="!m-0 text-[15px] leading-relaxed text-body">
                    {t.text}
                  </p>
                </div>
              </li>
            ))}
            {/* flow: trigger -> bot -> agent */}
            <li className="mt-2 flex flex-wrap items-center justify-center gap-2 rounded-2xl bg-soft p-4 text-xs font-semibold text-heading sm:text-sm">
              <span className="rounded-full bg-white px-3 py-1.5 shadow-card">
                {d.flowOne}
              </span>
              <i className="fa-solid fa-arrow-right text-teal" aria-hidden />
              <span className="rounded-full bg-white px-3 py-1.5 shadow-card">
                {d.flowTwo}
              </span>
              <i className="fa-solid fa-arrow-right text-teal" aria-hidden />
              <span className="rounded-full bg-brand px-3 py-1.5 text-white!">
                {d.flowThree}
              </span>
            </li>
          </ol>
          <div className="min-w-0">
            <BrowserFrame
              src={d.image}
              alt={d.imageAlt}
              width={1412}
              height={806}
              url="app.aigreentick.com/chatbot/create"
            />
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 rounded-2xl bg-[linear-gradient(135deg,var(--color-brand),var(--color-brand-dark))] p-6 text-center sm:flex-row sm:text-left lg:px-8">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-action text-xl text-brand">
            <i className="fa-solid fa-headset" aria-hidden />
          </span>
          <p className="!m-0 leading-relaxed text-white/90">
            <span className="font-bold text-white">
              {d.handoverLead}
            </span>{" "}
            {d.handoverText}{" "}
            <Link
              href={d.handoverLinkHref || "/product/inbox"}
              className="font-semibold text-action! underline underline-offset-4"
            >
              {d.handoverLinkText}
            </Link>
            .
          </p>
        </div>
      </Container>
    </section>
  );
}

const USE_CASE_LOOK = [
  { icon: "fa-solid fa-user-plus", tone: "bg-[#e8f8ef] text-[#16a34a]", dot: "bg-[#16a34a]" },
  { icon: "fa-solid fa-bag-shopping", tone: "bg-[#eaf3ff] text-[#2563eb]", dot: "bg-[#2563eb]" },
  { icon: "fa-solid fa-headset", tone: "bg-[#f1edff] text-[#7c3aed]", dot: "bg-[#7c3aed]" },
  { icon: "fa-solid fa-calendar-check", tone: "bg-[#fff4e5] text-[#f97316]", dot: "bg-[#f97316]" },
];

/** "WhatsApp chatbot use cases" */
export function UseCasesSection({ d }: { d: ChatbotUseCases }) {
  return (
    <section id="use-cases" className="bg-soft py-20 lg:py-28">
      <Container className="flex flex-col gap-12">
        <div className="mx-auto flex max-w-[760px] flex-col items-center gap-5 text-center">
          {d.eyebrow && <Eyebrow icon="fa-solid fa-lightbulb">{d.eyebrow}</Eyebrow>}
          <h2 className={H2}>{d.title}</h2>
          {d.text && (
            <p className="!m-0 text-base leading-relaxed text-body sm:text-[17px]">{d.text}</p>
          )}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {d.items.map((u, ui) => {
            const look = USE_CASE_LOOK[ui % USE_CASE_LOOK.length];
            return (
            <article
              key={ui}
              className="flex flex-col gap-4 overflow-hidden rounded-2xl border border-line bg-white p-3 pb-6 text-left shadow-card transition-all duration-300 hover:shadow-card-hover"
            >
              <PhotoVisual src={u.image} alt={u.alt} chip={u.chip} chipIcon={look.icon} />
              <h3 className="!m-0 flex items-center gap-3 px-3 pt-1 font-heading text-lg leading-snug font-bold text-heading">
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-xl text-base",
                    look.tone,
                  )}
                >
                  <i className={look.icon} aria-hidden />
                </span>
                {u.title}
              </h3>
              <p className="!m-0 px-3 text-[15px] leading-relaxed text-body">
                {u.text}
              </p>
              <div className="mx-3 mt-auto border-t border-line pt-4">
                <ol
                  aria-label="Example workflow"
                  className="!m-0 flex flex-col gap-2.5 !p-0"
                >
                  {u.steps.map((st, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 text-sm font-medium text-heading"
                    >
                      <span
                        className={cn(
                          "flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white",
                          look.dot,
                        )}
                      >
                        {i + 1}
                      </span>
                      {st.text}
                    </li>
                  ))}
                </ol>
              </div>
            </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
