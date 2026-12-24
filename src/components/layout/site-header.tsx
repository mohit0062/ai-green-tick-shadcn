"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CtaLink, DEMO_URL, SIGNUP_URL } from "@/components/site/cta-link";
import { SiteImage } from "@/components/site/site-image";
import {
  VISIBLE_NAV_GROUPS as NAV_GROUPS,
  NAV_LINKS,
  NAV_ORDER,
  type NavFeature,
  type NavGroup,
} from "@/content/navigation";
import { cn } from "@/lib/utils";

const navItem =
  "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[15px] font-medium text-heading outline-none transition-colors hover:bg-mint-soft hover:text-brand focus-visible:ring-3 focus-visible:ring-teal/30";
const navActive = "bg-mint-soft font-semibold text-brand";

const isActive = (pathname: string, href: string) =>
  pathname === href || (href !== "/" && pathname.startsWith(href + "/"));

function Logo({ className }: { className?: string }) {
  return (
    <SiteImage
      src="/assets/img/logo/ai-greentick-logo.svg"
      alt="AI GreenTick"
      priority
      className={cn("h-12 w-auto", className)}
    />
  );
}

/** Featured banner on the right of a mega-menu dropdown. */
function NavBanner({ feature }: { feature: NavFeature }) {
  return (
    <DropdownMenuItem
      render={<Link href={feature.href} />}
      className="group/banner relative flex cursor-pointer flex-col items-stretch gap-0 overflow-hidden rounded-xl bg-[linear-gradient(150deg,var(--color-brand)_0%,var(--color-brand-dark)_55%,var(--color-ink)_100%)] p-0 text-white focus:bg-[linear-gradient(150deg,var(--color-brand)_0%,var(--color-brand-dark)_55%,var(--color-ink)_100%)] focus:text-white"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -top-16 -right-16 size-44 rounded-full bg-action/25 blur-2xl"
      />
      <span className="relative flex flex-col gap-1.5 p-5 pb-4">
        <span className="font-heading text-[11px] font-bold tracking-wider text-action uppercase">
          {feature.eyebrow}
        </span>
        <span className="font-heading text-base leading-snug font-bold text-white">
          {feature.title}
        </span>
        <span className="text-xs leading-relaxed text-white/70">
          {feature.text}
        </span>
      </span>
      <span className="relative mx-5 overflow-hidden rounded-t-lg border border-b-0 border-white/15 bg-white shadow-[0_-8px_24px_rgb(0_0_0/0.25)]">
        <SiteImage
          src={feature.image}
          alt=""
          width={1702}
          height={866}
          sizes="260px"
          className="h-[120px] w-full object-cover object-left-top transition-transform duration-500 group-hover/banner:scale-[1.04]"
        />
      </span>
      <span className="relative flex items-center justify-between bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur">
        {feature.cta}
        <i
          className="fa-solid fa-arrow-right text-xs transition-transform group-hover/banner:translate-x-1"
          aria-hidden
        />
      </span>
    </DropdownMenuItem>
  );
}

