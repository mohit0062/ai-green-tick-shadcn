"use client";

import * as React from "react";
import { PricingCard, type PricingPlan } from "@/components/shared/pricing-card";
import "./pricing-toggle.css";
import { CalendarDays, CalendarRange } from "lucide-react";

// Same look as the Home hero tab row (.fs-dashboard-nav .nav-link): 6px radius, 1px #e9e5ff border, #0f172a when active.
// Inline styles because a global button reset in the legacy CSS beats Tailwind classes.
const TAB: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 7,
  minHeight: 32,
  padding: "2px 10px",
  fontSize: 14,
  fontWeight: 500,
  lineHeight: 1.4,
  borderRadius: 6,
  border: "1px solid #e9e5ff",
  cursor: "pointer",
  transition: "all .3s",
};
const tabStyle = (active: boolean): React.CSSProperties => ({
  ...TAB,
  background: active ? "#0f172a" : "#fff",
  borderColor: active ? "#0f172a" : "#e9e5ff",
  color: active ? "#fff" : "#475569",
});

// shortcut: no yearly prices exist yet, so the Yearly state shows the card's existing "Contact sales" box.
// When real yearly prices exist, add them to PricingPlan and render them in PricingCard.
export function PricingPlanGrid({ plans, hideLimits }: { plans: PricingPlan[]; hideLimits?: boolean }) {
  const [yearly, setYearly] = React.useState(false);
  return (
    <>
      <div className="pt-band">
        <div role="group" aria-label="Billing period" className="pt-notch">
          <button type="button" style={tabStyle(!yearly)} aria-pressed={!yearly} onClick={() => setYearly(false)}>
            <CalendarDays size={16} aria-hidden="true" /> Monthly
          </button>
          <button type="button" style={tabStyle(yearly)} aria-pressed={yearly} onClick={() => setYearly(true)}>
            <CalendarRange size={16} aria-hidden="true" /> Yearly
          </button>
        </div>
      </div>
      <div className="row mt-none-30 pricing-plan-grid">
        {plans.map((plan, i) => (
          <div key={`${plan.tier}-${i}`} className="col-md-6 col-xl-3 mt-30">
            <PricingCard plan={plan} active={yearly} hideLimits={hideLimits} />
          </div>
        ))}
      </div>
    </>
  );
}
