"use client";

import * as React from "react";
import { PRICING_PLANS, PricingCard } from "@/components/shared/pricing-card";
import { cn } from "@/lib/utils";

// Inline radius: a global button reset in the legacy CSS beats Tailwind's rounded-full.
const PILL: React.CSSProperties = { borderRadius: 999, border: 0, cursor: "pointer", lineHeight: 1.2 };

// shortcut: no yearly prices exist yet, so the Yearly state shows the card's existing "Contact sales" box.
// When real yearly prices exist, add them to PricingPlan and render them in PricingCard.
export function PricingPlanGrid({ hideLimits }: { hideLimits?: boolean }) {
  const [yearly, setYearly] = React.useState(false);
  const pill = (active: boolean) =>
    cn(
      "px-5 py-2 text-sm font-semibold transition-colors",
      active ? "bg-[#059669] text-white shadow" : "text-[#475569] hover:text-[#013c22]"
    );

  return (
    <>
      <div className="mb-8 flex justify-center">
        <div role="group" aria-label="Billing period" className="inline-flex gap-1 rounded-full border border-[#e2e8f0] bg-white p-1">
          <button type="button" style={PILL} className={pill(!yearly)} aria-pressed={!yearly} onClick={() => setYearly(false)}>
            Monthly
          </button>
          <button type="button" style={PILL} className={pill(yearly)} aria-pressed={yearly} onClick={() => setYearly(true)}>
            Yearly
          </button>
        </div>
      </div>
      <div className="row mt-none-30 pricing-plan-grid">
        {PRICING_PLANS.map((plan) => (
          <div key={plan.tier} className="col-md-6 col-xl-3 mt-30">
            <PricingCard plan={plan} active={yearly} hideLimits={hideLimits} />
          </div>
        ))}
      </div>
    </>
  );
}
