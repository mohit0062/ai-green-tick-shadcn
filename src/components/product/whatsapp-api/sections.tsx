import Link from "next/link";
import { Container, Eyebrow, SiteImage } from "@/components/site";
import { cn } from "@/lib/utils";
import { PhotoPops } from "@/components/product/motion/photo-pops";
import { SetupProgress } from "@/components/product/motion/setup-progress";
import type {
  WapiBenefits,
  WapiOnboarding,
  WapiOpportunity,
  WapiSetup,
  WapiTools,
} from "@/cms/sections/product-whatsapp-api";

const H2 = "!m-0 font-heading text-[32px] leading-[1.12] font-bold tracking-[-0.03em] text-balance text-heading sm:text-[40px] lg:text-[46px]";
const LEAD = "!m-0 text-base leading-relaxed text-body sm:text-[17px]";

const POP_LOOK = [
  { icon: "fa-solid fa-magnifying-glass", tone: "blue" as const },
  { icon: "fa-solid fa-comment-dots", tone: undefined },
  { icon: "fa-solid fa-bell", tone: "amber" as const },
];

/** "Your customers use WhatsApp every day" */
export function OpportunitySection({ d }: { d: WapiOpportunity }) {
  return (
    <section id="opportunity" className="py-20 lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div className="flex flex-col items-start gap-5">
          {d.eyebrow && <Eyebrow icon="fa-brands fa-whatsapp">{d.eyebrow}</Eyebrow>}
          <h2 className={H2}>{d.title}</h2>
          <p className={LEAD}>{d.text}</p>
          <PhotoPops
            className="mt-2"
            ratio="aspect-[5/4]"
            src={d.photo}
            alt={d.photoAlt}
            pops={d.pops.map((p, i) => ({ ...POP_LOOK[i % POP_LOOK.length], title: p.title, body: p.body }))}
          />
        </div>

        <div className="relative flex flex-col gap-5">
          <div className="flex gap-5 rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#fff4e5] text-xl text-[#f97316]">
              <i className="fa-solid fa-comments" aria-hidden />
            </span>
            <div className="flex flex-col gap-3">
              <p className="!m-0 font-heading text-xs font-bold tracking-wider text-[#f97316] uppercase">{d.opportunityLabel}</p>
              <p className="!m-0 leading-relaxed text-heading">{d.opportunityText}</p>
              <p className="!m-0 leading-relaxed text-body">{d.opportunityMore}</p>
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
              <p className="!m-0 font-heading text-xs font-bold tracking-wider text-action uppercase">{d.platformLabel}</p>
              <p className="!m-0 leading-relaxed text-white">{d.platformText}</p>
              <p className="!m-0 flex items-center gap-2 font-semibold text-white">
                <i className="fa-solid fa-circle-check text-action" aria-hidden />
                {d.platformHighlight}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

const SETUP_LOOK = [
  { icon: "fa-solid fa-user-plus", tone: "bg-[#e8f8ef] text-[#16a34a]" },
  { icon: "fa-solid fa-headset", tone: "bg-[#eaf3ff] text-[#2563eb]" },
  { icon: "fa-solid fa-right-left", tone: "bg-[#f1edff] text-[#7c3aed]" },
  { icon: "fa-solid fa-hand-holding-heart", tone: "bg-[#ffeef4] text-[#db2777]" },
];

/** "Getting started should be the easiest part" */
export function SetupSection({ d }: { d: WapiSetup }) {
  return (
    <section id="setup" className="relative overflow-hidden bg-mint-soft py-20 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute -top-32 left-1/2 size-[520px] -translate-x-1/2 rounded-full bg-action/10 blur-3xl" />
      <Container className="relative flex flex-col gap-12">
        <div className="mx-auto flex max-w-[820px] flex-col items-center gap-5 text-center">
          {d.eyebrow && <Eyebrow icon="fa-solid fa-bolt">{d.eyebrow}</Eyebrow>}
          <h2 className={H2}>{d.title}</h2>
          {d.text && <p className={LEAD}>{d.text}</p>}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {d.items.map((c, i) => {
            const look = SETUP_LOOK[i % SETUP_LOOK.length];
            return (
              <div
                key={i}
                className="group flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 text-left shadow-card transition-all duration-300 hover:border-teal/40 hover:shadow-card-hover"
              >
                <span className={cn("flex size-12 items-center justify-center rounded-2xl text-xl transition-transform group-hover:scale-110", look.tone)}>
                  <i className={look.icon} aria-hidden />
                </span>
                <h3 className="!m-0 font-heading text-lg leading-snug font-bold text-heading">{c.title}</h3>
                <p className="!m-0 text-[15px] leading-relaxed text-body">{c.text}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

const STEP_ICONS = ["fa-solid fa-user-plus", "fa-solid fa-link", "fa-solid fa-shield-check", "fa-solid fa-circle-check"];

/** "Go from sign-up to WhatsApp Business API with confidence" */
export function OnboardingSection({ d }: { d: WapiOnboarding }) {
  return (
    <section id="onboarding" className="relative overflow-hidden py-20 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-2/3 bg-[linear-gradient(180deg,var(--color-mint-soft),#fff)]" />
      <Container className="flex flex-col gap-14">
        <div className="mx-auto flex max-w-[760px] flex-col items-center gap-5 text-center">
          {d.eyebrow && (
            <Eyebrow icon="fa-solid fa-route" className="max-w-full whitespace-normal">
              {d.eyebrow}
            </Eyebrow>
          )}
          <h2 className={H2}>{d.title}</h2>
        </div>

        <SetupProgress
          steps={d.steps.map((s, i) => ({ icon: STEP_ICONS[i % STEP_ICONS.length], title: s.title, text: s.text }))}
          doneLabel={d.doneLabel}
        />

      </Container>
    </section>
  );
}

const BENEFIT_LOOK = [
  { icon: "fa-solid fa-comments", tone: "bg-[#e8f8ef] text-[#16a34a]" },
  { icon: "fa-solid fa-diagram-project", tone: "bg-[#eaf3ff] text-[#2563eb]" },
  { icon: "fa-solid fa-file-lines", tone: "bg-[#f1edff] text-[#7c3aed]" },
  { icon: "fa-solid fa-plug", tone: "bg-[#fff4e5] text-[#f97316]" },
  { icon: "fa-solid fa-chart-line", tone: "bg-[#ffeef4] text-[#db2777]" },
];

/** "Give your business more room to communicate and grow" */
export function BenefitsSection({ d }: { d: WapiBenefits }) {
  return (
    <section id="benefits" className="bg-soft py-20 lg:py-28">
      <Container className="flex flex-col gap-12">
        <div className="mx-auto flex max-w-[780px] flex-col items-center gap-5 text-center">
          {d.eyebrow && <Eyebrow icon="fa-brands fa-whatsapp">{d.eyebrow}</Eyebrow>}
          <h2 className={H2}>{d.title}</h2>
          {d.text && <p className="!m-0 text-base leading-relaxed text-body sm:text-[17px]">{d.text}</p>}
          {d.pill && (
            <p className="!m-0 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-4 py-2 text-sm font-semibold text-teal shadow-card">
              <i className="fa-solid fa-circle-check text-brand" aria-hidden />
              {d.pill}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {d.items.map((b, i) => {
            const look = BENEFIT_LOOK[i % BENEFIT_LOOK.length];
            return (
              <div
                key={i}
                className={cn(
                  "flex flex-col gap-3 rounded-2xl border border-line bg-white p-6 text-left shadow-card transition-colors hover:border-brand/40",
                  i < 3 ? "lg:col-span-2" : "lg:col-span-3",
                )}
              >
                <span className={cn("flex size-11 items-center justify-center rounded-xl text-lg", look.tone)}>
                  <i className={look.icon} aria-hidden />
                </span>
                <h3 className="!m-0 font-heading text-lg leading-snug font-semibold text-heading">{b.title}</h3>
                <p className="!m-0 text-[15px] leading-relaxed text-body">{b.text}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

const TOOL_LOOK = [
  { icon: "fa-solid fa-bullhorn", tone: "bg-[#e8f8ef] text-[#16a34a]", w: 1412, h: 796 },
  { icon: "fa-solid fa-inbox", tone: "bg-[#eaf3ff] text-[#2563eb]", w: 1668, h: 836 },
  { icon: "fa-solid fa-robot", tone: "bg-[#f1edff] text-[#7c3aed]", w: 1412, h: 806 },
  { icon: "fa-solid fa-address-book", tone: "bg-[#fff4e5] text-[#f97316]", w: 1650, h: 990 },
  { icon: "fa-solid fa-bag-shopping", tone: "bg-[#ffeef4] text-[#db2777]", w: 1412, h: 806 },
];

/** "Your WhatsApp API is just the beginning" */
export function ToolsSection({ d }: { d: WapiTools }) {
  return (
    <section id="products" className="py-20 lg:py-28">
      <Container className="flex flex-col gap-12">
        <div className="mx-auto flex max-w-[780px] flex-col items-center gap-5 text-center">
          {d.eyebrow && <Eyebrow icon="fa-solid fa-layer-group">{d.eyebrow}</Eyebrow>}
          <h2 className={H2}>{d.title}</h2>
          {d.text && <p className="!m-0 text-base leading-relaxed text-body sm:text-[17px]">{d.text}</p>}
          {d.pill && (
            <p className="!m-0 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-4 py-2 text-sm font-semibold text-teal shadow-card">
              <i className="fa-solid fa-circle-check text-brand" aria-hidden />
              {d.pill}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {d.items.map((t, i) => {
            const look = TOOL_LOOK[i % TOOL_LOOK.length];
            const body = (
              <>
                <div className="flex flex-col gap-3 p-6">
                  <span className={cn("flex size-11 items-center justify-center rounded-xl text-lg", look.tone)}>
                    <i className={look.icon} aria-hidden />
                  </span>
                  <h3 className="!m-0 flex items-center gap-2 font-heading text-lg leading-snug font-semibold text-heading">
                    {t.title}
                    {t.href && <i className="fa-solid fa-arrow-right text-xs text-brand transition-transform group-hover:translate-x-1" aria-hidden />}
                  </h3>
                  <p className="!m-0 text-[15px] leading-relaxed text-body">{t.text}</p>
                </div>
                <div className="mt-auto h-[200px] overflow-hidden bg-soft pt-5 pl-6">
                  <SiteImage
                    src={t.image}
                    alt={`${t.title} in the AI GreenTick dashboard`}
                    width={look.w}
                    height={look.h}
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
              <Link key={i} href={t.href} className={cls}>
                {body}
              </Link>
            ) : (
              <div key={i} className={cls}>
                {body}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
