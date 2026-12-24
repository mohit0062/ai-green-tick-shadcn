"use client";

import { useState } from "react";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { errText, useApi, useMessage } from "./client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Role = { id: number; key: string; name: string; description: string; builtin: boolean; permissions: string[]; userCount: number };
type Perm = { key: string; description: string; group: string };

export function RolesManager({ roles, permissions, canManage }: { roles: Role[]; permissions: Perm[]; canManage: boolean }) {
  const api = useApi();
  const m = useMessage();
  const [confirm, setConfirm] = useState("");
  const [editing, setEditing] = useState<{ id: number | null; name: string; description: string; permissions: string[] } | null>(null);

  async function save() {
    if (!editing) return;
    if (!confirm) return m.err("Type your own password first.");
    const body = { name: editing.name, description: editing.description, permissions: editing.permissions, confirmPassword: confirm };
    const r = editing.id ? await api(`/api/admin/roles/${editing.id}`, "PUT", body) : await api("/api/admin/roles", "POST", body);
    if (r.ok) {
      m.ok("Saved.");
      setTimeout(() => window.location.reload(), 600);
    } else m.err(errText(r));
  }
  async function remove(id: number) {
    if (!confirm) return m.err("Type your own password first.");
    if (!window.confirm("Delete this role?")) return;
    const r = await api(`/api/admin/roles/${id}`, "DELETE", { confirmPassword: confirm });
    if (r.ok) window.location.reload();
    else m.err(errText(r));
  }

  const groups = [...new Set(permissions.map((p) => p.group))];
  return (
    <div className="flex flex-col gap-6">
      {m.el}
      {canManage && (
        <Card>
          <CardHeader>
            <CardTitle>Confirm it is you</CardTitle>
            <CardDescription>Type your own password once. It is needed to add, change or delete a role.</CardDescription>
          </CardHeader>
          <CardContent>
            <Field className="max-w-sm">
              <FieldLabel htmlFor="cp">Your password</FieldLabel>
              <Input id="cp" type="password" className="h-9" autoComplete="current-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            </Field>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {roles.map((r) => (
          <Card key={r.id}>
            <CardHeader>
              <CardTitle>{r.name}</CardTitle>
              <CardDescription>
                {r.description} ({r.userCount} {r.userCount === 1 ? "person" : "people"})
              </CardDescription>
              {r.builtin && (
                <CardAction>
                  <Badge variant="secondary">Built-in</Badge>
                </CardAction>
              )}
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {r.key === "super_admin" ? "Can do everything, including things added later." : r.permissions.length ? `Can do ${r.permissions.length} things.` : "Can do nothing yet."}
              {r.key !== "super_admin" && r.permissions.length > 0 && (
                <details className="mt-2">
                  <summary className="flex min-h-11 cursor-pointer items-center text-foreground">See the list</summary>
                  <p className="m-0 break-words">{r.permissions.join(", ")}</p>
                </details>
              )}
            </CardContent>
            {canManage && !r.builtin && (
              <CardFooter className="flex-wrap gap-2 bg-transparent">
                <Button variant="outline" onClick={() => setEditing({ id: r.id, name: r.name, description: r.description, permissions: r.permissions })}>
                  Edit
                </Button>
                <Button variant="destructive" onClick={() => remove(r.id)}>
                  <Trash2Icon data-icon="inline-start" />
                  Delete
                </Button>
              </CardFooter>
            )}
          </Card>
        ))}
      </div>

      {canManage && !editing && (
        <div>
          <Button onClick={() => setEditing({ id: null, name: "", description: "", permissions: [] })}>
            <PlusIcon data-icon="inline-start" />
            New custom role
          </Button>
        </div>
      )}

      {editing && (
        <Card>
          <CardHeader>
            <CardTitle>{editing.id ? "Edit role" : "New role"}</CardTitle>
            <CardDescription>Tick only what this role needs.</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="r-name">Name</FieldLabel>
                <Input id="r-name" type="text" className="h-9" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
              </Field>
              <Field>
                <FieldLabel htmlFor="r-desc">Short description</FieldLabel>
                <Input id="r-desc" type="text" className="h-9" value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
                <FieldDescription>One line that tells people what this role is for.</FieldDescription>
              </Field>
              {groups.map((g) => (
                <FieldSet key={g}>
                  <FieldLegend className="capitalize">{g}</FieldLegend>
                  {permissions
                    .filter((p) => p.group === g)
                    .map((p) => (
                      <label key={p.key} className="flex min-h-11 items-start gap-3 text-sm text-foreground">
                        <Checkbox
                          className="mt-0.5"
                          checked={editing.permissions.includes(p.key)}
                          onCheckedChange={(on) =>
                            setEditing({
                              ...editing,
                              permissions: on ? [...editing.permissions, p.key] : editing.permissions.filter((x) => x !== p.key),
                            })
                          }
                        />
                        <span className="min-w-0">
                          {p.description}
                          <span className="block break-words text-xs text-muted-foreground">{p.key}</span>
                        </span>
                      </label>
                    ))}
                </FieldSet>
              ))}
            </FieldGroup>
          </CardContent>
          <CardFooter className="flex-wrap gap-2">
            <Button onClick={save}>Save role</Button>
            <Button variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
