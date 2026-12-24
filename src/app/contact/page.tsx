import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import { BlockTitle, Container, PageHero, Section, SectionTitle, Surface } from "@/components/site";

import { seoFor } from "@/lib/cms/seo";
import { getSection } from "@/lib/cms/get-section";
import { CONTACT_HERO_DEFAULTS } from "@/cms/sections/contact-hero";
import { CONTACT_DETAILS_DEFAULTS, type ContactDetails } from "@/cms/sections/contact-details";
import { getSetting } from "@/lib/cms/settings";
import { defaultSettings } from "@/lib/cms/site-content";

type Line = { text: string; href?: string };
type Details = Omit<ContactDetails, "methods"> & { methods: { label: string; icon: string; lines: Line[] }[] };

/**
 * Admin settings win over the built-in email lines (a line whose text is still the built-in email is replaced;
 * an empty email hides it). Phone, address and hours are added as extra ways to reach us when set.
 * shortcut: matches the built-in email text, so an email edited in the section editor is left alone.
 */
function withSettings(d: Details, s: { contactEmail: string; salesEmail: string; phone: string; address: string; hours: string }): Details {
  const builtIn = defaultSettings();
  const swap = (l: Line): Line | null => {
    const value = l.text === builtIn.contactEmail ? s.contactEmail : l.text === builtIn.salesEmail ? s.salesEmail : null;
    if (value === null) return l;
    return value ? { ...l, text: value, href: `mailto:${value}` } : null;
  };
  const methods = d.methods.map((m) => ({ ...m, lines: m.lines.map(swap).filter((l): l is Line => l !== null) })).filter((m) => m.lines.length > 0);
  const extra = (label: string, icon: string, text: string, href?: string) => (text ? [{ label, icon, lines: [{ text, ...(href ? { href } : {}) }] }] : []);
  return {
    ...d,
    methods: [
      ...methods,
      ...extra("Phone", "fa-solid fa-phone", s.phone, `tel:${s.phone.replace(/[^\d+]/g, "")}`),
      ...extra("Address", "fa-solid fa-location-dot", s.address),
      ...extra("Hours", "fa-solid fa-clock", s.hours),
    ],
  };
}

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/contact", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "Contact Us",
  description: "Talk to the AI GreenTick team about WhatsApp Business API, campaigns, shared inbox and AI chatbots.",
};

/** Text, links and icons come from the CMS sections contact.hero and contact.details (defaults = the original text). */
export default async function ContactPage() {
  const s = defaultSettings();
  const [hero, details, contactEmail, salesEmail, phone, address, hours] = await Promise.all([
    getSection("contact.hero", CONTACT_HERO_DEFAULTS),
    getSection("contact.details", CONTACT_DETAILS_DEFAULTS),
    getSetting("contactEmail", s.contactEmail),
    getSetting("salesEmail", s.salesEmail),
    getSetting("phone", s.phone),
    getSetting("address", s.address),
    getSetting("hours", s.hours),
  ]);
  const d = withSettings(details, { contactEmail, salesEmail, phone, address, hours });
  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} />

      <Section space="none" className="pb-20 lg:pb-[120px]">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-10">
            <SectionTitle className="lg:text-[44px]">{d.title}</SectionTitle>
            <div className="grid gap-8 sm:grid-cols-2">
              {d.methods.map((m, mi) => (
                <div key={mi} className="flex flex-col gap-2">
                  <p className="flex items-center gap-2 font-heading text-sm font-bold tracking-wide text-teal uppercase">
                    <i className={m.icon} aria-hidden /> {m.label}
                  </p>
                  {m.lines.map((l, li) =>
                    l.href ? (
                      <a key={li} href={l.href} className="text-lg text-heading hover:text-teal">
                        {l.text}
                      </a>
                    ) : (
                      <p key={li} className="text-lg text-heading">
                        {l.text}
                      </p>
                    ),
                  )}
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <BlockTitle className="text-base">{d.socialTitle}</BlockTitle>
              <ul className="flex gap-3">
                {d.socials.map((s, si) => (
                  <li key={si}>
                    {/* TODO real URL for each social profile */}
                    <span
                      role="img"
                      aria-label={s.label}
                      className="flex size-11 items-center justify-center rounded-full border border-line bg-white text-brand transition-colors hover:border-teal hover:bg-teal hover:text-white"
                    >
                      <i className={s.icon} aria-hidden />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-sm text-subtle">{d.privacyNote}</p>
          </div>

          <Surface padding="lg">
            <BlockTitle className="mb-8 text-center text-2xl">Contact form</BlockTitle>
            <ContactForm />
          </Surface>
        </Container>
      </Section>
    </>
  );
}
