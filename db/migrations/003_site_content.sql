-- 003_site_content: site settings, menus, SEO overrides (part B1).
-- Empty tables = the site uses its built-in values (src/content/navigation.ts, page metadata, code defaults).

CREATE TABLE site_settings (
  key        TEXT PRIMARY KEY,
  value_json TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_by INTEGER
);

-- One JSON document per menu name ("header", "footer"). Shape: docs/cms-contract.md.
CREATE TABLE site_menus (
  name       TEXT PRIMARY KEY CHECK (name IN ('header','footer')),
  json       TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_by INTEGER
);

-- NULL column = no override for that field (the page keeps its built-in value).
CREATE TABLE seo_overrides (
  path        TEXT PRIMARY KEY,
  title       TEXT,
  description TEXT,
  canonical   TEXT,
  og_image    TEXT,
  updated_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_by  INTEGER
);

INSERT INTO permissions (key, description, grp) VALUES
  ('settings.read',   'View site settings',                          'Settings'),
  ('settings.manage', 'Change site settings (signup URL, contact)',  'Settings'),
  ('menus.manage',    'Edit the header and footer menus',            'Menus'),
  ('seo.manage',      'Edit page titles, descriptions and share images', 'SEO');

INSERT INTO role_permissions (role_id, permission)
  SELECT r.id, p.key FROM roles r, permissions p WHERE r.key = 'super_admin' AND p.key IN ('settings.read','settings.manage','menus.manage','seo.manage');
INSERT INTO role_permissions (role_id, permission)
  SELECT r.id, p.key FROM roles r, permissions p WHERE r.key = 'editor' AND p.key IN ('menus.manage','seo.manage');
