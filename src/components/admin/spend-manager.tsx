"use client";

import { useId, useState } from "react";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { errText, useApi, useMessage } from "@/components/admin/client";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { inr } from "@/lib/admin/money";

type Spend = { id: number; campaign: string; source: string; month: string; amount: number };

const monthLabel = (m: string) => new Date(m + "-01T00:00:00Z").toLocaleDateString("en-IN", { month: "short", year: "numeric", timeZone: "UTC" });

/** Enter what you paid for ads, one amount per campaign, source and month. Entering the same three again replaces the amount. */
export function SpendManager({ rows, campaigns, sources, canEdit }: { rows: Spend[]; campaigns: string[]; sources: string[]; canEdit: boolean }) {
  const api = useApi();
  const m = useMessage();
  const id = useId();
  const [campaign, setCampaign] = useState("");
  const [source, setSource] = useState("");
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [amount, setAmount] = useState("");

  async function add() {
    const n = Number(amount.replace(/[,\s]/g, ""));
    if (!campaign.trim() || !source.trim() || !month || !Number.isInteger(n) || n < 0) {
      m.err("Fill in the campaign, the source, the month and a whole number of rupees.");
      return;
    }
    const r = await api("/api/admin/campaigns/spend", "POST", { campaign, source, month, amount: n });
    if (r.ok) window.location.reload();
    else m.err(errText(r));
  }

  async function remove(row: Spend) {
    if (!confirm(`Delete the spend for ${row.campaign} / ${row.source} in ${monthLabel(row.month)}?`)) return;
    const r = await api(`/api/admin/campaigns/spend/${row.id}`, "DELETE");
    if (r.ok) window.location.reload();
    else m.err(errText(r));
  }

  return (
    <div className="flex flex-col gap-4">
      {m.el}
      {canEdit && (
        <FieldGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <Field>
            <FieldLabel htmlFor={`${id}-c`}>Campaign name</FieldLabel>
            <Input id={`${id}-c`} list={`${id}-cl`} value={campaign} onChange={(e) => setCampaign(e.target.value)} maxLength={150} placeholder="Same as utm_campaign" />
            <datalist id={`${id}-cl`}>{campaigns.map((c) => <option key={c} value={c} />)}</datalist>
          </Field>
          <Field>
            <FieldLabel htmlFor={`${id}-s`}>Source</FieldLabel>
            <Input id={`${id}-s`} list={`${id}-sl`} value={source} onChange={(e) => setSource(e.target.value)} maxLength={100} placeholder="google, facebook" />
            <datalist id={`${id}-sl`}>{sources.map((c) => <option key={c} value={c} />)}</datalist>
          </Field>
          <Field>
            <FieldLabel htmlFor={`${id}-m`}>Month</FieldLabel>
            <Input id={`${id}-m`} type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
          </Field>
          <Field>
            <FieldLabel htmlFor={`${id}-a`}>Spent (₹)</FieldLabel>
            <Input id={`${id}-a`} inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="For example 50000" />
          </Field>
          <Field className="justify-end">
            <Button onClick={add}>
              <PlusIcon data-icon="inline-start" />
              Save spend
            </Button>
          </Field>
          <FieldDescription className="sm:col-span-2 lg:col-span-5">Write the campaign name exactly as in your ad link (utm_campaign). Saving the same campaign, source and month again replaces the amount.</FieldDescription>
        </FieldGroup>
      )}
      {rows.length === 0 ? (
        <p className="m-0 text-sm text-muted-foreground">No ad spend entered yet.</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Month</TableHead>
              <TableHead>Campaign</TableHead>
              <TableHead>Source</TableHead>
              <TableHead className="text-right">Spent</TableHead>
              {canEdit && (
                <TableHead className="text-right">
                  <span className="sr-only">Delete</span>
                </TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((r) => (
              <TableRow key={r.id}>
                <TableCell>{monthLabel(r.month)}</TableCell>
                <TableCell className="wrap-anywhere">{r.campaign}</TableCell>
                <TableCell>{r.source}</TableCell>
                <TableCell className="text-right">{inr(r.amount)}</TableCell>
                {canEdit && (
                  <TableCell className="text-right">
                    <Button variant="outline" size="icon" aria-label={`Delete spend for ${r.campaign} in ${monthLabel(r.month)}`} onClick={() => remove(r)}>
                      <Trash2Icon />
                    </Button>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
