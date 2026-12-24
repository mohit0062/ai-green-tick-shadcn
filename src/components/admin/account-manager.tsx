"use client";

import { useState, type FormEvent } from "react";
import { LogOutIcon, KeyRoundIcon } from "lucide-react";
import { errText, useApi, useMessage } from "./client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function AccountManager({ name, email, role }: { name: string; email: string; role: string }) {
  const api = useApi();
  const pw = useMessage();
  const all = useMessage();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [again, setAgain] = useState("");
  const [busy, setBusy] = useState(false);

  async function changePassword(e: FormEvent) {
    e.preventDefault();
    if (next !== again) return pw.err("The new password and the confirmation are not the same.");
    setBusy(true);
    const r = await api("/api/admin/auth/password", "POST", { currentPassword: current, newPassword: next });
    setBusy(false);
    if (!r.ok) return pw.err(errText(r));
    window.location.href = "/admin/login"; // every session ended, this one too
  }

  async function signOutEverywhere() {
    if (!window.confirm("Sign out on all devices, including this one?")) return;
    const r = await api("/api/admin/auth/logout-all", "POST", {});
    if (!r.ok) return all.err(errText(r));
    window.location.href = "/admin/login";
  }

  return (
    <div className="flex max-w-2xl flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>You</CardTitle>
          <CardDescription>
            {name}, {email}. Role: {role}.
          </CardDescription>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Change my password</CardTitle>
          <CardDescription>After the change you are signed out everywhere, including here. Sign in again with the new password.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={changePassword} className="flex flex-col gap-4">
            {pw.el}
            <Field>
              <FieldLabel htmlFor="acc-current">Current password</FieldLabel>
              <Input id="acc-current" type="password" className="h-9" autoComplete="current-password" required value={current} onChange={(e) => setCurrent(e.target.value)} />
            </Field>
            <Field>
              <FieldLabel htmlFor="acc-new">New password</FieldLabel>
              <Input id="acc-new" type="password" className="h-9" autoComplete="new-password" required minLength={12} value={next} onChange={(e) => setNext(e.target.value)} />
              <FieldDescription>At least 12 characters, and different from the current one.</FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="acc-again">Type the new password again</FieldLabel>
              <Input id="acc-again" type="password" className="h-9" autoComplete="new-password" required value={again} onChange={(e) => setAgain(e.target.value)} />
            </Field>
            <div>
              <Button type="submit" disabled={busy}>
                <KeyRoundIcon data-icon="inline-start" />
                Change password
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sign out on all devices</CardTitle>
          <CardDescription>Use this if you lost a phone or laptop, or left your account open on a shared computer.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {all.el}
          <div>
            <Button variant="destructive" onClick={signOutEverywhere}>
              <LogOutIcon data-icon="inline-start" />
              Sign out on all devices
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
