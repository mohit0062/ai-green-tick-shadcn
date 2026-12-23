"use client";

import { useState } from "react";
import { Trash2Icon } from "lucide-react";
import { errText, useApi, useMessage } from "@/components/admin/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const STATUS_LABEL: Record<string, string> = { new: "New", read: "Read", handled: "Replied", spam: "Spam" };

/** Status change and delete for one submission. Only rendered for people who hold forms.manage. */
export function FormsActions({ id, status }: { id: number; status: string }) {
  const api = useApi();
  const m = useMessage();
  const [value, setValue] = useState(status);

  async function change(next: string) {
    const r = await api(`/api/admin/forms/${id}`, "PATCH", { status: next });
    if (r.ok) {
      setValue(next);
      m.ok(`Marked as ${STATUS_LABEL[next] ?? next}.`);
    } else m.err(errText(r));
  }

  async function remove() {
    if (!confirm("Delete this submission for good? This cannot be undone.")) return;
    const r = await api(`/api/admin/forms/${id}`, "DELETE");
    if (r.ok) window.location.href = "/admin/forms";
    else m.err(errText(r));
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>What happened to it?</CardTitle>
        <CardDescription>Keep track of which messages you already dealt with.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          {m.el}
          <Field>
            <FieldLabel id="fs-status-label">Mark this message as</FieldLabel>
            <ToggleGroup aria-labelledby="fs-status-label">
              {Object.entries(STATUS_LABEL).map(([k, l]) => (
                <ToggleGroupItem key={k} pressed={value === k} onClick={() => change(k)}>
                  {l}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </Field>
          <Field>
            <Button variant="destructive" onClick={remove} className="w-fit">
              <Trash2Icon data-icon="inline-start" />
              Delete this message
            </Button>
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>
  );
}
