-- 002_forms: public form submissions (Contact, Book a Demo) and their inbox permissions.
-- data_json holds the validated fields. name/email/phone are copied out only so the inbox list can show them.

CREATE TABLE form_submissions (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  form       TEXT NOT NULL,                       -- 'contact' | 'demo'
  status     TEXT NOT NULL DEFAULT 'new',         -- 'new' | 'read' | 'handled' | 'spam'
  name       TEXT NOT NULL DEFAULT '',
  email      TEXT NOT NULL DEFAULT '',
  phone      TEXT NOT NULL DEFAULT '',
  data_json  TEXT NOT NULL,
  consent    INTEGER NOT NULL DEFAULT 0,          -- 1 = the visitor ticked the subscribe box
  dedupe_key TEXT NOT NULL DEFAULT '',            -- HMAC of the lower-cased email; limits repeats, never shown
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT,
  updated_by INTEGER
);
CREATE INDEX form_submissions_list ON form_submissions(form, id DESC);
CREATE INDEX form_submissions_status ON form_submissions(status, id DESC);
CREATE INDEX form_submissions_dedupe ON form_submissions(dedupe_key, created_at);

INSERT INTO permissions (key, description, grp) VALUES
  ('forms.read',   'View form submissions',                          'Forms'),
  ('forms.manage', 'Change the status of or delete form submissions', 'Forms'),
  ('forms.export', 'Download form submissions as CSV',               'Forms');

INSERT INTO role_permissions (role_id, permission)
  SELECT r.id, p.key FROM roles r, permissions p WHERE r.key = 'super_admin' AND p.key LIKE 'forms.%';
INSERT INTO role_permissions (role_id, permission)
  SELECT r.id, 'forms.read' FROM roles r WHERE r.key = 'editor';
