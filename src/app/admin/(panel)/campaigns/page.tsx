import Link from "next/link";
import { requirePageSession } from "@/lib/server/page";
import { campaignReport, knownNames, listSpend, type CampaignRow } from "@/lib/server/leads/campaigns";
import { inr } from "@/lib/admin/money";
import { PageHeader } from "@/components/admin/page-header";
import { SpendManager } from "@/components/admin/spend-manager";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Q = { from?: string; to?: string };

const times = (n: number | null) => (n == null ? "-" : `${n}x`);
const money = (n: number | null) => (n == null ? "-" : inr(n));
const label = (r: CampaignRow) => r.campaign || "(no campaign)";

export default async function CampaignsPage({ searchParams }: { searchParams: Promise<Q> }) {
  const s = await requirePageSession("campaigns.read");
  const q = await searchParams;
  const canEdit = s.user.permissions.has("campaigns.edit");
  const [report, spend, names] = await Promise.all([campaignReport(q.from, q.to), listSpend(100), knownNames()]);
  const { rows, total } = report;
  const best = rows.filter((r) => r.return_on_spend != null).sort((a, b) => b.return_on_spend! - a.return_on_spend!)[0];
  const maxMoney = Math.max(1, ...rows.map((r) => Math.max(r.spend, r.revenue)));

  return (
    <>
      <PageHeader title="Campaigns" description="Which ads bring leads and money. Pick the days, then read the table: what you spent, how many leads came, and how much the won leads paid." />

      <div className="flex flex-col gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Results</CardTitle>
            <CardDescription>
              {report.from} to {report.to}. Ad spend counts whole months, so a part of a month counts in full. Value is the deal value of Won leads.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <form action="/admin/campaigns" method="get" className="flex flex-wrap items-end gap-3">
              <label className="flex flex-col gap-1 text-xs text-muted-foreground">
                From day
                <Input type="date" name="from" defaultValue={report.from} className="h-8" />
              </label>
              <label className="flex flex-col gap-1 text-xs text-muted-foreground">
                To day
                <Input type="date" name="to" defaultValue={report.to} className="h-8" />
              </label>
              <Button type="submit">Show</Button>
              <Button nativeButton={false} variant="outline" render={<Link href="/admin/campaigns" />}>
                Last 30 days
              </Button>
            </form>

            <dl className="m-0 grid grid-cols-2 gap-3 lg:grid-cols-5">
              {[
                ["Clicks", String(total.clicks)],
                ["Leads", String(total.leads)],
                ["Won", String(total.won)],
                ["Spent", inr(total.spend)],
                ["Return", times(total.return_on_spend)],
              ].map(([k, val]) => (
                <div key={k} className="rounded-lg border border-border p-3">
                  <dt className="text-xs text-muted-foreground">{k}</dt>
                  <dd className="m-0 font-heading text-xl font-bold text-foreground">{val}</dd>
                </div>
              ))}
            </dl>
            {best && <p className="m-0 text-sm text-muted-foreground">Best return: {label(best)} on {best.source}, {times(best.return_on_spend)} (every ₹1 spent brought back ₹{best.return_on_spend}).</p>}

            {rows.length === 0 ? (
              <p className="m-0 text-sm text-muted-foreground">Nothing to show for these days yet. Clicks and leads appear when visitors use your site. Enter ad spend below.</p>
            ) : (
              <>
                <div className="hidden md:block">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Campaign</TableHead>
                        <TableHead>Source</TableHead>
                        <TableHead className="text-right">Clicks</TableHead>
                        <TableHead className="text-right">Leads</TableHead>
                        <TableHead className="text-right">Won</TableHead>
                        <TableHead className="text-right">Value</TableHead>
                        <TableHead className="text-right">Spent</TableHead>
                        <TableHead className="text-right">Cost per lead</TableHead>
                        <TableHead className="text-right">Return</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {rows.map((r) => (
                        <TableRow key={`${r.campaign}|${r.source}`}>
                          <TableCell className="wrap-anywhere font-medium text-foreground">{label(r)}</TableCell>
                          <TableCell>{r.source || "-"}</TableCell>
                          <TableCell className="text-right">{r.clicks}</TableCell>
                          <TableCell className="text-right">{r.leads}</TableCell>
                          <TableCell className="text-right">{r.won}</TableCell>
                          <TableCell className="text-right">{inr(r.revenue)}</TableCell>
                          <TableCell className="text-right">{inr(r.spend)}</TableCell>
                          <TableCell className="text-right">{money(r.cost_per_lead)}</TableCell>
                          <TableCell className="text-right">{times(r.return_on_spend)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                    <TableBody>
                      <TableRow className="font-semibold text-foreground">
                        <TableCell colSpan={2}>All together</TableCell>
                        <TableCell className="text-right">{total.clicks}</TableCell>
                        <TableCell className="text-right">{total.leads}</TableCell>
                        <TableCell className="text-right">{total.won}</TableCell>
                        <TableCell className="text-right">{inr(total.revenue)}</TableCell>
                        <TableCell className="text-right">{inr(total.spend)}</TableCell>
                        <TableCell className="text-right">{money(total.cost_per_lead)}</TableCell>
                        <TableCell className="text-right">{times(total.return_on_spend)}</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
                <ul className="m-0 flex list-none flex-col gap-3 p-0 md:hidden">
                  {rows.map((r) => (
                    <li key={`${r.campaign}|${r.source}`} className="rounded-lg border border-border p-3">
                      <p className="m-0 font-medium wrap-anywhere text-foreground">{label(r)}</p>
                      <p className="m-0 mb-2 text-xs text-muted-foreground">{r.source || "-"}</p>
                      <dl className="m-0 grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
                        <dt className="text-muted-foreground">Clicks</dt>
                        <dd className="m-0">{r.clicks}</dd>
                        <dt className="text-muted-foreground">Leads</dt>
                        <dd className="m-0">{r.leads}</dd>
                        <dt className="text-muted-foreground">Won</dt>
                        <dd className="m-0">{r.won}</dd>
                        <dt className="text-muted-foreground">Value</dt>
                        <dd className="m-0">{inr(r.revenue)}</dd>
                        <dt className="text-muted-foreground">Spent</dt>
                        <dd className="m-0">{inr(r.spend)}</dd>
                        <dt className="text-muted-foreground">Cost per lead</dt>
                        <dd className="m-0">{money(r.cost_per_lead)}</dd>
                        <dt className="text-muted-foreground">Return</dt>
                        <dd className="m-0">{times(r.return_on_spend)}</dd>
                      </dl>
                    </li>
                  ))}
                </ul>
                <div aria-hidden className="flex flex-col gap-1.5">
                  <p className="m-0 text-xs text-muted-foreground">Spent (grey) and value of won leads (green), per campaign.</p>
                  {rows.slice(0, 8).map((r) => (
                    <div key={`b${r.campaign}|${r.source}`} className="grid grid-cols-[minmax(0,9rem)_1fr] items-center gap-2 text-xs">
                      <span className="truncate text-muted-foreground">{label(r)}</span>
                      <span className="flex flex-col gap-0.5">
                        <span className="block h-2 rounded bg-muted-foreground/40" style={{ width: `${(r.spend / maxMoney) * 100}%` }} />
                        <span className="block h-2 rounded bg-primary" style={{ width: `${(r.revenue / maxMoney) * 100}%` }} />
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ad spend</CardTitle>
            <CardDescription>{canEdit ? "Enter what you paid for ads each month. The report above uses it." : "What was paid for ads each month. You can read it but not change it."}</CardDescription>
          </CardHeader>
          <CardContent>
            <SpendManager rows={spend} campaigns={names.campaigns} sources={names.sources} canEdit={canEdit} />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
