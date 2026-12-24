"use client";

import { useState } from "react";
import { RotateCcwIcon, SaveIcon } from "lucide-react";
import { errText, useAdmin, useApi, useMessage } from "./client";
import { PageHeader } from "./page-header";
import { SETTING_KEYS, SETTING_LABELS, type SettingKey, type Settings } from "@/lib/cms/site-content";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { ANALYTICS_KEYS, ANALYTICS_LABELS } from "@/lib/cms/analytics";

const isAnalytics = (k: SettingKey) => (ANALYTICS_KEYS as readonly string[]).includes(k);

type Loaded = { values: Settings; defaults: Settings; custom: SettingKey[] };

export function SiteSettingsEditor({ initial }: { initial: Loaded }) {
  const api = useApi();
  const m = useMessage();
  const { permissions } = useAdmin();
  const canEdit = permissions.includes("settings.manage");
  const [data, setData] = useState(initial);
  const [f, setF] = useState<Settings>(initial.values);
  const [busy, setBusy] = useState(false);

  async function save() {
    setBusy(true);
    const r = await api<Loaded>("/api/admin/settings", "PUT", f);
    setBusy(false);
    if (r.ok) {
      setData(r.data);
      m.ok("Saved. The site shows it now.");
    } else m.err(`Not saved. ${errText(r)} Check the fields and try again.`);
  }

  async function reset() {
    if (!confirm("Go back to the built-in values?")) return;
    setBusy(true);
    const r = await api<Loaded>("/api/admin/settings", "DELETE");
    setBusy(false);
    if (r.ok) {
      setData(r.data);
      setF(r.data.values);
      m.ok("Back to the built-in values.");
    } else m.err(errText(r));
  }

  return (
    <>
      <PageHeader title="Site settings" description="Contact details and links used across the whole website. Changes go live as soon as you save." />
      <Card className="max-w-3xl">
        <CardHeader>
          <CardTitle>Contact details and links</CardTitle>
          <CardDescription>{canEdit ? "Change a value, then press Save settings." : "You can look at these, but your role cannot change them."}</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            {m.el}
            {SETTING_KEYS.filter((k) => !isAnalytics(k)).map((k) => (
              <Field key={k}>
                <FieldLabel htmlFor={`set-${k}`}>{SETTING_LABELS[k].label}</FieldLabel>
                {SETTING_LABELS[k].textarea ? (
                  <Textarea id={`set-${k}`} value={f[k]} disabled={!canEdit} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
                ) : (
                  <Input id={`set-${k}`} className="h-9" value={f[k]} disabled={!canEdit} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
                )}
                {SETTING_LABELS[k].help && <FieldDescription>{SETTING_LABELS[k].help}</FieldDescription>}
              </Field>
            ))}
          </FieldGroup>
        </CardContent>
        <CardHeader className="border-t pt-6">
          <CardTitle>Analytics and tracking</CardTitle>
          <CardDescription>
            Each tool turns on only when its ID is filled in, and only for visitors who accept cookies. With all fields empty the site shows no cookie notice and loads nothing.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            {ANALYTICS_KEYS.map((k) => (
              <Field key={k}>
                <FieldLabel htmlFor={`set-${k}`}>{ANALYTICS_LABELS[k].label}</FieldLabel>
                <Input id={`set-${k}`} className="h-9" value={f[k]} placeholder={ANALYTICS_LABELS[k].placeholder} disabled={!canEdit} autoComplete="off" onChange={(e) => setF({ ...f, [k]: e.target.value })} />
                <FieldDescription>{ANALYTICS_LABELS[k].help}</FieldDescription>
              </Field>
            ))}
          </FieldGroup>
        </CardContent>
        {canEdit && (
          <CardFooter className="flex-wrap gap-2">
            <Button size="lg" disabled={busy} onClick={save}>
              <SaveIcon data-icon="inline-start" />
              Save settings
            </Button>
            <Button type="button" variant="outline" size="lg" disabled={busy || !data.custom.length} onClick={reset}>
              <RotateCcwIcon data-icon="inline-start" />
              Go back to the built-in values
            </Button>
          </CardFooter>
        )}
      </Card>
    </>
  );
}
