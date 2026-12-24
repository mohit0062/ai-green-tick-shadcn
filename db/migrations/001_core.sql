-- 001_core: users, roles, permissions, sessions, rate limit, audit, content store.
-- Migrations are append-only: never edit an applied file, add a new numbered one.

CREATE TABLE permissions (
  key         TEXT PRIMARY KEY,
  description TEXT NOT NULL,
  grp         TEXT NOT NULL
);

CREATE TABLE roles (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  key         TEXT NOT NULL UNIQUE,
  name        TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  builtin     INTEGER NOT NULL DEFAULT 0,
  created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE role_permissions (
  role_id    INTEGER NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
  permission TEXT NOT NULL REFERENCES permissions(key) ON DELETE CASCADE,
  PRIMARY KEY (role_id, permission)
);

CREATE TABLE users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  email         TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name          TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role_id       INTEGER NOT NULL REFERENCES roles(id),
  disabled      INTEGER NOT NULL DEFAULT 0,
  created_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  last_login_at TEXT
);

-- token_hash = HMAC-SHA256(ADMIN_SECRET, token). The raw token only lives in the cookie.
CREATE TABLE sessions (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash   TEXT NOT NULL UNIQUE,
  created_at   INTEGER NOT NULL,  -- unix ms
  last_seen_at INTEGER NOT NULL,
  expires_at   INTEGER NOT NULL,  -- absolute expiry, unix ms
  user_agent   TEXT
);
CREATE INDEX sessions_user ON sessions(user_id);

CREATE TABLE login_attempts (
  key          TEXT PRIMARY KEY,   -- "ip:<ip>" or "user:<email>"
  failures     INTEGER NOT NULL DEFAULT 0,
  window_start INTEGER NOT NULL,
  locked_until INTEGER NOT NULL DEFAULT 0
);

-- Append-only: triggers below reject UPDATE and DELETE.
CREATE TABLE audit_log (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  at          TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  user_id     INTEGER,
  user_email  TEXT,
  action      TEXT NOT NULL,
  target_type TEXT,
  target_id   TEXT,
  summary     TEXT NOT NULL DEFAULT '',
  before_json TEXT,
  after_json  TEXT,
  ip          TEXT
);
CREATE INDEX audit_at ON audit_log(id DESC);
CREATE TRIGGER audit_no_update BEFORE UPDATE ON audit_log BEGIN SELECT RAISE(ABORT, 'audit_log is append-only'); END;
CREATE TRIGGER audit_no_delete BEFORE DELETE ON audit_log BEGIN SELECT RAISE(ABORT, 'audit_log is append-only'); END;

CREATE TABLE sections (
  key               TEXT PRIMARY KEY,
  draft_json        TEXT,            -- NULL = no draft
  published_json    TEXT,            -- NULL = never published (site uses defaults)
  published_version INTEGER,         -- section_versions.id currently live
  draft_updated_at  TEXT,
  draft_updated_by  INTEGER,
  published_at      TEXT,
  published_by      INTEGER
);

-- History is never deleted, not even when a section is deleted.
CREATE TABLE section_versions (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  section_key  TEXT NOT NULL,
  version_no   INTEGER NOT NULL,
  kind         TEXT NOT NULL,        -- 'publish' | 'rollback'
  content_json TEXT NOT NULL,
  content_hash TEXT NOT NULL,
  note         TEXT NOT NULL DEFAULT '',
  author_id    INTEGER,
  author_email TEXT,
  created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  UNIQUE (section_key, version_no)
);
CREATE INDEX section_versions_key ON section_versions(section_key, version_no DESC);

-- Seed: permissions
INSERT INTO permissions (key, description, grp) VALUES
  ('content.read',    'View sections, drafts, versions and use preview', 'Content'),
  ('content.edit',    'Save section drafts',                             'Content'),
  ('content.publish', 'Publish a draft and roll back to a version',      'Content'),
  ('content.delete',  'Delete a section (site falls back to defaults)',  'Content'),
  ('users.read',      'View users',                                      'Users'),
  ('users.manage',    'Create, disable, reset and assign roles to users','Users'),
  ('roles.read',      'View roles and permissions',                      'Roles'),
  ('roles.manage',    'Create, edit and delete custom roles',            'Roles'),
  ('audit.read',      'View the audit log',                              'Audit');

-- Seed: built-in roles. super_admin is granted everything in code (all permissions, including future ones).
INSERT INTO roles (key, name, description, builtin) VALUES
  ('super_admin', 'Super admin', 'Full access, including users and roles', 1),
  ('editor',      'Editor',      'Edit, preview, publish and roll back content', 1),
  ('viewer',      'Viewer',      'Read-only access to content',   1);

INSERT INTO role_permissions (role_id, permission)
  SELECT r.id, p.key FROM roles r, permissions p WHERE r.key = 'super_admin';
INSERT INTO role_permissions (role_id, permission)
  SELECT r.id, p.key FROM roles r, permissions p
  WHERE r.key = 'editor' AND p.key IN ('content.read','content.edit','content.publish','content.delete');
INSERT INTO role_permissions (role_id, permission)
  SELECT r.id, p.key FROM roles r, permissions p WHERE r.key = 'viewer' AND p.key = 'content.read';
