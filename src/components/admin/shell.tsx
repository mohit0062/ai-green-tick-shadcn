"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState, type ComponentType, type ReactNode } from "react";
import {
  BriefcaseIcon,
  NewspaperIcon,
  MessageCircleIcon,
  MegaphoneIcon,
  BotIcon,
  InboxIcon,
  ShoppingCartIcon,
  GraduationCapIcon,
  HeartPulseIcon,
  UtensilsIcon,
  BuildingIcon,
  CalendarCheckIcon,
  ChevronDownIcon,
  ChevronsUpDownIcon,
  CodeIcon,
  HomeIcon,
  InfoIcon,
  PhoneIcon,
  TagIcon,
  DatabaseBackupIcon,
  FileTextIcon,
  HistoryIcon,
  ImageIcon,
  LayoutDashboardIcon,
  Link2Icon,
  LogOutIcon,
  MessageSquareIcon,
  SearchIcon,
  SettingsIcon,
  ShieldCheckIcon,
  UserRoundIcon,
  UsersIcon,
} from "lucide-react";
import { AdminProvider, useApi } from "./client";
import type { AdminNavItem } from "@/lib/admin/nav";
import { editPageHref, groupPages, type PageSummary } from "@/lib/admin/pages";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

type Icon = ComponentType<{ "data-icon"?: string; className?: string }>;

/** Plain-word menu in groups. Keys match src/lib/admin/nav.ts. A group or item the role may not use is not shown. */
const GROUPS: { id: string; label: string | null; collapsible?: boolean; items: { key: string; label: string; icon: Icon }[] }[] = [
  { id: "home", label: null, items: [{ key: "dashboard", label: "Dashboard", icon: LayoutDashboardIcon }] },
  { id: "website", label: "Website pages", items: [] },
  {
    id: "posts",
    label: "Blog",
    items: [
      { key: "blog", label: "Blog posts", icon: NewspaperIcon },
      { key: "case-studies", label: "Case studies", icon: BriefcaseIcon },
    ],
  },
  {
    id: "inbox",
    label: "Inbox",
    items: [
      { key: "forms", label: "Leads", icon: MessageSquareIcon },
      { key: "campaigns", label: "Campaigns", icon: MegaphoneIcon },
      { key: "media", label: "Pictures", icon: ImageIcon },
    ],
  },
  {
    id: "site",
    label: "Site",
    items: [
      { key: "menus", label: "Menus", icon: Link2Icon },
      { key: "seo", label: "Search appearance", icon: SearchIcon },
      { key: "settings", label: "Site settings", icon: SettingsIcon },
    ],
  },
  {
    id: "team",
    label: "Team",
    items: [
      { key: "users", label: "People", icon: UsersIcon },
      { key: "roles", label: "Roles", icon: ShieldCheckIcon },
    ],
  },
  {
    id: "advanced",
    label: "Advanced",
    collapsible: true,
    items: [
      { key: "backups", label: "Backups", icon: DatabaseBackupIcon },
      { key: "code", label: "Code editor", icon: CodeIcon },
      { key: "audit", label: "Change history", icon: HistoryIcon },
      { key: "content", label: "All page text", icon: FileTextIcon },
    ],
  },
];

const PAGE_ICONS: Record<string, Icon> = {
  home: HomeIcon,
  about: InfoIcon,
  pricing: TagIcon,
  contact: PhoneIcon,
  "book-a-demo": CalendarCheckIcon,
  "whatsapp-api": MessageCircleIcon,
  campaigns: MegaphoneIcon,
  chatbot: BotIcon,
  inbox: InboxIcon,
  "e-commerce": ShoppingCartIcon,
  education: GraduationCapIcon,
  healthcare: HeartPulseIcon,
  restaurants: UtensilsIcon,
  agencies: BuildingIcon,
  team: UsersIcon,
};

function isOn(path: string, href: string) {
  return href === "/admin" ? path === "/admin" : path === href || path.startsWith(href + "/");
}

