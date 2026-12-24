import "server-only";
import { audit } from "../audit";
import { getDb, tx } from "../db";
import { badRequest, notFound } from "../errors";
import { parseDay } from "../forms/store";
import { norm } from "./attribution";

type Actor = { id: number; email: string };

export type CampaignRow = {
  campaign: string;
  source: string;
  clicks: number;
  leads: number;
  won: number;
  /** Deal value of the won leads, whole rupees. */
  revenue: number;
  /** Ad spend of the months the date range touches, whole rupees. */
  spend: number;
  /** spend / leads, or null with no spend or no leads. */
  cost_per_lead: number | null;
  /** revenue / spend (2 = Rs 2 back for every Rs 1), or null with no spend. */
  return_on_spend: number | null;
};

export type CampaignReport = { from: string; to: string; rows: CampaignRow[]; total: CampaignRow; clicks_by_kind: Record<string, number> };

const ymd = (d: Date) => d.toISOString().slice(0, 10);
const key = (campaign: string, source: string) => `${campaign}\u0000${source}`;

/** Last 30 days when the query gives no usable dates. */
export function rangeOf(from?: string, to?: string): { from: Date; to: Date } {
  const t = parseDay(to) ?? parseDay(ymd(new Date()))!;
  const f = parseDay(from) ?? new Date(t.getTime() - 29 * 86_400_000);
  return f <= t ? { from: f, to: t } : { from: t, to: f };
}

const finish = (r: Omit<CampaignRow, "cost_per_lead" | "return_on_spend">): CampaignRow => ({
  ...r,
  cost_per_lead: r.spend > 0 && r.leads > 0 ? Math.round(r.spend / r.leads) : null,
  return_on_spend: r.spend > 0 ? Math.round((r.revenue / r.spend) * 100) / 100 : null,
});

/**
 * Per campaign and source, for the days from..to:
 *  - clicks: click events in the range.
 *  - leads: leads that arrived in the range, without spam. won / revenue: those of them now in stage Won and their deal value.
 *  - spend: every ad_spend row whose month is touched by the range (a part of a month counts as the whole month).
 * shortcut: revenue is counted on the lead's arrival day, not on the day it was won. Add a won_at column if the owner wants cash-by-day.
 */
export async function campaignReport(fromQ?: string, toQ?: string): Promise<CampaignReport> {
  const { from, to } = rangeOf(fromQ, toQ);
  const end = new Date(to.getTime() + 86_400_000);
  const db = getDb();
  const monthFrom = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), 1));
  const monthTo = new Date(Date.UTC(to.getUTCFullYear(), to.getUTCMonth(), 1));
  const [clicks, kinds, leads, spend] = await Promise.all([
    db.click_events.groupBy({ by: ["campaign", "source"], where: { at: { gte: from, lt: end } }, _count: { _all: true } }),
    db.click_events.groupBy({ by: ["kind"], where: { at: { gte: from, lt: end } }, _count: { _all: true } }),
    db.form_submissions.groupBy({ by: ["campaign", "source", "status"], where: { created_at: { gte: from, lt: end }, status: { not: "spam" } }, _count: { _all: true }, _sum: { deal_value: true } }),
    db.ad_spend.groupBy({ by: ["campaign", "source"], where: { month: { gte: monthFrom, lte: monthTo } }, _sum: { amount: true } }),
  ]);
  const acc = new Map<string, Omit<CampaignRow, "cost_per_lead" | "return_on_spend">>();
  const at = (campaign: string, source: string) => {
    const k = key(campaign, source);
    let r = acc.get(k);
    if (!r) acc.set(k, (r = { campaign, source, clicks: 0, leads: 0, won: 0, revenue: 0, spend: 0 }));
    return r;
  };
  for (const c of clicks) at(c.campaign, c.source).clicks += c._count._all;
  for (const l of leads) {
    const r = at(l.campaign, l.source);
    r.leads += l._count._all;
    if (l.status === "won") {
      r.won += l._count._all;
      r.revenue += l._sum.deal_value ?? 0;
    }
  }
  for (const s of spend) at(s.campaign, s.source).spend += s._sum.amount ?? 0;
  const rows = [...acc.values()].map(finish).sort((a, b) => b.spend - a.spend || b.leads - a.leads || b.clicks - a.clicks || a.campaign.localeCompare(b.campaign));
  const sum = (f: (r: CampaignRow) => number) => rows.reduce((n, r) => n + f(r), 0);
  const total = finish({ campaign: "", source: "", clicks: sum((r) => r.clicks), leads: sum((r) => r.leads), won: sum((r) => r.won), revenue: sum((r) => r.revenue), spend: sum((r) => r.spend) });
  return { from: ymd(from), to: ymd(to), rows, total, clicks_by_kind: Object.fromEntries(kinds.map((k) => [k.kind, k._count._all])) };
}

