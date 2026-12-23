"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AdminProvider, useApi } from "./client";
import type { AdminNavItem } from "@/lib/admin/nav";

/** Plain-word menu: five jobs on the top bar, the detail pages in a second bar. Keys match src/lib/admin/nav.ts. */
const GROUPS: { id: string; label: string; items: { key: string; label: string }[] }[] = [
  { id: "home", label: "Home", items: [{ key: "dashboard", label: "Home" }] },
  {
    id: "website",
    label: "Website",
    items: [
      { key: "content", label: "Page text" },
      { key: "menus", label: "Menus" },
      { key: "seo", label: "Search appearance" },
      { key: "pages", label: "Pages" },
    ],
  },
  { id: "messages", label: "Messages", items: [{ key: "forms", label: "Messages" }] },
  { id: "pictures", label: "Pictures", items: [{ key: "media", label: "Pictures" }] },
  {
    id: "team",
    label: "Team",
    items: [
      { key: "users", label: "People" },
      { key: "roles", label: "Roles" },
      { key: "audit", label: "Change history" },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    items: [
      { key: "settings", label: "Site settings" },
      { key: "backups", label: "Backups" },
      { key: "code", label: "Code editor (advanced)" },
    ],
  },
];

function isOn(path: string, href: string) {
  return href === "/admin" ? path === "/admin" : path === href || path.startsWith(href + "/");
}

function UserMenu({ name, role }: { name: string; role: string }) {
  const api = useApi();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent) {
        if (e.key === "Escape") setOpen(false);
      } else if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);
  return (
    <div className="adm-user" ref={ref}>
      <button className="adm-avatar" aria-label={`Account menu for ${name}`} aria-expanded={open} aria-haspopup="true" onClick={() => setOpen(!open)}>
        {(name.trim()[0] || "A").toUpperCase()}
      </button>
      {open && (
        <div className="adm-user-pop">
          <p>
            <strong style={{ color: "var(--adm-ink)" }}>{name}</strong>
          </p>
          <p>
            <small>{role}</small>
          </p>
          <button
            className="sec"
            style={{ width: "100%", marginTop: 8 }}
            onClick={async () => {
              await api("/api/admin/auth/logout", "POST", {});
              window.location.href = "/admin/login";
            }}
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}

export function AdminShell({
  nav,
  csrf,
  permissions,
  name,
  role,
  unread = 0,
  children,
}: {
  nav: AdminNavItem[];
  csrf: string;
  permissions: string[];
  name: string;
  role: string;
  unread?: number;
  children: ReactNode;
}) {
  const path = usePathname();
  const allowed = new Map(nav.map((n) => [n.key, n]));
  const groups = GROUPS.map((g) => ({
    ...g,
    items: g.items.filter((i) => allowed.has(i.key)).map((i) => ({ ...i, href: allowed.get(i.key)!.href })),
  })).filter((g) => g.items.length);
  const active = groups.find((g) => g.items.some((i) => isOn(path, i.href)));
  // Editing a section is full width (form and live page side by side), so the page needs no side margins.
  const wide = /^\/admin\/content\/[^/]+/.test(path);
  // On a phone the top menu scrolls sideways. Keep the current page's tab in view.
  useEffect(() => {
    document.querySelectorAll<HTMLElement>(".adm-menu [aria-current], .adm-subbar [aria-current]").forEach((el) => el.scrollIntoView({ block: "nearest", inline: "center" }));
  }, [path]);
  return (
    <AdminProvider csrf={csrf} permissions={permissions}>
      <header className="adm-top">
        <div className="adm-top-row">
          <Link href="/admin" className="adm-brand">
            AI GreenTick
          </Link>
          <nav className="adm-menu" aria-label="Main">
            {groups.map((g) => (
              <Link key={g.id} href={g.items[0].href} aria-current={active?.id === g.id ? "page" : undefined}>
                {g.label}
                {g.id === "messages" && unread > 0 && (
                  <span className="adm-count">
                    {unread}
                    <span className="adm-sr"> new</span>
                  </span>
                )}
              </Link>
            ))}
          </nav>
          <UserMenu name={name} role={role} />
        </div>
        {active && active.items.length > 1 && (
          <nav className="adm-subbar" aria-label={active.label}>
            {active.items.map((i) => (
              <Link key={i.key} href={i.href} aria-current={isOn(path, i.href) ? "page" : undefined}>
                {i.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main className={`adm-main${wide ? " wide" : ""}`}>{children}</main>
    </AdminProvider>
  );
}
