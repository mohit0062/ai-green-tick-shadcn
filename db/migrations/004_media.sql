-- 004_media: uploaded images. The files live in ADMIN_DATA_DIR/uploads/<id>.<ext>; this table is the index.

CREATE TABLE media (
  id            TEXT PRIMARY KEY,                 -- 16 hex characters, made by the server
  ext           TEXT NOT NULL CHECK (ext IN ('png','jpg','webp','gif')),
  mime          TEXT NOT NULL,
  bytes         INTEGER NOT NULL,
  width         INTEGER NOT NULL,
  height        INTEGER NOT NULL,
  sha256        TEXT NOT NULL,
  alt           TEXT NOT NULL DEFAULT '',
  original_name TEXT NOT NULL DEFAULT '',          -- display only, never used as a path
  created_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  created_by    INTEGER,
  created_email TEXT
);
CREATE INDEX media_created ON media(created_at DESC);

INSERT INTO permissions (key, description, grp) VALUES
  ('media.read',   'View the media library and pick images', 'Media'),
  ('media.upload', 'Upload images and edit alt text',         'Media'),
  ('media.delete', 'Delete uploaded images',                  'Media');

INSERT INTO role_permissions (role_id, permission)
  SELECT r.id, p.key FROM roles r, permissions p
  WHERE r.key = 'editor' AND p.key IN ('media.read','media.upload','media.delete');
