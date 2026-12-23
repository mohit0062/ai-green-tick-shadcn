import type { Metadata } from "next";
import { Inter, Playfair_Display, Caveat, Sora } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { SiteShell } from "@/components/layout/site-shell";
import { DraftBanner } from "@/components/admin/draft-banner";
import { getMenu } from "@/lib/cms/settings";
import { VISIBLE_NAV_GROUPS } from "@/content/navigation";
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
  icons: {
    icon: "/assets/img/favicon.svg",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerMenu = await getMenu("header", VISIBLE_NAV_GROUPS);
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} ${playfair.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-body">
        <TooltipProvider>
          <SiteShell header={<SiteHeader groups={headerMenu} />} footer={<SiteFooter />} floating={<WhatsAppButton />}>
            {children}
          </SiteShell>
          <DraftBanner />
        </TooltipProvider>
      </body>
    </html>
  );
}
