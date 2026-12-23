-- Part D: guarded dev-only code editor (versions) and backups (registry).
-- Permissions are granted to nobody. The super admin role holds every permission in code,
-- and both features also check roleKey === "super_admin" on the server.

-- One row = the text of a file BEFORE a write (kind "save") or BEFORE a rollback (kind "rollback").
-- Rolling back never deletes rows: it adds a new one.
CREATE TABLE code_file_versions (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  path         TEXT NOT NULL,           -- relative to the project root, forward slashes
  kind         TEXT NOT NULL,           -- 'save' | 'rollback'
  content      TEXT NOT NULL,           -- full previous text (max 200 KB)
  sha256       TEXT NOT NULL,           -- hash of `content`
  new_sha256   TEXT NOT NULL,           -- hash of the text written after this row was stored
  restored_from INTEGER,                -- for 'rollback': the version id whose text was written
  author_id    INTEGER,
  author_email TEXT,
  created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE INDEX code_file_versions_path ON code_file_versions(path, id DESC);

-- Registry of backups. The files live in ADMIN_DATA_DIR/backups/<name>/ (name made by the server).
CREATE TABLE backups (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  name          TEXT NOT NULL UNIQUE,   -- YYYYMMDD-HHMMSS (server-made); the client only ever sends the id
  created_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  created_by    INTEGER,
  db_bytes      INTEGER NOT NULL DEFAULT 0,
  upload_files  INTEGER NOT NULL DEFAULT 0,
  upload_bytes  INTEGER NOT NULL DEFAULT 0
);

INSERT INTO permissions (key, description, grp) VALUES
  ('code.edit',      'Use the local code editor (super admin only, dev machine only)', 'Code'),
  ('backups.manage', 'Create, download and delete backups (super admin only)',          'Backups');
