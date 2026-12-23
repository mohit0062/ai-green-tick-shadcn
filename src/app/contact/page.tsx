import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import { BlockTitle, Container, PageHero, Section, SectionTitle, Surface } from "@/components/site";

import { seoFor } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/contact", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "Contact Us",
  description: "Talk to the AI GreenTick team about WhatsApp Business API, campaigns, shared inbox and AI chatbots.",
};

/** Add the phone, WhatsApp, hours and address here when the details are shared. `href` is optional. */
const METHODS: { label: string; icon: string; lines: { text: string; href?: string }[] }[] = [
  {
    label: "Email",
    icon: "fa-solid fa-envelope",
    lines: [
      { text: "contact@aigreentick.com", href: "mailto:contact@aigreentick.com" },
      { text: "sales@aigreentick.com", href: "mailto:sales@aigreentick.com" },
    ],
  },
];

const SOCIAL = [
  { icon: "fa-brands fa-facebook-f", label: "Facebook" },
  { icon: "fa-brands fa-instagram", label: "Instagram" },
  { icon: "fa-brands fa-linkedin-in", label: "LinkedIn" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Always ready to listen and assist you" />

      <Section space="none" className="pb-20 lg:pb-[120px]">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-10">
            <SectionTitle className="lg:text-[44px]">We are excited to connect and support smarter communication</SectionTitle>
            <div className="grid gap-8 sm:grid-cols-2">
              {METHODS.map((m) => (
                <div key={m.label} className="flex flex-col gap-2">
                  <p className="flex items-center gap-2 font-heading text-sm font-bold tracking-wide text-teal uppercase">
                    <i className={m.icon} aria-hidden /> {m.label}
                  </p>
                  {m.lines.map((l) =>
                    l.href ? (
                      <a key={l.text} href={l.href} className="text-lg text-heading hover:text-teal">
                        {l.text}
                      </a>
                    ) : (
                      <p key={l.text} className="text-lg text-heading">
                        {l.text}
                      </p>
                    ),
                  )}
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <BlockTitle className="text-base">Social network</BlockTitle>
              <ul className="flex gap-3">
                {SOCIAL.map((s) => (
                  <li key={s.label}>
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
            <p className="text-sm text-subtle">
              Please avoid sharing sensitive or confidential information through our contact details or form submission.
            </p>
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
