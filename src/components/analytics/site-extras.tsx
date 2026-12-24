import { getSetting } from "@/lib/cms/settings";
import { analyticsDefaults, needsConsent, siteUrl } from "@/lib/cms/analytics";
import { defaultSettings } from "@/lib/cms/site-content";
import { siteGraph } from "@/lib/cms/jsonld";
import { ConsentManager } from "./consent";
import { JsonLd } from "./json-ld";
import { PageTrail } from "./trail";

/** Public-page extras: Organization + WebSite data, breadcrumbs, and (only when a tag ID is set) the cookie notice. */
export async function SiteExtras() {
  const d = defaultSettings();
  const a = analyticsDefaults();
  const [email, phone, ga4Id, clarityId, metaPixelId, adsId, adsLabel] = await Promise.all([
    getSetting("contactEmail", d.contactEmail),
    getSetting("phone", d.phone),
    getSetting("ga4Id", a.ga4Id),
    getSetting("clarityId", a.clarityId),
    getSetting("metaPixelId", a.metaPixelId),
    getSetting("adsId", a.adsId),
    getSetting("adsLabel", a.adsLabel),
  ]);
  const site = siteUrl();
  const ids = { ga4Id, clarityId, metaPixelId, adsId, adsLabel };
  return (
    <>
      <JsonLd data={siteGraph(site, { email, phone })} />
      <PageTrail site={site} />
      {needsConsent(ids) && <ConsentManager ids={ids} />}
    </>
  );
}
