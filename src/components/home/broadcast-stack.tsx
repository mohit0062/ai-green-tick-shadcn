"use client";

import * as React from "react";
import { ArrowUp, Check, X } from "lucide-react";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
const bars = [42, 57, 72, 91, 112, 139, 167, 190];

/** Problem -> solved story (card 2). */
const stories = [
  {
    title: "Win Back Regulars",
    img: "/assets/img/products/cmp-reconnect.webp",
    alt: "Bakery owner welcoming a returning customer",
    problem: "Regular customers stopped coming back.",
    solved: (
      <>
        A reminder broadcast brought back <b>312 customers</b> in a week.
      </>
    ),
  },
];

/** Card 3: one sale-day broadcast and how it travelled. */
const funnel = [
  { label: "Sent", value: "1,240", pct: 100 },
  { label: "Delivered", value: "1,236", pct: 99.7 },
  { label: "Read", value: "1,214", pct: 97.9 },
  { label: "Clicked", value: "538", pct: 43.4 },
];

const COUNT = stories.length + 2; // chart + stories + funnel
const ROTATE_MS = 3200;

/**
 * Three stacked campaign cards: the chart, then two problem -> solved stories.
 * Every few seconds the front card slides to the back. Still for reduced motion.
 */
export function BroadcastStack() {
  const [front, setFront] = React.useState(0);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setFront((f) => (f + 1) % COUNT), ROTATE_MS);
    return () => window.clearInterval(id);
  }, []);

  const pos = (i: number) => (i - front + COUNT) % COUNT; // 0 = front

  return (
    <div className="xb-item--review_container gt-stack wow">
      <div className="xb-item--review_box gt-stack__card" data-pos={pos(0)} aria-hidden={pos(0) !== 0}>
        <h4 className="xb-title">Broadcast Read Rate</h4>
        <div className="xb-chart">
          {months.map((m, k) => (
            <div key={m} className="chart-item">
              <span style={{ height: bars[k] }} />
              <p>{m}</p>
            </div>
          ))}
        </div>
        <div className="xb-item--price_box ul_li">
          <h4 className="xb-price">
            98<sup className="gt-pct">%</sup>
          </h4>
          <span className="xb-discount">
            <ArrowUp className="gt-fa" strokeWidth={2} /> 6%
          </span>
        </div>
        <p className="xb-item--text">
          <span>12,480</span> messages read across Diwali campaigns.
        </p>
      </div>

      {stories.map((s, i) => (
        <div
          key={s.title}
          className="xb-item--review_box gt-stack__card gt-story"
          data-pos={pos(i + 1)}
          aria-hidden={pos(i + 1) !== 0}
        >
          <h4 className="xb-title">{s.title}</h4>
          <img className="gt-story__img" src={s.img} alt={s.alt} />
          <p className="gt-story__row gt-story__row--problem">
            <span className="gt-story__icon">
              <X aria-hidden="true" />
            </span>
            <span>
              <small>Problem</small>
              {s.problem}
            </span>
          </p>
          <p className="gt-story__row gt-story__row--solved">
            <span className="gt-story__icon">
              <Check aria-hidden="true" />
            </span>
            <span>
              <small>Solved with a broadcast</small>
              {s.solved}
            </span>
          </p>
        </div>
      ))}

      <div
        className="xb-item--review_box gt-stack__card gt-story gt-funnel"
        data-pos={pos(COUNT - 1)}
        aria-hidden={pos(COUNT - 1) !== 0}
      >
        <h4 className="xb-title">Sale Day Broadcast</h4>
        <div className="gt-funnel__hero">
          <img src="/assets/img/products/cmp-offer.webp" alt="Shoppers walking out with bags" />
          <span className="gt-funnel__tag">
            <Check aria-hidden="true" /> Sent to VIP customers · 6:00 PM
          </span>
        </div>
        <ul className="gt-funnel__list">
          {funnel.map((f) => (
            <li key={f.label}>
              <span className="gt-funnel__label">{f.label}</span>
              <span className="gt-funnel__bar">
                <i style={{ width: `${f.pct}%` }} />
              </span>
              <b>{f.value}</b>
            </li>
          ))}
        </ul>
        <p className="gt-funnel__foot">
          <b>186 orders</b> · ₹1.8L sales from one message
        </p>
      </div>
    </div>
  );
}
