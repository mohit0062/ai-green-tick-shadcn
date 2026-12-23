// Where is a media URL used? Plain JS with a db argument so offline tests can run it on an in-memory DB.
// Searches section JSON (draft and published), SEO share images, menus and settings. Old section versions are not counted.
export function findMediaUsage(db, url) {
  const names = [];
  const sections = db
    .prepare("SELECT key FROM sections WHERE instr(COALESCE(draft_json, ''), ?) > 0 OR instr(COALESCE(published_json, ''), ?) > 0 ORDER BY key")
    .all(url, url);
  for (const r of sections) names.push(String(r.key));
  for (const r of db.prepare("SELECT path FROM seo_overrides WHERE instr(COALESCE(og_image, ''), ?) > 0 ORDER BY path").all(url)) names.push(`SEO ${r.path}`);
  for (const r of db.prepare("SELECT name FROM site_menus WHERE instr(json, ?) > 0 ORDER BY name").all(url)) names.push(`menu ${r.name}`);
  for (const r of db.prepare("SELECT key FROM site_settings WHERE instr(value_json, ?) > 0 ORDER BY key").all(url)) names.push(`setting ${r.key}`);
  return names;
}