function DesktopGroup({
  group,
  pathname,
}: {
  group: NavGroup;
  pathname: string;
}) {
  // An item that is also a top-level link must not light up its group.
  const active = group.items.some(
    (i) => isActive(pathname, i.href) && !NAV_LINKS.some((l) => l.href === i.href),
  );
  const rich = group.items.some((i) => i.description);
  const [open, setOpen] = React.useState(false);
  const openedBy = React.useRef<string>("");
  return (
    <DropdownMenu
      open={open}
      onOpenChange={(next, details) => {
        // A click on the label right after hover-opened the menu must keep it
        // open (it used to toggle it shut). The next click closes it.
        if (!next && details.reason === "trigger-press" && openedBy.current === "trigger-hover") {
          details.cancel();
          openedBy.current = "trigger-press";
          return;
        }
        openedBy.current = next ? details.reason : "";
        setOpen(next);
      }}
    >
      <DropdownMenuTrigger
        openOnHover
        delay={60}
        closeDelay={180}
        className={cn(
          navItem,
          active && navActive,
          "data-popup-open:bg-mint-soft data-popup-open:text-brand",
        )}
      >
        {group.label}
        <i
          className="fa-solid fa-chevron-down text-[10px] opacity-70"
          aria-hidden
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className={cn(
          "rounded-2xl border border-line p-2 shadow-float",
          group.feature
            ? group.columns === 2
              ? "grid w-[820px] grid-cols-[1fr_280px] gap-2"
              : "grid w-[640px] grid-cols-[1fr_280px] gap-2"
            : rich
              ? "w-[380px]"
              : "w-[240px]",
        )}
      >
        <div className={cn(group.columns === 2 ? "grid grid-cols-2 content-start gap-x-1" : "flex flex-col")}>
          {group.items.map((item) => (
            <DropdownMenuItem
              key={item.title}
              render={<Link href={item.href} />}
              className={cn(
                "flex w-full cursor-pointer items-start gap-3 rounded-xl p-2.5 focus:bg-mint-soft",
                isActive(pathname, item.href) && "bg-mint-soft",
              )}
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-mint text-brand">
                <i className={cn(item.icon, "text-sm")} aria-hidden />
              </span>
              <span
                className={cn(
                  "flex flex-col",
                  !item.description && "self-center",
                )}
              >
                <span className="text-sm font-semibold text-heading">
                  {item.title}
                </span>
                {item.description && (
                  <span className="mt-0.5 text-xs text-body">
                    {item.description}
                  </span>
                )}
              </span>
            </DropdownMenuItem>
          ))}
        </div>
        {group.feature && <NavBanner feature={group.feature} />}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function SiteHeader({
  groups = NAV_GROUPS,
  order = NAV_ORDER,
  links = NAV_LINKS,
  signupUrl = SIGNUP_URL,
}: { groups?: typeof NAV_GROUPS; order?: string[]; links?: { title: string; href: string }[]; signupUrl?: string } = {}) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-line bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1460px] items-center justify-between gap-6 px-5 lg:px-8">
        <Link href="/" aria-label="AI GreenTick home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {order.map((label) => {
            const g = groups.find((x) => x.label === label);
            if (g) return <DesktopGroup key={label} group={g} pathname={pathname} />;
            const l = links.find((x) => x.title === label);
            if (!l) return null;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(navItem, isActive(pathname, l.href) && navActive)}
                aria-current={isActive(pathname, l.href) ? "page" : undefined}
              >
                {l.title}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex xl:gap-3">
          <CtaLink
            href={DEMO_URL}
            variant="fintechOutline"
            icon={false}
            className="h-10 px-4 text-sm"
          >
            Book a Demo
          </CtaLink>
          <CtaLink href={signupUrl} className="h-10 px-5 text-sm">
            Get Started
          </CtaLink>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            aria-label="Open menu"
            className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-white text-heading hover:bg-mint-soft lg:hidden"
          >
            <i className="fa-solid fa-bars" aria-hidden />
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[320px] overflow-y-auto p-6 sm:w-[380px]"
          >
            <SheetHeader className="border-b border-line p-0 pb-4 text-left">
              <SheetTitle>
                <Logo className="h-11" />
              </SheetTitle>
            </SheetHeader>
            <nav aria-label="Mobile" className="mt-6 flex flex-col gap-6">
              {order.map((label) => {
                const g = groups.find((x) => x.label === label);
                if (!g) {
                  // Plain top-level link (Pricing), in the same order as the desktop menu.
                  const l = links.find((x) => x.title === label);
                  if (!l) return null;
                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "rounded-lg border-y border-line px-3 py-3 text-sm font-semibold text-heading hover:bg-mint-soft",
                        isActive(pathname, l.href) && navActive,
                      )}
                    >
                      {l.title}
                    </Link>
                  );
                }
                return (
                  <div key={g.label}>
                    <p className="mb-2 font-heading text-xs font-bold tracking-wider text-teal uppercase">
                      {g.label}
                    </p>
                    <div className="flex flex-col gap-1">
                      {g.items.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-heading hover:bg-mint-soft hover:text-brand",
                            isActive(pathname, item.href) && navActive,
                          )}
                        >
                          <i className={cn(item.icon, "w-4 text-center text-teal")} aria-hidden />
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
              <div className="flex flex-col gap-3">
                <CtaLink
                  href={DEMO_URL}
                  variant="fintechOutline"
                  icon={false}
                  className="w-full"
                >
                  Book a Demo
                </CtaLink>
                <CtaLink href={signupUrl} className="w-full">
                  Get Started
                </CtaLink>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
