"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { CircleCheckIcon, TriangleAlertIcon } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export type ApiError = { message: string; details?: { path: string; message: string }[] };
export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: ApiError };

type Ctx = { csrf: string; permissions: string[] };
const AdminCtx = createContext<Ctx | null>(null);

export function AdminProvider({ csrf, permissions, children }: { csrf: string; permissions: string[]; children: ReactNode }) {
  const value = useMemo(() => ({ csrf, permissions }), [csrf, permissions]);
  return <AdminCtx.Provider value={value}>{children}</AdminCtx.Provider>;
}

export function useAdmin(): Ctx {
  const c = useContext(AdminCtx);
  if (!c) throw new Error("useAdmin must be used inside AdminProvider.");
  return c;
}

/** Text for a failed result, with the field problems when the server sent them. */
export function errText(r: ApiResult<unknown>): string {
  if (r.ok) return "";
  const d = r.error.details?.map((x) => (x.path ? `${x.path}: ${x.message}` : x.message)).join(" ");
  return d ? `${r.error.message} ${d}` : r.error.message;
}

/** fetch wrapper: same-origin, JSON, sends the CSRF token on every call. A 401 sends the user to the sign-in page. */
export function useApi() {
  const { csrf } = useAdmin();
  return useCallback(
    async function api<T = unknown>(path: string, method = "GET", body?: unknown): Promise<ApiResult<T>> {
      try {
        const res = await fetch(path, {
          method,
          credentials: "same-origin",
          headers: { "content-type": "application/json", "x-csrf-token": csrf },
          body: body === undefined ? undefined : JSON.stringify(body),
        });
        if (res.status === 401) {
          window.location.href = "/admin/login";
          return { ok: false, error: { message: "Your session ended. Sign in again." } };
        }
        const j = (await res.json()) as ApiResult<T>;
        return j && typeof j.ok === "boolean" ? j : { ok: false, error: { message: "Unexpected answer from the server." } };
      } catch {
        return { ok: false, error: { message: "Could not reach the server." } };
      }
    },
    [csrf],
  );
}

/** One status line. Render `el` where the message should appear. */
export function useMessage() {
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const ok = useCallback((text: string) => setMsg({ kind: "ok", text }), []);
  const err = useCallback((text: string) => setMsg({ kind: "err", text }), []);
  const el = msg ? (
    <Alert variant={msg.kind === "err" ? "destructive" : "success"} role={msg.kind === "err" ? "alert" : "status"}>
      {msg.kind === "err" ? <TriangleAlertIcon /> : <CircleCheckIcon />}
      <AlertDescription className={msg.kind === "err" ? undefined : "text-accent-foreground"}>{msg.text}</AlertDescription>
    </Alert>
  ) : null;
  return { ok, err, el };
}
