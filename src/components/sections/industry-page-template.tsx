import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/shared/page-hero";
import { BrandMarquee } from "@/components/shared/brand-marquee";
import { PillBadge } from "@/components/shared/pill-badge";
import { WhatsAppMockup, type ChatMessage } from "@/components/shared/whatsapp-mockup";
import { type FaqItem } from "@/components/shared/faq-accordion";
import { FaqSection } from "@/components/home/faq-section";
import { CtaSection } from "@/components/shared/cta-section";

export interface IndustryFeature {
  title: string;
  description: string;
  image: string;
  tag: string;
}

export interface IndustryPageData {
  badge: string;
  title: string;
  subtitle: string;
  heroImage: string;
  highlights: string[];
  stats: { value: string; label: string }[];
  featuresTitle: string;
  featuresSubtitle: string;
  features: IndustryFeature[];
  chatBusinessName: string;
  chatMessages: ChatMessage[];
  faqs: FaqItem[];
}

export function IndustryPageTemplate({ data }: { data: IndustryPageData }) {
  return (
    <div>
      <PageHero
        badge={data.badge}
        title={data.title}
        subtitle={data.subtitle}
        imageSrc={data.heroImage}
        imageAlt={data.title}
        highlights={data.highlights}
      />

      <BrandMarquee />

      {/* Stats Strip */}
      <section className="py-14 px-5 lg:px-8">
        <div className="mxw-1330 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {data.stats.map((s, idx) => (
            <Card key={idx} className="rounded-2xl border-[#e2e8f0] bg-[#ecfdf5] p-6 text-center">
              <div className="text-3xl sm:text-4xl font-bold text-[#059669]">{s.value}</div>
              <div className="text-sm font-medium text-[#475569] mt-1">{s.label}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* Feature Bento Grid */}
      <section className="py-16 lg:py-24 px-5 lg:px-8 bg-[#f8fafc]">
        <div className="mxw-1330">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <PillBadge variant="teal">Core Capabilities</PillBadge>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a]">{data.featuresTitle}</h2>
            <p className="text-base text-[#475569]">{data.featuresSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.features.map((feat, idx) => (
              <Card key={idx} className="feature-bento-card overflow-hidden p-0">
                <div className="aspect-[16/10] bg-[#ecfdf5] border-b border-[#e2e8f0] overflow-hidden">
                  <img
                    src={feat.image}
                    alt={feat.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <CardHeader className="pb-2">
                  <span className="inline-block w-fit rounded-full bg-[#d1fae5] px-2.5 py-0.5 text-xs font-bold text-[#059669] mb-1">
                    {feat.tag}
                  </span>
                  <CardTitle className="text-xl font-bold text-[#0f172a]">{feat.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm text-[#475569] leading-relaxed">
                    {feat.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive WhatsApp Preview */}
      <section className="py-16 lg:py-24 px-5 lg:px-8">
        <div className="mxw-1330 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <PillBadge variant="forest">Live Experience</PillBadge>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a]">
              Automated Conversations That Feel Personal
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              See how AI GreenTick handles instant enquiries, schedules appointments or follow-ups,
              and routes complex questions to your team inbox.
            </p>
            <ul className="space-y-2.5">
              {data.highlights.map((h, i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm font-medium text-[#0f172a]">
                  <CheckCircle2 className="h-4 w-4 text-[#047857]" />
                  {h}
                </li>
              ))}
            </ul>
            <Link href="/book-a-demo" className="inline-block pt-2">
              <Button className="fintech-btn h-11 px-6 gap-2">
                Book a Live Walkthrough <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="lg:col-span-6">
            <WhatsAppMockup
              businessName={data.chatBusinessName}
              messages={data.chatMessages}
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection items={data.faqs.map((f) => ({ q: f.question, a: f.answer }))} />

      <CtaSection title="Turn Every WhatsApp Conversation Into Measurable Revenue" paragraphs={["Launch your official WhatsApp Business API, broadcast campaigns, shared team inbox and AI chatbots in under 10 minutes."]} />
    </div>
  );
}
