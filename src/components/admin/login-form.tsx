"use client";

import { useState } from "react";
import type { ApiResult } from "./client";

export function LoginForm() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        const f = new FormData(e.currentTarget);
        try {
          const res = await fetch("/api/admin/auth/login", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ email: f.get("email"), password: f.get("password") }),
          });
          const j = (await res.json()) as ApiResult<unknown>;
          if (j.ok) window.location.href = "/admin";
          else setError(j.error.message);
        } catch {
          setError("Could not reach the server.");
        }
        setBusy(false);
      }}
    >
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" autoComplete="username" required />
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" autoComplete="current-password" required />
      {error && (
        <div className="adm-msg err" role="alert">
          {error}
        </div>
      )}
      <div className="adm-row">
        <button type="submit" disabled={busy}>
          {busy ? "Signing in..." : "Sign in"}
        </button>
      </div>
    </form>
  );
}
