import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/shared/page-hero";
import { BrandMarquee } from "@/components/shared/brand-marquee";
import { PillBadge } from "@/components/shared/pill-badge";
import { WhatsAppMockup, type ChatMessage } from "@/components/shared/whatsapp-mockup";
import { type FaqItem } from "@/components/shared/faq-accordion";
import { FaqSection } from "@/components/home/faq-section";
import { CtaSection } from "@/components/shared/cta-section";

export interface ProductCapability {
  title: string;
  description: string;
  image: string;
  badge: string;
}

export interface ProductPageData {
  badge: string;
  title: string;
  subtitle: string;
  heroImage: string;
  highlights: string[];
  capabilitiesTitle: string;
  capabilitiesSubtitle: string;
  capabilities: ProductCapability[];
  chatBusinessName: string;
  chatMessages: ChatMessage[];
  faqs: FaqItem[];
}

export function ProductPageTemplate({ data }: { data: ProductPageData }) {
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

      <section className="py-16 lg:py-24 px-5 lg:px-8 bg-[#f8fafc]">
        <div className="mxw-1330">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <PillBadge variant="teal">Platform Capabilities</PillBadge>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a]">
              {data.capabilitiesTitle}
            </h2>
            <p className="text-base text-[#475569]">{data.capabilitiesSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.capabilities.map((cap, idx) => (
              <Card key={idx} className="feature-bento-card overflow-hidden p-0">
                <div className="aspect-[16/10] bg-[#ecfdf5] border-b border-[#e2e8f0] overflow-hidden">
                  <img
                    src={cap.image}
                    alt={cap.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <CardHeader className="pb-2">
                  <span className="inline-block w-fit rounded-full bg-[#d1fae5] px-2.5 py-0.5 text-xs font-bold text-[#059669] mb-1">
                    {cap.badge}
                  </span>
                  <CardTitle className="text-xl font-bold text-[#0f172a]">{cap.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm text-[#475569] leading-relaxed">
                    {cap.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 px-5 lg:px-8">
        <div className="mxw-1330 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <PillBadge variant="forest">Interactive Preview</PillBadge>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a]">
              Built for Speed, Reliability &amp; Team Scale
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              Empower your entire team with official Meta API infrastructure, clean Shadcn UI
              controls, and instant automation triggers.
            </p>
            <ul className="space-y-2.5">
              {data.highlights.map((h, i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm font-medium text-[#0f172a]">
                  <CheckCircle2 className="h-4 w-4 text-[#047857]" />
                  {h}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://ai-greentick-dashboard-one.vercel.app/signup"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="fintech-btn h-11 px-6 gap-2">
                  Start free trial <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              <Link href="/pricing">
                <Button variant="outline" className="fintech-btn--white h-11 px-6">
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <WhatsAppMockup
              businessName={data.chatBusinessName}
              messages={data.chatMessages}
            />
          </div>
        </div>
      </section>

      <FaqSection items={data.faqs.map((f) => ({ q: f.question, a: f.answer }))} />

      <CtaSection title="Turn Every WhatsApp Conversation Into Measurable Revenue" paragraphs={["Launch your official WhatsApp Business API, broadcast campaigns, shared team inbox and AI chatbots in under 10 minutes."]} />
    </div>
  );
}
