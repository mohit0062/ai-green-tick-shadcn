import { ArrowRight, ArrowRightLeft, BadgeCheck, Headset, PhoneCall, UserPlus, type LucideIcon } from "lucide-react";
import { LinkButton } from "./cta-buttons";

type Option = { title: string; text: string; icon: LucideIcon; color: string; soft: string };

/*
 * Section 10 — WhatsApp Business API onboarding.
 * Dark "bento" layout (option C): text block on the left, the four onboarding paths
 * as glass cards in a 2x2 grid on the right, white CTA pinned to the bottom of the text.
 * Card colours follow the Section 07 step colours.
 */
const options: Option[] = [
  {
    title: "Connect an Existing Number",
    text: "Check whether your existing WhatsApp Business number is eligible for API connection or migration.",
    icon: PhoneCall,
    color: "#db8c06",
    soft: "#fff4e0",
  },
  {
    title: "Set Up a New Account",
    text: "Get assistance with account creation, number registration and the required verification process.",
    icon: UserPlus,
    color: "#6840ff",
    soft: "#ede9fe",
  },
  {
    title: "Migrate From Another Provider",
    text: "Move your eligible number to AI GreenTick, subject to WhatsApp and Meta requirements.",
    icon: ArrowRightLeft,
    color: "#10b981",
    soft: "#d1fae5",
  },
  {
    title: "Get Help From Our Team",
    text: "Choose to complete the setup yourself or get assistance from our team throughout onboarding.",
    icon: Headset,
    color: "#2563eb",
    soft: "#dbeafe",
  },
];

export function OnboardingSection() {
  return (
    <section className="gt-onb pos-rel pt-125" id="onboarding">
      <div className="container mxw-1330">
        <div className="plr-20">
          <div className="gt-onb-panel">
            <div className="gt-onb-intro">
              <p className="gt-eco-eyebrow">Simple onboarding</p>
              <h2 className="gt-onb-title">
                Get Started With WhatsApp Business API.{" "}
                <span className="gt-onb-hl">We&apos;ll Help You Set It Up.</span>
              </h2>
              <p className="gt-onb-lead">
                Getting started with the WhatsApp Business API doesn&apos;t have to be complicated. Whether you&apos;re
                setting up your first account or moving from another provider, our team can guide you through the
                process.
              </p>
              <p className="gt-onb-fee">
                <BadgeCheck aria-hidden="true" />
                No separate setup assistance fee.
              </p>
              <LinkButton href="/product/whatsapp-api" className="gt-onb-cta">
                Get Started With WhatsApp API
                <ArrowRight aria-hidden="true" />
              </LinkButton>
            </div>

            <ul className="gt-onb-grid">
              {options.map((o, i) => {
                const Icon = o.icon;
                return (
                  <li
                    key={o.title}
                    className="gt-onb-card"
                    style={{ ["--onb" as string]: o.color, ["--onb-soft" as string]: o.soft }}
                  >
                    <span className="gt-onb-num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="gt-onb-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <h3 className="gt-onb-card-title">{o.title}</h3>
                    <p className="gt-onb-card-text">{o.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
