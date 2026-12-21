import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PillBadge } from "@/components/shared/pill-badge";

interface CtaBannerProps {
  badge?: string;
  title?: string;
  subtitle?: string;
  primaryText?: string;
  primaryHref?: string;
  secondaryText?: string;
  secondaryHref?: string;
}

export function CtaBanner({
  badge = "Ready to scale on WhatsApp?",
  title = "Turn Every WhatsApp Conversation Into Measurable Revenue",
  subtitle = "Launch your official WhatsApp Business API, broadcast campaigns, shared team inbox, and AI chatbots in under 10 minutes.",
  primaryText = "Start free trial",
  primaryHref = "https://ai-greentick-dashboard-one.vercel.app/signup",
  secondaryText = "Book a Demo",
  secondaryHref = "/book-a-demo",
}: CtaBannerProps) {
  return (
    <section className="py-16 lg:py-24 px-5 lg:px-8">
      <div className="mxw-1330 cta-dark-gradient rounded-3xl p-8 sm:p-12 lg:p-16 text-center text-white shadow-2xl">
        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <PillBadge variant="action" icon={<Sparkles className="h-3.5 w-3.5" />}>
            {badge}
          </PillBadge>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight text-white">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            {subtitle}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={primaryHref}
              target={primaryHref.startsWith("http") ? "_blank" : undefined}
              rel={primaryHref.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              <Button className="fintech-btn--action h-12 px-7 text-base gap-2">
                {primaryText}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
            <Link href={secondaryHref}>
              <Button variant="outline" className="fintech-btn--white h-12 px-7 text-base">
                {secondaryText}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
