"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { AdminProvider, useApi } from "./client";
import type { AdminNavItem } from "@/lib/admin/nav";

function Bar({ name, role }: { name: string; role: string }) {
  const api = useApi();
  return (
    <button
      className="sec"
      onClick={async () => {
        await api("/api/admin/auth/logout", "POST", {});
        window.location.href = "/admin/login";
      }}
    >
      Sign out ({name}, {role})
    </button>
  );
}

export function AdminShell({
  nav,
  csrf,
  permissions,
  name,
  role,
  children,
}: {
  nav: AdminNavItem[];
  csrf: string;
  permissions: string[];
  name: string;
  role: string;
  children: ReactNode;
}) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <AdminProvider csrf={csrf} permissions={permissions}>
      <header className="adm-top">
        <div className="adm-row" style={{ margin: 0 }}>
          <button className="adm-menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            Menu
          </button>
          <strong>AI GreenTick Admin</strong>
        </div>
        <Bar name={name} role={role} />
      </header>
      <div className="adm-body">
        <nav className={`adm-side${open ? " open" : ""}`} aria-label="Admin">
          {nav.map((n) => (
            <Link
              key={n.key}
              href={n.href}
              onClick={() => setOpen(false)}
              className={path === n.href || (n.href !== "/admin" && path.startsWith(n.href + "/")) ? "on" : ""}
            >
              {n.label}
              {n.status === "planned" && <small>soon</small>}
            </Link>
          ))}
        </nav>
        <main className="adm-main">{children}</main>
      </div>
    </AdminProvider>
  );
}
