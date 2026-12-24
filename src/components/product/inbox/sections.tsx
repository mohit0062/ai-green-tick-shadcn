import { Container, Eyebrow, SiteImage } from "@/components/site";
import { cn } from "@/lib/utils";
import { PhotoPops } from "@/components/product/motion/photo-pops";
import type { InboxProblem, InboxValue } from "@/cms/sections/product-inbox";

const H2 = "!m-0 font-heading text-[32px] leading-[1.12] font-bold tracking-[-0.03em] text-balance text-heading sm:text-[40px] lg:text-[46px]";

const POP_LOOK = [
  { icon: "fa-solid fa-comment-dots", tone: "red" as const },
  { icon: "fa-solid fa-circle-question", tone: "amber" as const },
  { icon: "fa-solid fa-clone", tone: "amber" as const },
  { icon: "fa-solid fa-clock", tone: "red" as const },
];

const PROBLEM_ICONS = [
  "fa-solid fa-user-slash",
  "fa-solid fa-filter-circle-xmark",
  "fa-solid fa-link-slash",
  "fa-solid fa-puzzle-piece",
  "fa-solid fa-eye-slash",
];

/** "Your business has one WhatsApp number. But how many people are managing it?" */
export function ProblemSection({ d }: { d: InboxProblem }) {
  return (
    <section id="problem" className="bg-soft py-20 lg:py-28">
      <Container className="flex flex-col gap-14">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start gap-5 text-left">
            {d.eyebrow && <Eyebrow icon="fa-solid fa-triangle-exclamation">{d.eyebrow}</Eyebrow>}
            <h2 className={H2}>{d.title}</h2>
            <p className="!m-0 text-base leading-relaxed text-body sm:text-[17px]">{d.text}</p>
            <p className="!m-0 leading-relaxed text-body">{d.more}</p>
            <blockquote className="!m-0 w-full rounded-2xl border-l-4 border-teal bg-white px-5 py-4 font-heading text-lg leading-snug font-bold text-heading shadow-card">
              {d.quote}
            </blockquote>
          </div>
          <PhotoPops
            src={d.photo}
            alt={d.photoAlt}
            pops={d.pops.map((p, i) => ({ ...POP_LOOK[i % POP_LOOK.length], title: p.title, body: p.body }))}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {d.items.map((p, i) => (
            <div key={i} className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-5 text-left shadow-card">
              <span className="flex size-11 items-center justify-center rounded-xl bg-[#fff1f2] text-lg text-[#e11d48]">
                <i className={PROBLEM_ICONS[i % PROBLEM_ICONS.length]} aria-hidden />
              </span>
              <h3 className="!m-0 font-heading text-base leading-snug font-bold text-heading">{p.title}</h3>
              <p className="!m-0 text-sm leading-relaxed text-body">{p.text}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-3 rounded-2xl bg-[linear-gradient(135deg,var(--color-brand),var(--color-brand-dark))] px-6 py-6 text-center sm:flex-row sm:justify-center sm:text-left">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-action text-lg text-brand">
            <i className="fa-solid fa-people-group" aria-hidden />
          </span>
          <p className="!m-0 font-heading text-lg font-bold text-white sm:text-xl">{d.bar}</p>
        </div>
      </Container>
    </section>
  );
}

const VALUE_LOOK = [
  { icon: "fa-solid fa-inbox", tone: "bg-[#e8f8ef] text-[#16a34a]" },
  { icon: "fa-solid fa-user-check", tone: "bg-[#eaf3ff] text-[#2563eb]" },
  { icon: "fa-solid fa-address-card", tone: "bg-[#f1edff] text-[#7c3aed]" },
  { icon: "fa-solid fa-handshake", tone: "bg-[#ffeef4] text-[#db2777]" },
];

/** "Turn WhatsApp conversations into a well-managed team workflow" */
export function ValueSection({ d }: { d: InboxValue }) {
  const [first, ...rest] = d.items;
  return (
    <section id="value" className="relative overflow-hidden bg-mint-soft py-20 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[520px] rounded-full bg-action/15 blur-3xl" />
      <Container className="relative flex flex-col gap-14">
        <div className="mx-auto flex max-w-[800px] flex-col items-center gap-5 text-center">
          {d.eyebrow && <Eyebrow icon="fa-solid fa-inbox">{d.eyebrow}</Eyebrow>}
          <h2 className={H2}>{d.title}</h2>
          {d.text && <p className="!m-0 text-base leading-relaxed text-body sm:text-[17px]">{d.text}</p>}
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* big card: shared inbox + screenshot */}
          {first && (
            <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white text-left shadow-card md:col-span-2 lg:row-span-2">
              <div className="flex items-start gap-4 p-7 pb-6">
                <span className={cn("flex size-12 shrink-0 items-center justify-center rounded-2xl text-xl", VALUE_LOOK[0].tone)}>
                  <i className={VALUE_LOOK[0].icon} aria-hidden />
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="!m-0 font-heading text-xl leading-snug font-semibold text-heading">{first.title}</h3>
                  <p className="!m-0 leading-relaxed text-body">{first.text}</p>
                </div>
              </div>
              <div className="relative mt-auto flex-1 overflow-hidden bg-[linear-gradient(160deg,var(--color-mint-soft),var(--color-mint))] pt-6 pl-7">
                <SiteImage
                  src={d.image}
                  alt={d.imageAlt}
                  width={1668}
                  height={836}
                  sizes="(min-width: 1024px) 860px, 100vw"
                  className="!m-0 block h-auto w-[115%] max-w-none rounded-tl-[14px] border-t border-l border-white shadow-[0_-10px_40px_-10px_rgb(15_23_42/0.25)] transition-transform duration-500 group-hover:-translate-y-1"
                />
              </div>
            </article>
          )}

          {rest.map((v, i) => {
            const look = VALUE_LOOK[(i + 1) % VALUE_LOOK.length];
            return (
              <article
                key={i}
                className={cn(
                  "flex flex-col gap-4 rounded-2xl border border-line bg-white p-7 text-left shadow-card transition-all duration-300 hover:border-teal/30 hover:shadow-card-hover",
                  i === 3 && "lg:col-span-1",
                )}
              >
                <span className={cn("flex size-12 items-center justify-center rounded-2xl text-xl", look.tone)}>
                  <i className={look.icon} aria-hidden />
                </span>
                <h3 className="!m-0 font-heading text-lg leading-snug font-semibold text-heading">{v.title}</h3>
                <p className="!m-0 leading-relaxed text-body">{v.text}</p>
              </article>
            );
          })}

          <article className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl bg-[linear-gradient(140deg,var(--color-brand)_0%,var(--color-brand-dark)_60%,var(--color-ink)_100%)] p-7 text-left md:col-span-2 lg:col-span-1">
            <div aria-hidden className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-action/25 blur-3xl" />
            <span className="relative flex size-12 items-center justify-center rounded-2xl bg-action text-xl text-brand">
              <i className="fa-brands fa-whatsapp" aria-hidden />
            </span>
            <div className="relative flex flex-col gap-2">
              <h3 className="!m-0 font-heading text-xl leading-snug font-semibold text-white!">{d.greenTitle}</h3>
              <p className="!m-0 leading-relaxed text-white/75">{d.greenText}</p>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