function NavGroup({ g, path, activePage, unread }: { g: ResolvedGroup; path: string; activePage?: string; unread: number }) {
  const active = (i: ResolvedGroup["items"][number]) => isOn(path, i.href) && !((i.key === "content" || i.key === "pages") && activePage);
  const hasActive = g.items.some(active);
  const [open, setOpen] = useState(false);
  const shown = !g.collapsible || open || hasActive;
  return (
    <SidebarGroup>
      {g.label &&
        (g.collapsible ? (
          <button
            type="button"
            data-slot="sidebar-group-toggle"
            aria-expanded={shown}
            onClick={() => setOpen(!open)}
            className="flex min-h-11 w-full items-center justify-between rounded-md px-2 text-xs font-medium text-sidebar-foreground/70 outline-none hover:text-sidebar-foreground focus-visible:ring-2 focus-visible:ring-ring group-data-[state=collapsed]/sidebar:hidden"
          >
            {g.label}
            <ChevronDownIcon className={"size-4 transition-transform " + (shown ? "rotate-180" : "")} />
          </button>
        ) : (
          <SidebarGroupLabel>{g.label}</SidebarGroupLabel>
        ))}
      {shown && (
        <SidebarMenu>
          {g.items.map((i) => (
            <SidebarMenuItem key={i.key}>
              <SidebarMenuButton isActive={active(i)} title={i.label} render={<Link href={i.href} aria-current={active(i) ? "page" : undefined} />}>
                <i.icon data-icon="inline-start" />
                <span>{i.label}</span>
                {i.key === "forms" && unread > 0 && (
                  <SidebarMenuBadge>
                    {unread}
                    <span className="sr-only"> new</span>
                  </SidebarMenuBadge>
                )}
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      )}
    </SidebarGroup>
  );
}

function AppSidebar({ groups, pages, activePage, path, unread, name, role }: { groups: ResolvedGroup[]; pages: PageSummary[]; activePage?: string; path: string; unread: number; name: string; role: string }) {
  const { state: desktopState, isMobile } = useSidebar();
  const state = isMobile ? "expanded" : desktopState;
  return (
    <Sidebar aria-label="Admin menu">
      <SidebarHeader>
        <Link href="/admin" className="flex min-w-0 items-center gap-2 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {state === "collapsed" ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/assets/img/logo/ai-greentick-icon.svg" alt="AI GreenTick" width={28} height={28} className="size-7" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/assets/img/logo/ai-greentick-logo.svg" alt="AI GreenTick" width={140} height={32} className="h-8 w-auto" />
          )}
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {groups.map((g) =>
          g.id === "website" ? (
            pages.length > 0 && (
              <SidebarGroup key={g.id}>
                <SidebarGroupLabel>Website pages</SidebarGroupLabel>
                {groupPages(pages).map((pg) => (
                <div key={pg.id} role="group" aria-label={pg.label} className="mb-1">
                <p className="m-0 px-2 pt-1 text-[11px] font-medium uppercase tracking-wide text-sidebar-foreground/50 group-data-[state=collapsed]/sidebar:hidden">{pg.label}</p>
                <SidebarMenu>
                  {pg.pages.map((p) => {
                    const Icon = PAGE_ICONS[p.slug] ?? FileTextIcon;
                    const on = activePage === p.slug;
                    return (
                      <SidebarMenuItem key={p.slug}>
                        <SidebarMenuButton isActive={on} title={p.name} render={<Link href={editPageHref(p.slug)} aria-current={on ? "page" : undefined} />}>
                          <Icon data-icon="inline-start" />
                          <span>{p.name}</span>
                          <SidebarMenuBadge>
                            {p.sections}
                            <span className="sr-only"> sections</span>
                          </SidebarMenuBadge>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
                </div>
                ))}
              </SidebarGroup>
            )
          ) : (
            <NavGroup key={g.id} g={g} path={path} activePage={activePage} unread={unread} />
          ),
        )}
      </SidebarContent>
      <SidebarFooter>
        <p className="m-0 px-2 py-1 text-xs text-muted-foreground group-data-[state=collapsed]/sidebar:hidden">
          Signed in as {name} ({role})
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}

function AccountMenu({ name, role }: { name: string; role: string }) {
  const api = useApi();
  const initial = (name.trim()[0] || "A").toUpperCase();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account menu for ${name}`}
        className="flex items-center gap-2 rounded-lg p-1 text-left outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Avatar>
          <AvatarFallback className="bg-accent font-semibold text-accent-foreground">{initial}</AvatarFallback>
        </Avatar>
        <span className="hidden min-w-0 flex-col leading-tight md:flex">
          <span className="max-w-40 truncate text-sm font-medium text-foreground">{name}</span>
          <span className="max-w-40 truncate text-xs text-muted-foreground">{role}</span>
        </span>
        <ChevronsUpDownIcon className="hidden size-4 shrink-0 text-muted-foreground md:block" />
      </DropdownMenuTrigger>
      <DropdownMenuContent side="bottom" align="end" className="w-56 min-w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <span className="block text-sm font-medium text-foreground">{name}</span>
            <span className="block text-xs text-muted-foreground">{role}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem render={<Link href="/admin/account" />}>
            <UserRoundIcon />
            My account
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={async () => {
              await api("/api/admin/auth/logout", "POST", {});
              window.location.href = "/admin/login";
            }}
          >
            <LogOutIcon />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

type ResolvedGroup = { id: string; label: string | null; collapsible?: boolean; items: { key: string; label: string; icon: Icon; href: string }[] };

function Inner({
  groups,
  pages,
  unread,
  name,
  role,
  children,
}: {
  groups: ResolvedGroup[];
  pages: PageSummary[];
  unread: number;
  name: string;
  role: string;
  children: ReactNode;
}) {
  const path = usePathname();
  const q = useSearchParams().get("page");
  const editing = /^\/admin\/pages\/([^/]+)\/edit$/.exec(path)?.[1];
  const openPage = editing ? pages.find((p) => p.slug === editing) : path === "/admin/content" ? pages.find((p) => p.slug === q) : undefined;
  const { setOpenMobile } = useSidebar();
  // Close the phone menu after a page is picked.
  useEffect(() => setOpenMobile(false), [path, setOpenMobile]);

  const all = groups.flatMap((g) => g.items.map((i) => ({ ...i, group: g })));
  const current = all.filter((i) => isOn(path, i.href)).sort((a, b) => b.href.length - a.href.length)[0];
  // Editing a section is full width (form and live page side by side), so the page needs no side margins.
  const wide = /^\/admin\/content\/[^/]+/.test(path) || !!editing;
  const sub = path.startsWith("/admin/forms/") ? "Lead" : editing ? null : wide ? "Edit section" : null;

  return (
    <>
      <AppSidebar groups={groups} pages={pages} activePage={openPage?.slug} path={path} unread={unread} name={name} role={role} />
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b bg-background px-3 md:px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mx-1 h-5 self-center" />
          <Breadcrumb className="min-w-0">
            <BreadcrumbList className="flex-nowrap">
              {(openPage || current?.group.label) && (
                <>
                  <BreadcrumbItem className="hidden sm:inline-flex">{openPage ? "Website pages" : current?.group.label}</BreadcrumbItem>
                  <BreadcrumbSeparator className="hidden sm:block" />
                </>
              )}
              <BreadcrumbItem>
                {sub ? (
                  <BreadcrumbLink render={<Link href={current!.href} />}>{current?.label}</BreadcrumbLink>
                ) : (
                  <BreadcrumbPage>{openPage?.name ?? current?.label ?? (path.startsWith("/admin/pages") ? "All website pages" : path === "/admin/account" ? "My account" : "Admin")}</BreadcrumbPage>
                )}
              </BreadcrumbItem>
              {sub && (
                <>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>{sub}</BreadcrumbPage>
                  </BreadcrumbItem>
                </>
              )}
            </BreadcrumbList>
          </Breadcrumb>
          <div className="ml-auto">
            <AccountMenu name={name} role={role} />
          </div>
        </header>
        <main className={wide ? "flex flex-1 flex-col" : "mx-auto flex w-full max-w-6xl flex-1 flex-col p-4 pb-16 md:p-6 md:pb-16"}>{children}</main>
      </SidebarInset>
    </>
  );
}

export function AdminShell({
  nav,
  pages = [],
  csrf,
  permissions,
  name,
  role,
  unread = 0,
  children,
}: {
  nav: AdminNavItem[];
  pages?: PageSummary[];
  csrf: string;
  permissions: string[];
  name: string;
  role: string;
  unread?: number;
  children: ReactNode;
}) {
  const allowed = new Map(nav.map((n) => [n.key, n]));
  const groups: ResolvedGroup[] = GROUPS.map((g) => ({
    ...g,
    items: g.items.filter((i) => allowed.has(i.key)).map((i) => ({ ...i, href: allowed.get(i.key)!.href })),
  })).filter((g) => g.items.length || g.id === "website");
  return (
    <AdminProvider csrf={csrf} permissions={permissions}>
      <SidebarProvider>
        <Inner groups={groups} pages={pages} unread={unread} name={name} role={role}>
          {children}
        </Inner>
      </SidebarProvider>
    </AdminProvider>
  );
}
