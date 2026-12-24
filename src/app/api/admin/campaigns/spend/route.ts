import { route } from "@/lib/server/http";
import { listSpend, saveSpend } from "@/lib/server/leads/campaigns";
import { v } from "@/lib/validate";

export const GET = route({ permission: "campaigns.read" }, async () => listSpend(200));

/** Ad spend for one campaign, source and month, in whole rupees. Sending the same three again replaces the amount. */
export const POST = route(
  {
    permission: "campaigns.edit",
    body: v.object({
      campaign: v.string({ min: 1, max: 150 }),
      source: v.string({ min: 1, max: 100 }),
      month: v.string({ min: 7, max: 7, pattern: /^\d{4}-(0[1-9]|1[0-2])$/ }),
      amount: v.int({ min: 0, max: 2_000_000_000 }),
    }),
  },
  async ({ body, user, ip }) => saveSpend(user!, ip, body),
);
