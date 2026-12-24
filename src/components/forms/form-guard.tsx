"use client";

import * as React from "react";
import { trackEvent } from "@/lib/analytics/track";

type Result = { ok: true } | { ok: false; message: string };

/**
 * Sends a public form to /api/forms/<form>. The fill-time token is fetched when the form mounts and added to every post.
 * Errors come back as the server's own words; nothing is shown as success unless the server said "received".
 */
export function useFormSubmit(form: "contact" | "demo") {
  const [token, setToken] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");

  const refresh = React.useCallback(() => {
    setToken("");
    fetch(`/api/forms/token?form=${form}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => j?.ok && typeof j.data?.token === "string" && setToken(j.data.token))
      .catch(() => {});
  }, [form]);

  React.useEffect(() => refresh(), [refresh]);

  async function send(fields: Record<string, unknown>, hp: string): Promise<Result> {
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/forms/${form}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...fields, hp, ft: token || "none" }),
      });
      const j = await res.json().catch(() => null);
      if (j?.ok) {
        trackEvent("generate_lead", { form_name: form });
        return { ok: true };
      }
      const d = (j?.error?.details as { path: string; message: string }[] | undefined)?.map((x) => `${x.path}: ${x.message}`).join(" ");
      const message = j?.error?.message ? `${j.error.message}${d ? " " + d : ""}` : "We could not send your message. Please try again.";
      setError(message);
      refresh();
      return { ok: false, message };
    } catch {
      const message = "We could not reach the server. Check your connection and try again.";
      setError(message);
      return { ok: false, message };
    } finally {
      setBusy(false);
    }
  }

  return { send, busy, error, refresh };
}

/** Hidden trap for scripts. A person never sees or fills it; the server drops any post where it has text. */
export function Honeypot({ inputRef }: { inputRef: React.RefObject<HTMLInputElement | null> }) {
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
      <label>
        Leave this field empty
        <input ref={inputRef} type="text" name="website_url_hp" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

/** The error line shown under a form. */
export function FormError({ message }: { message: string }) {
  return message ? (
    <p role="alert" className="text-sm font-semibold text-red-600 sm:col-span-2">
      {message}
    </p>
  ) : null;
}
