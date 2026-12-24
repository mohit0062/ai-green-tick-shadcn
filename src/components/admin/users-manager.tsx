"use client";

import { useState } from "react";
import { KeyRoundIcon, PlusIcon } from "lucide-react";
import { errText, useApi, useMessage } from "./client";
import { When } from "./when";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type User = { id: number; email: string; name: string; roleId: number; roleName: string; disabled: boolean; lastLoginAt: string | null };
type Role = { id: number; name: string };

export function UsersManager({ users, roles, canManage, meId }: { users: User[]; roles: Role[]; canManage: boolean; meId: number }) {
  const api = useApi();
  const m = useMessage();
  const [confirm, setConfirm] = useState("");
  const [nu, setNu] = useState({ email: "", name: "", password: "", roleId: roles[0]?.id ?? 0 });
  const roleItems = roles.map((r) => ({ value: String(r.id), label: r.name }));

  async function call(path: string, method: string, body: Record<string, unknown>, done: string) {
    if (!confirm) return m.err("Type your own password in the box above first.");
    const r = await api(path, method, { ...body, confirmPassword: confirm });
    if (r.ok) {
      m.ok(done);
      setTimeout(() => window.location.reload(), 600);
    } else m.err(errText(r));
  }

  const roleSelect = (u: User) => (
    <Select items={roleItems} value={String(u.roleId)} onValueChange={(v) => call(`/api/admin/users/${u.id}`, "PATCH", { roleId: Number(v) }, "Role changed.")}>
      <SelectTrigger aria-label={`Role of ${u.email}`} className="h-9 w-full min-w-36">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {roleItems.map((r) => (
            <SelectItem key={r.value} value={r.value}>
              {r.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
  const status = (u: User) => (u.disabled ? <Badge variant="secondary">Disabled</Badge> : <Badge>Active</Badge>);
  const buttons = (u: User) => (
    <>
      <Button variant="outline" disabled={u.id === meId && !u.disabled} onClick={() => call(`/api/admin/users/${u.id}`, "PATCH", { disabled: !u.disabled }, u.disabled ? "User enabled." : "User disabled.")}>
        {u.disabled ? "Enable" : "Disable"}
      </Button>
      <Button
        variant="outline"
        onClick={() => {
          const p = prompt(`New password for ${u.email} (12+ characters):`);
          if (p) call(`/api/admin/users/${u.id}`, "PATCH", { password: p }, "Password reset. The user is signed out everywhere.");
        }}
      >
        <KeyRoundIcon data-icon="inline-start" />
        Reset password
      </Button>
    </>
  );

  return (
    <div className="flex flex-col gap-4">
      {m.el}
      {canManage && (
        <Card>
          <CardHeader>
            <CardTitle>Confirm it is you</CardTitle>
            <CardDescription>Type your own password once. It is needed for every change on this page.</CardDescription>
          </CardHeader>
          <CardContent>
            <Field className="max-w-sm">
              <FieldLabel htmlFor="cp">Your password</FieldLabel>
              <Input id="cp" type="password" className="h-9" autoComplete="current-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            </Field>
          </CardContent>
        </Card>
      )}
      <Card>
        <CardHeader>
          <CardTitle>Everyone with access</CardTitle>
          <CardDescription>{users.length === 1 ? "1 person" : `${users.length} people`}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last sign in</TableHead>
                  {canManage && (
                    <TableHead>
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  )}
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell className="font-medium text-foreground">{u.name}</TableCell>
                    <TableCell>{u.email}</TableCell>
                    <TableCell>{canManage ? roleSelect(u) : u.roleName}</TableCell>
                    <TableCell>{status(u)}</TableCell>
                    <TableCell className="whitespace-nowrap">{u.lastLoginAt ? <When iso={u.lastLoginAt} /> : "Never"}</TableCell>
                    {canManage && (
                      <TableCell>
                        <div className="flex flex-wrap justify-end gap-2">{buttons(u)}</div>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <ul className="m-0 flex list-none flex-col gap-3 p-0 md:hidden">
            {users.map((u) => (
              <li key={u.id}>
                <Card size="sm" className="ring-1">
                  <CardHeader>
                    <CardTitle>{u.name}</CardTitle>
                    <CardDescription className="wrap-anywhere">{u.email}</CardDescription>
                    <CardAction>{status(u)}</CardAction>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-3">
                    <p className="m-0 text-xs text-muted-foreground">Last sign in: {u.lastLoginAt ? <When iso={u.lastLoginAt} /> : "Never"}</p>
                    {canManage ? roleSelect(u) : <Badge variant="secondary">{u.roleName}</Badge>}
                    {canManage && <div className="flex flex-col gap-2 [&>*]:w-full">{buttons(u)}</div>}
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      {canManage && (
        <Card>
          <CardHeader>
            <CardTitle>Add a person</CardTitle>
            <CardDescription>They sign in with this email and password.</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup className="max-w-md">
              <Field>
                <FieldLabel htmlFor="n-name">Name</FieldLabel>
                <Input id="n-name" type="text" className="h-9" value={nu.name} onChange={(e) => setNu({ ...nu, name: e.target.value })} />
              </Field>
              <Field>
                <FieldLabel htmlFor="n-email">Email</FieldLabel>
                <Input id="n-email" type="email" className="h-9" value={nu.email} onChange={(e) => setNu({ ...nu, email: e.target.value })} />
              </Field>
              <Field>
                <FieldLabel htmlFor="n-pass">Password</FieldLabel>
                <Input id="n-pass" type="password" className="h-9" autoComplete="new-password" value={nu.password} onChange={(e) => setNu({ ...nu, password: e.target.value })} />
                <FieldDescription>At least 12 characters.</FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="n-role">Role</FieldLabel>
                <Select items={roleItems} value={String(nu.roleId)} onValueChange={(v) => setNu({ ...nu, roleId: Number(v) })}>
                  <SelectTrigger id="n-role" className="h-9 w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {roleItems.map((r) => (
                        <SelectItem key={r.value} value={r.value}>
                          {r.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
              <Button className="w-fit" onClick={() => call("/api/admin/users", "POST", nu, "User created.")}>
                <PlusIcon data-icon="inline-start" />
                Create user
              </Button>
            </FieldGroup>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
