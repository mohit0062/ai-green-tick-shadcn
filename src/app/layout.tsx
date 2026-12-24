import type { Metadata } from "next";
import { Inter, Playfair_Display, Caveat, Sora } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { SiteShell } from "@/components/layout/site-shell";
import { DraftBanner } from "@/components/admin/draft-banner";
import { getMenu, getSetting } from "@/lib/cms/settings";
import { footerColumns, headerModel, type MenuDoc } from "@/lib/cms/site-content";
import { SIGNUP_URL } from "@/components/site/cta";
import { SiteExtras } from "@/components/analytics/site-extras";
import { analyticsDefaults, cspFor } from "@/lib/cms/analytics";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  // Original site loads Inter with the optical-size axis (opsz 14..32); without it text runs wider.
  axes: ["opsz"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://aigreentick.com"),
  title: {
    default: "AI GreenTick - Official WhatsApp Business & Sales Platform",
    template: "%s | AI GreenTick",
  },
  description:
    "Convert everyday customer WhatsApp conversations into repeat sales through official API automation, shared inboxes, broadcast campaigns, and smart AI chatbots.",
  // Each page points to its own address on the site URL; a page-level canonical (SEO screen) wins.
  alternates: { canonical: "./" },
  icons: {
    icon: "/assets/img/favicon.svg",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const a = analyticsDefaults();
  const [headerDoc, footerDoc, signupUrl, gscCode, ga4Id, clarityId, metaPixelId, adsId] = await Promise.all([
    getMenu<MenuDoc | null>("header", null),
    getMenu<MenuDoc | null>("footer", null),
    getSetting("signupUrl", SIGNUP_URL),
    getSetting("gscCode", a.gscCode),
    getSetting("ga4Id", a.ga4Id),
    getSetting("clarityId", a.clarityId),
    getSetting("metaPixelId", a.metaPixelId),
    getSetting("adsId", a.adsId),
  ]);
  const header = headerModel(headerDoc);
  // Only the hosts of the tags that are set. No tag set: no policy at all, the site stays as it was.
  // The policy is rendered inside the public shell (React hoists the meta into <head>), so /admin keeps its strict policy.
  const csp = cspFor({ ga4Id, clarityId, metaPixelId, adsId }, process.env.NODE_ENV !== "production");
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} ${playfair.variable} ${caveat.variable} h-full antialiased`}
    >
      {gscCode && (
        <head>
          <meta name="google-site-verification" content={gscCode} />
        </head>
      )}
      <body className="min-h-full flex flex-col bg-background text-body">
        <TooltipProvider>
          <SiteShell header={<SiteHeader groups={header.groups} order={header.order} links={header.links} signupUrl={signupUrl} />}
            footer={<SiteFooter columns={footerColumns(footerDoc)} signupUrl={signupUrl} />} floating={<>{csp && <meta httpEquiv="Content-Security-Policy" content={csp} />}<WhatsAppButton /><SiteExtras /></>}>
            {children}
          </SiteShell>
          <DraftBanner />
        </TooltipProvider>
      </body>
    </html>
  );
}