export type SpendRow = { id: number; campaign: string; source: string; month: string; amount: number };

export async function listSpend(limit = 100): Promise<SpendRow[]> {
  const rows = await getDb().ad_spend.findMany({ orderBy: [{ month: "desc" }, { campaign: "asc" }, { source: "asc" }], take: Math.min(Math.max(limit, 1), 500) });
  return rows.map((r) => ({ id: r.id, campaign: r.campaign, source: r.source, month: ymd(r.month).slice(0, 7), amount: r.amount }));
}

/** Known names for the entry form: campaigns and sources from leads, clicks and earlier spend. */
export async function knownNames(): Promise<{ campaigns: string[]; sources: string[] }> {
  const db = getDb();
  const [a, b, c] = await Promise.all([
    db.form_submissions.groupBy({ by: ["campaign", "source"], orderBy: { campaign: "asc" }, take: 300 }),
    db.click_events.groupBy({ by: ["campaign", "source"], orderBy: { campaign: "asc" }, take: 300 }),
    db.ad_spend.groupBy({ by: ["campaign", "source"], orderBy: { campaign: "asc" }, take: 300 }),
  ]);
  const all = [...a, ...b, ...c];
  const uniq = (xs: string[]) => [...new Set(xs.filter(Boolean))].sort();
  return { campaigns: uniq(all.map((x) => x.campaign)), sources: uniq(all.map((x) => x.source)) };
}

/** Adds or replaces the spend of one campaign, source and month ("YYYY-MM"). */
export async function saveSpend(user: Actor, ip: string, i: { campaign: string; source: string; month: string; amount: number }): Promise<SpendRow> {
  const campaign = norm(i.campaign).replace(/[\u0000-\u001f\u007f]/g, "");
  const source = norm(i.source).replace(/[\u0000-\u001f\u007f]/g, "");
  if (!campaign || !source) throw badRequest("Campaign and source are needed.");
  const month = parseDay(i.month + "-01");
  if (!month) throw badRequest("Pick a month.");
  return tx(async (db) => {
    const old = await db.ad_spend.findUnique({ where: { ad_spend_key: { campaign, source, month } } });
    const row = await db.ad_spend.upsert({
      where: { ad_spend_key: { campaign, source, month } },
      create: { campaign, source, month, amount: i.amount, updated_by: user.id },
      update: { amount: i.amount, updated_at: new Date(), updated_by: user.id },
    });
    await audit({ user, ip, action: "campaigns.spend", targetType: "ad_spend", targetId: String(row.id), summary: `Ad spend ${campaign} / ${source} / ${i.month}: Rs ${i.amount}`, before: old ? { amount: old.amount } : null, after: { amount: i.amount } }, db);
    return { id: row.id, campaign, source, month: i.month, amount: row.amount };
  });
}

export async function deleteSpend(user: Actor, ip: string, id: number): Promise<void> {
  await tx(async (db) => {
    const row = await db.ad_spend.findUnique({ where: { id } });
    if (!row) throw notFound("That spend entry was not found.");
    await db.ad_spend.delete({ where: { id } });
    await audit({ user, ip, action: "campaigns.spend.delete", targetType: "ad_spend", targetId: String(id), summary: `Deleted ad spend ${row.campaign} / ${row.source} / ${ymd(row.month).slice(0, 7)}`, before: { amount: row.amount } }, db);
  });
}
