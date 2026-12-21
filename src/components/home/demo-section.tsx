"use client";

import * as React from "react";
import {
  Bot,
  CircleCheck,
  CirclePlay,
  Inbox,
  LayoutDashboard,
  Megaphone,
  MessageSquareText,
  PencilLine,
  Sparkles,
  TriangleAlert,
  UserRoundCheck,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * Section 12 — Product demonstration.
 * Layout from the shadcn studio "hero-section-40" export: full-width bordered tab row that
 * touches the page side lines, then a dotted stage where 3 workflow cards
 * (input -> action -> output) appear one by one, joined by arrows that draw themselves.
 * Tabs auto-advance every 7s (off with reduced motion).
 */
type Kind = "input" | "action" | "pending" | "output";
type Card = {
  kind: Kind;
  icon: LucideIcon;
  title: string;
  text?: string;
  chips?: string[];
  bubble?: { from: "customer" | "business"; text: string };
  list?: string[];
  time: string;
};
type Tab = { name: string; icon: LucideIcon; cards: [Card, Card, Card] };

const tabs: Tab[] = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    cards: [
      { kind: "input", icon: LayoutDashboard, title: "Open the dashboard", text: "Start from one place for campaigns, chats and automation.", time: "Step 1" },
      { kind: "action", icon: CirclePlay, title: "Pick what to work on", chips: ["Campaigns", "Inbox", "Chatbot", "Contacts"], time: "Step 2" },
      { kind: "output", icon: CircleCheck, title: "Team is ready", text: "Everyone works from the same WhatsApp number and the same data.", time: "Step 3" },
    ],
  },
  {
    name: "Campaigns",
    icon: Megaphone,
    cards: [
      { kind: "input", icon: PencilLine, title: "New campaign", text: "Name the campaign and pick a sender.", chips: ["Sender", "Audience"], time: "Step 1" },
      { kind: "action", icon: Megaphone, title: "Build the message", text: "Choose a template and check the live preview.", time: "Step 2" },
      { kind: "output", icon: CircleCheck, title: "Campaign ready", text: "Send it now or schedule it for later.", time: "Step 3" },
    ],
  },
  {
    name: "Team Inbox",
    icon: Inbox,
    cards: [
      { kind: "input", icon: MessageSquareText, title: "New customer message", bubble: { from: "customer", text: "Hi! Is the festive offer still on?" }, time: "Step 1" },
      { kind: "action", icon: Inbox, title: "Shared Team Inbox", text: "See the chat, its status and who it is assigned to.", chips: ["Open", "Assigned"], time: "Step 2" },
      { kind: "output", icon: CircleCheck, title: "Reply sent", bubble: { from: "business", text: "Yes! Here is your code: FEST30" }, time: "Step 3" },
    ],
  },
  {
    name: "Chatbot",
    icon: Bot,
    cards: [
      { kind: "input", icon: PencilLine, title: "Choose a trigger", text: "Pick how the chatbot starts, like a keyword or a new chat.", time: "Step 1" },
      { kind: "action", icon: Bot, title: "Build the flow", list: ["Send a message", "Check a condition", "Run an action"], time: "Step 2" },
      { kind: "output", icon: CircleCheck, title: "Chatbot is live", text: "Common questions get answered straight away.", time: "Step 3" },
    ],
  },
  {
    name: "AI Reply",
    icon: Sparkles,
    cards: [
      { kind: "input", icon: MessageSquareText, title: "Customer question", bubble: { from: "customer", text: "Can I use my existing number?" }, time: "Step 1" },
      { kind: "action", icon: Sparkles, title: "AI writes a reply", text: "An automated reply is prepared for the customer.", time: "Step 2" },
      { kind: "output", icon: CircleCheck, title: "Answer sent", bubble: { from: "business", text: "Yes, eligible numbers can be migrated." }, time: "Step 3" },
    ],
  },
  {
    name: "Handover",
    icon: UserRoundCheck,
    cards: [
      { kind: "input", icon: MessageSquareText, title: "Chat needs a person", text: "The customer asks for help a bot can't give.", time: "Step 1" },
      { kind: "pending", icon: TriangleAlert, title: "Assign to a teammate", list: ["Priya M.", "Rahul S.", "Support team"], time: "Step 2" },
      { kind: "output", icon: UserRoundCheck, title: "Agent joins the chat", text: "The conversation continues with full history.", time: "Step 3" },
    ],
  },
];

const KIND_ICON: Record<Kind, LucideIcon> = {
  input: PencilLine,
  action: CirclePlay,
  pending: TriangleAlert,
  output: CircleCheck,
};
const KIND_LABEL: Record<Kind, string> = { input: "Input", action: "Action", pending: "Pending", output: "Output" };

const STEP_MS = 7000;

