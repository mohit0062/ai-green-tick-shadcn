import { route } from "@/lib/server/http";
import { campaignReport } from "@/lib/server/leads/campaigns";
import { qText } from "@/lib/server/schemas";
import { z } from "zod";

/** GET /api/admin/campaigns?from=YYYY-MM-DD&to=YYYY-MM-DD . The report per campaign and source. Default: the last 30 days. */
export const GET = route({ permission: "campaigns.read", query: z.object({ from: qText(10), to: qText(10) }) }, async ({ query }) => campaignReport(query.from, query.to));
