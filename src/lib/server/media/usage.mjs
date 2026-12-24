// Where is a media URL used? Plain JS with a db argument (a PrismaClient or a transaction handle) so tests can call it directly.
// Searches section JSON (draft and published), SEO share images, menus and settings. Old section versions are not counted.
// The jsonb columns are searched as text (position() is a plain substring test, no LIKE wildcards to escape).
export async function findMediaUsage(db, url) {
  const names = [];
  const sections = await db.$queryRaw`
    SELECT key FROM sections
    WHERE position(${url} in COALESCE(draft_json::text, '')) > 0 OR position(${url} in COALESCE(published_json::text, '')) > 0
    ORDER BY key COLLATE "C"`;
  for (const r of sections) names.push(String(r.key));
  const seo = await db.$queryRaw`SELECT path FROM seo_overrides WHERE position(${url} in COALESCE(og_image, '')) > 0 ORDER BY path COLLATE "C"`;
  for (const r of seo) names.push(`SEO ${r.path}`);
  const menus = await db.$queryRaw`SELECT name FROM site_menus WHERE position(${url} in json::text) > 0 ORDER BY name COLLATE "C"`;
  for (const r of menus) names.push(`menu ${r.name}`);
  const settings = await db.$queryRaw`SELECT key FROM site_settings WHERE position(${url} in value_json::text) > 0 ORDER BY key COLLATE "C"`;
  for (const r of settings) names.push(`setting ${r.key}`);
  return names;
}
