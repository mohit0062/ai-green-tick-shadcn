/** The admin sidebar. One list, so a later step only changes `status` and replaces the page file. */
export type AdminNavItem = {
  key: string;
  label: string;
  href: string;
  /** Permission needed to see the item and open the page. Missing = any signed-in user. */
  permission?: string;
  status: "live" | "planned";
  /** The build step that owns the page. Shown on the placeholder of a planned item. */
  owner: string;
};

export const ADMIN_NAV: AdminNavItem[] = [
  { key: "dashboard", label: "Dashboard", href: "/admin", status: "live", owner: "foundation" },
  { key: "content", label: "Content", href: "/admin/content", permission: "content.read", status: "live", owner: "foundation" },
  { key: "pages", label: "Pages", href: "/admin/pages", permission: "content.read", status: "planned", owner: "pages" },
  { key: "menus", label: "Menus", href: "/admin/menus", permission: "content.read", status: "planned", owner: "menus" },
  { key: "media", label: "Media", href: "/admin/media", permission: "content.read", status: "planned", owner: "media" },
  { key: "seo", label: "SEO", href: "/admin/seo", permission: "content.read", status: "planned", owner: "seo" },
  { key: "forms", label: "Form data", href: "/admin/forms", permission: "content.read", status: "planned", owner: "forms" },
  { key: "settings", label: "Settings", href: "/admin/settings", permission: "roles.manage", status: "planned", owner: "settings" },
  { key: "code", label: "Code editor", href: "/admin/code", permission: "roles.manage", status: "planned", owner: "code editor" },
  { key: "backups", label: "Backups", href: "/admin/backups", permission: "roles.manage", status: "planned", owner: "backups" },
  { key: "users", label: "Users", href: "/admin/users", permission: "users.read", status: "live", owner: "foundation" },
  { key: "roles", label: "Roles", href: "/admin/roles", permission: "roles.read", status: "live", owner: "foundation" },
  { key: "audit", label: "Audit log", href: "/admin/audit", permission: "audit.read", status: "live", owner: "foundation" },
];
