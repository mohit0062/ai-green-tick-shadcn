"use client";

import { useState } from "react";
import { SaveIcon, Trash2Icon } from "lucide-react";
import { errText, useApi, useMessage } from "@/components/admin/client";
import { NativeSelect } from "@/components/admin/native-select";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const STAGES: [string, string][] = [
  ["new", "New"],
  ["contacted", "Contacted"],
  ["demo_booked", "Demo booked"],
  ["won", "Won"],
  ["lost", "Lost"],
  ["spam", "Spam"],
];

type Lead = { id: number; status: string; assigned_to: number | null; follow_up_on: string | null; deal_value: number | null; notes: string };

/** Stage, owner, follow-up day, deal value and notes for one lead, plus delete. `canEdit` = leads.edit, `canDelete` = forms.manage. */
export function FormsActions({ lead, users, canEdit, canDelete }: { lead: Lead; users: { id: number; name: string }[]; canEdit: boolean; canDelete: boolean }) {
  const api = useApi();
  const m = useMessage();
  const [stage, setStage] = useState(lead.status);
  const [owner, setOwner] = useState(lead.assigned_to ? String(lead.assigned_to) : "");
  const [follow, setFollow] = useState(lead.follow_up_on ?? "");
  const [value, setValue] = useState(lead.deal_value == null ? "" : String(lead.deal_value));
  const [notes, setNotes] = useState(lead.notes);
  const [busy, setBusy] = useState(false);

  async function save() {
    const amount = value.trim() === "" ? null : Number(value.replace(/[,\s]/g, ""));
    if (amount !== null && (!Number.isInteger(amount) || amount < 0)) {
      m.err("Deal value must be a whole number of rupees, like 25000.");
      return;
    }
    setBusy(true);
    const r = await api(`/api/admin/forms/${lead.id}`, "PATCH", { status: stage, assigned_to: owner ? Number(owner) : null, follow_up_on: follow || null, deal_value: amount, notes });
    setBusy(false);
    if (r.ok) m.ok("Saved.");
    else m.err(errText(r));
  }

  async function remove() {
    if (!confirm("Delete this lead for good? This cannot be undone.")) return;
    const r = await api(`/api/admin/forms/${lead.id}`, "DELETE");
    if (r.ok) window.location.href = "/admin/forms";
    else m.err(errText(r));
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Follow this lead</CardTitle>
        <CardDescription>{canEdit ? "Keep track of where this lead is. Every change is saved in the change history." : "You can read this lead but not change it."}</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          {m.el}
          <Field>
            <FieldLabel id="ld-stage-label">Stage</FieldLabel>
            <ToggleGroup aria-labelledby="ld-stage-label" className="flex-wrap">
              {STAGES.map(([k, l]) => (
                <ToggleGroupItem key={k} pressed={stage === k} disabled={!canEdit} onClick={() => setStage(k)}>
                  {l}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="ld-owner">Who looks after it</FieldLabel>
            <NativeSelect id="ld-owner" value={owner} disabled={!canEdit} onChange={(e) => setOwner(e.target.value)}>
              <option value="">Nobody yet</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </NativeSelect>
          </Field>
          <Field>
            <FieldLabel htmlFor="ld-follow">Follow up on</FieldLabel>
            <Input id="ld-follow" type="date" value={follow} disabled={!canEdit} onChange={(e) => setFollow(e.target.value)} />
          </Field>
          <Field>
            <FieldLabel htmlFor="ld-value">Deal value (₹)</FieldLabel>
            <Input id="ld-value" inputMode="numeric" value={value} disabled={!canEdit} onChange={(e) => setValue(e.target.value)} placeholder="For example 25000" />
            <FieldDescription>What this customer pays you. The Campaigns screen adds up the value of Won leads.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="ld-notes">Notes</FieldLabel>
            <Textarea id="ld-notes" rows={5} maxLength={5000} value={notes} disabled={!canEdit} onChange={(e) => setNotes(e.target.value)} placeholder="What was said, what to do next" />
          </Field>
          {canEdit && (
            <Field>
              <Button onClick={save} disabled={busy} className="w-fit">
                <SaveIcon data-icon="inline-start" />
                Save
              </Button>
            </Field>
          )}
          {canDelete && (
            <Field>
              <Button variant="destructive" onClick={remove} className="w-fit">
                <Trash2Icon data-icon="inline-start" />
                Delete this lead
              </Button>
            </Field>
          )}
        </FieldGroup>
      </CardContent>
    </Card>
  );
}
