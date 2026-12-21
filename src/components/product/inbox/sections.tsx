import { Container, Eyebrow, SiteImage } from "@/components/site";
import { cn } from "@/lib/utils";
import { PhotoPops } from "@/components/product/motion/photo-pops";

const H2 = "!m-0 font-heading text-[32px] leading-[1.12] font-bold tracking-[-0.03em] text-balance text-heading sm:text-[40px] lg:text-[46px]";

const PROBLEMS = [
  { icon: "fa-solid fa-user-slash", title: "Conversations without ownership", text: "Your team sees incoming messages, but it isn't always clear who should take responsibility." },
  { icon: "fa-solid fa-filter-circle-xmark", title: "Enquiries slipping through the cracks", text: "Important messages get buried when several people handle conversations without a common workspace." },
  { icon: "fa-solid fa-link-slash", title: "No continuity between team members", text: "When one employee is unavailable, another may not have the context needed to continue." },
  { icon: "fa-solid fa-puzzle-piece", title: "A fragmented customer experience", text: "Customers repeat information, wait for updates or get disconnected replies from different people." },
  { icon: "fa-solid fa-eye-slash", title: "Limited operational visibility", text: "Managers cannot easily see how enquiries are being handled across the team." },
];

/** "Your business has one WhatsApp number. But how many people are managing it?" */
export function ProblemSection() {
  return (
    <section id="problem" className="bg-soft py-20 lg:py-28">
      <Container className="flex flex-col gap-14">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start gap-5 text-left">
            <Eyebrow icon="fa-solid fa-triangle-exclamation">The problem</Eyebrow>
            <h2 className={H2}>Your business has one WhatsApp number. But how many people are managing it?</h2>
            <p className="!m-0 text-base leading-relaxed text-body sm:text-[17px]">
              As customer enquiries grow, managing conversations through a single phone or disconnected team accounts becomes increasingly difficult.
            </p>
            <p className="!m-0 leading-relaxed text-body">
              A customer sends a message. Someone replies. Another team member follows up. A sales opportunity gets buried under support enquiries. And
              somewhere in the process, an important conversation gets missed.
            </p>
            <blockquote className="!m-0 w-full rounded-2xl border-l-4 border-teal bg-white px-5 py-4 font-heading text-lg leading-snug font-bold text-heading shadow-card">
              The problem isn&apos;t the number of messages. It&apos;s the lack of a system to manage them.
            </blockquote>
          </div>
          <PhotoPops
            src="/assets/img/products/sec-problem.webp"
            alt="Shop owner on one phone, pulled between a staff member and a waiting customer"
            pops={[
              { icon: "fa-solid fa-comment-dots", tone: "red", title: "12 unread chats", body: "No one has replied yet" },
              { icon: "fa-solid fa-circle-question", tone: "amber", title: "Who is handling this?", body: "Karan’s order enquiry has no owner" },
              { icon: "fa-solid fa-clone", tone: "amber", title: "Duplicate reply sent", body: "Two people answered the same customer" },
              { icon: "fa-solid fa-clock", tone: "red", title: "Enquiry missed", body: "Customer waited and bought elsewhere" },
            ]}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PROBLEMS.map((p) => (
            <div key={p.title} className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-5 text-left shadow-card">
              <span className="flex size-11 items-center justify-center rounded-xl bg-[#fff1f2] text-lg text-[#e11d48]">
                <i className={p.icon} aria-hidden />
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
          <p className="!m-0 font-heading text-lg font-bold text-white sm:text-xl">
            Your WhatsApp communication needs to work like a team operation, not an individual inbox.
          </p>
        </div>
      </Container>
    </section>
  );
}

const VALUES = [
  { icon: "fa-solid fa-inbox", tone: "bg-[#e8f8ef] text-[#16a34a]", title: "One shared inbox for every team member", text: "Bring conversations into one workspace instead of spreading them across individual phones." },
  { icon: "fa-solid fa-user-check", tone: "bg-[#eaf3ff] text-[#2563eb]", title: "Clear ownership. Better follow-through.", text: "Assign every enquiry so everyone knows who is handling it and what needs attention next." },
  { icon: "fa-solid fa-address-card", tone: "bg-[#f1edff] text-[#7c3aed]", title: "Customer context stays with the chat", text: "History and customer details stay with the conversation, so anyone can pick it up." },
  { icon: "fa-solid fa-handshake", tone: "bg-[#ffeef4] text-[#db2777]", title: "Connected sales and support", text: "Sales handles prospects, support handles service, managers see everything." },
];

/** "Turn WhatsApp conversations into a well-managed team workflow" */
export function ValueSection() {
  return (
    <section id="value" className="relative overflow-hidden bg-mint-soft py-20 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[520px] rounded-full bg-action/15 blur-3xl" />
      <Container className="relative flex flex-col gap-14">
        <div className="mx-auto flex max-w-[800px] flex-col items-center gap-5 text-center">
          <Eyebrow icon="fa-solid fa-inbox">The solution</Eyebrow>
          <h2 className={H2}>Turn WhatsApp conversations into a well-managed team workflow.</h2>
          <p className="!m-0 text-base leading-relaxed text-body sm:text-[17px]">
            AI GreenTick gives your business a shared space to receive, organise and manage customer conversations, with every team member working from the
            same environment.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* big card: shared inbox + screenshot */}
          <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white text-left shadow-card md:col-span-2 lg:row-span-2">
            <div className="flex items-start gap-4 p-7 pb-6">
              <span className={cn("flex size-12 shrink-0 items-center justify-center rounded-2xl text-xl", VALUES[0].tone)}>
                <i className={VALUES[0].icon} aria-hidden />
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="!m-0 font-heading text-xl leading-snug font-semibold text-heading">{VALUES[0].title}</h3>
                <p className="!m-0 leading-relaxed text-body">{VALUES[0].text}</p>
              </div>
            </div>
            <div className="relative mt-auto flex-1 overflow-hidden bg-[linear-gradient(160deg,var(--color-mint-soft),var(--color-mint))] pt-6 pl-7">
              <SiteImage
                src="/assets/img/dashboard/inbox-overview.webp"
                alt="AI GreenTick shared inbox with queues, assigned chats and an open conversation"
                width={1668}
                height={836}
                sizes="(min-width: 1024px) 860px, 100vw"
                className="!m-0 block h-auto w-[115%] max-w-none rounded-tl-[14px] border-t border-l border-white shadow-[0_-10px_40px_-10px_rgb(15_23_42/0.25)] transition-transform duration-500 group-hover:-translate-y-1"
              />
            </div>
          </article>

          {VALUES.slice(1).map((v, i) => (
            <article
              key={v.title}
              className={cn(
                "flex flex-col gap-4 rounded-2xl border border-line bg-white p-7 text-left shadow-card transition-all duration-300 hover:border-teal/30 hover:shadow-card-hover",
                i === 3 && "lg:col-span-1",
              )}
            >
              <span className={cn("flex size-12 items-center justify-center rounded-2xl text-xl", v.tone)}>
                <i className={v.icon} aria-hidden />
              </span>
              <h3 className="!m-0 font-heading text-lg leading-snug font-semibold text-heading">{v.title}</h3>
              <p className="!m-0 leading-relaxed text-body">{v.text}</p>
            </article>
          ))}

          <article className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl bg-[linear-gradient(140deg,var(--color-brand)_0%,var(--color-brand-dark)_60%,var(--color-ink)_100%)] p-7 text-left md:col-span-2 lg:col-span-1">
            <div aria-hidden className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-action/25 blur-3xl" />
            <span className="relative flex size-12 items-center justify-center rounded-2xl bg-action text-xl text-brand">
              <i className="fa-brands fa-whatsapp" aria-hidden />
            </span>
            <div className="relative flex flex-col gap-2">
              <h3 className="!m-0 font-heading text-xl leading-snug font-semibold text-white!">One number. Your whole team.</h3>
              <p className="!m-0 leading-relaxed text-white/75">Every agent works from the same WhatsApp Business number.</p>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