function WorkflowCard({ card, index }: { card: Card; index: number }) {
  const KindIcon = KIND_ICON[card.kind];
  const Icon = card.icon;
  return (
    <div className={cn("gt-wf-card", `gt-wf-card--${index + 1}`)} style={{ animationDelay: `${index * 1.2}s` }}>
      <div className={cn("gt-wf-kind", `gt-wf-kind--${card.kind}`)}>
        <KindIcon aria-hidden="true" />
        {KIND_LABEL[card.kind]}
      </div>
      <div className="gt-wf-body">
        <div className="gt-wf-head">
          <Icon aria-hidden="true" />
          <b>{card.title}</b>
          <span className="gt-wf-time">{card.time}</span>
        </div>
        {card.text && <p className="gt-wf-text">{card.text}</p>}
        {(card.chips || card.bubble || card.list) && (
          <div className="gt-wf-box">
            {card.chips && (
              <div className="gt-wf-chips">
                {card.chips.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            )}
            {card.bubble && <p className={cn("gt-wf-bubble", `gt-wf-bubble--${card.bubble.from}`)}>{card.bubble.text}</p>}
            {card.list && (
              <ul className="gt-wf-list">
                {card.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            )}
          </div>
        )}
        {card.kind === "pending" && (
          <div className="gt-wf-foot">
            <span className="gt-wf-btn">Assign</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* Elbow arrows between the 3 cards (desktop layout, px in the 1140 x 470 flow box). */
const ARROWS = [
  { d: "M330 92 H372 Q384 92 384 104 V280 Q384 292 396 292 H418", start: [330, 92], end: [418, 292], delay: 0.6 },
  { d: "M740 292 H762 Q774 292 774 280 V174 Q774 162 786 162 H808", start: [740, 292], end: [808, 162], delay: 1.8 },
];

export function DemoSection() {
  const [active, setActive] = React.useState(0);
  const [auto, setAuto] = React.useState(true);
  const tabsRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
  }, []);

  React.useEffect(() => {
    if (!auto) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % tabs.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [active, auto]);

  // Small screens: tab row scrolls sideways; keep the active tab in view (row only, not the page).
  React.useEffect(() => {
    const strip = tabsRef.current;
    const tab = strip?.children[active] as HTMLElement | undefined;
    if (!strip || !tab || strip.scrollWidth <= strip.clientWidth) return;
    strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  const tab = tabs[active];

  return (
    <section className="gt-demo pos-rel pt-125" id="product-demo">
      <div className="container mxw-1330">
        <div className="sec-title text-center gt-eco-head plr-20">
          <p className="gt-eco-eyebrow">See AI GreenTick in action</p>
          <h2 className="title">See How Your WhatsApp Communication Comes Together.</h2>
          <p className="gt-eco-lead">
            Explore how AI GreenTick helps your team manage campaigns, customer conversations and automated workflows
            from one platform.
          </p>
        </div>

        <div className="gt-dm">
          <div ref={tabsRef} className="gt-dm-tabs" role="tablist" aria-label="Demo steps">
            {tabs.map((t, i) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.name}
                  type="button"
                  role="tab"
                  id={`gt-dm-tab-${i}`}
                  aria-selected={active === i}
                  aria-controls="gt-dm-panel"
                  className={cn("gt-dm-tab", active === i && "active")}
                  onClick={() => setActive(i)}
                >
                  <Icon aria-hidden="true" />
                  {t.name}
                  {active === i && auto && (
                    <span
                      key={`p-${i}`}
                      className="gt-dm-fill"
                      style={{ animationDuration: `${STEP_MS}ms` }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div
            className="gt-dm-stage"
            id="gt-dm-panel"
            role="tabpanel"
            aria-labelledby={`gt-dm-tab-${active}`}
          >
            <div className="gt-wf" key={active}>
              <svg className="gt-wf-arrows" viewBox="0 0 1140 470" aria-hidden="true">
                {ARROWS.map((a) => (
                  <g key={a.d}>
                    <path
                      className="gt-wf-dot"
                      d={`M${a.start[0]} ${a.start[1] - 6} l6 6 l-6 6 l-6 -6 z`}
                      style={{ animationDelay: `${a.delay}s` }}
                    />
                    <path className="gt-wf-line" d={a.d} style={{ animationDelay: `${a.delay + 0.2}s` }} />
                    <path
                      className="gt-wf-head-arrow"
                      d={`M${a.end[0] - 7} ${a.end[1] - 6} l7 6 l-7 6`}
                     
                      style={{ animationDelay: `${a.delay + 0.7}s` }}
                    />
                  </g>
                ))}
              </svg>
              {tab.cards.map((c, i) => (
                <React.Fragment key={c.title}>
                  <WorkflowCard card={c} index={i} />
                  {i < 2 && <span className="gt-wf-down" style={{ animationDelay: `${i * 1.2 + 0.6}s` }} aria-hidden="true" />}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
