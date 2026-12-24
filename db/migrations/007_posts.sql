-- 007_posts: blog posts and case studies (one table, `type` tells them apart).
-- draft_json / published_json hold the versioned content (title, body, cover, SEO ...). The slug is NOT versioned:
-- it is the address of the post, so it lives in its own column and is unique per type among posts that are not deleted.
-- Deleting a post only sets deleted_at (trash); nothing is lost and it can be restored.

CREATE TABLE posts (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  type              TEXT NOT NULL CHECK (type IN ('blog','case_study')),
  slug              TEXT NOT NULL,
  status            TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
  title             TEXT NOT NULL DEFAULT '',          -- copy of the draft title, only for the admin list
  draft_json        TEXT NOT NULL,
  published_json    TEXT,                              -- null while the post is not live
  published_version INTEGER,                           -- post_versions.id of the live version
  published_at      TEXT,                              -- first publish time, shown as the post date
  published_by      INTEGER,
  created_at        TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  created_by        INTEGER,
  updated_at        TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_by        INTEGER,
  deleted_at        TEXT,
  deleted_by        INTEGER
);
CREATE UNIQUE INDEX posts_slug_live ON posts(type, slug) WHERE deleted_at IS NULL;
CREATE INDEX posts_list ON posts(type, status, published_at DESC);

CREATE TABLE post_versions (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  post_id      INTEGER NOT NULL REFERENCES posts(id),
  version_no   INTEGER NOT NULL,
  kind         TEXT NOT NULL CHECK (kind IN ('publish','rollback')),
  content_json TEXT NOT NULL,
  content_hash TEXT NOT NULL,
  note         TEXT NOT NULL DEFAULT '',
  author_id    INTEGER,
  author_email TEXT,
  created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  UNIQUE (post_id, version_no)
);

-- Reading posts needs content.read (the viewer already has it). Writing needs these.
INSERT INTO permissions (key, description, grp) VALUES
  ('posts.edit',    'Create blog posts and case studies and save drafts', 'Blog and case studies'),
  ('posts.publish', 'Publish, unpublish and roll back posts',             'Blog and case studies'),
  ('posts.delete',  'Move posts to the trash and restore them',           'Blog and case studies');

INSERT INTO role_permissions (role_id, permission)
  SELECT r.id, p.key FROM roles r, permissions p WHERE r.key IN ('super_admin','editor') AND p.key LIKE 'posts.%';
