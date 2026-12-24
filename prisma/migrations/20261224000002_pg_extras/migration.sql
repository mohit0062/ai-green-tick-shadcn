-- Things Prisma cannot model: CHECK constraints, partial/functional indexes, the audit_log append-only triggers, seed rows.

-- CHECK constraints carried over from the SQLite migrations.
ALTER TABLE "media" ADD CONSTRAINT "media_ext_check" CHECK ("ext" IN ('png','jpg','webp','gif'));
ALTER TABLE "site_menus" ADD CONSTRAINT "site_menus_name_check" CHECK ("name" IN ('header','footer'));
ALTER TABLE "posts" ADD CONSTRAINT "posts_type_check" CHECK ("type" IN ('blog','case_study'));
ALTER TABLE "posts" ADD CONSTRAINT "posts_status_check" CHECK ("status" IN ('draft','published'));
ALTER TABLE "post_versions" ADD CONSTRAINT "post_versions_kind_check" CHECK ("kind" IN ('publish','rollback'));

-- One live post per (type, slug). Trashed posts free their address.
CREATE UNIQUE INDEX "posts_slug_live" ON "posts" ("type", "slug") WHERE "deleted_at" IS NULL;

-- SQLite had `email ... COLLATE NOCASE`. Emails are stored lower-cased by the app; this makes the database enforce it too.
CREATE UNIQUE INDEX "users_email_lower" ON "users" (lower("email"));

-- audit_log is append-only: no UPDATE, no DELETE (same rule as the SQLite triggers).
CREATE FUNCTION audit_log_append_only() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'audit_log is append-only';
END;
$$;
CREATE TRIGGER audit_no_update BEFORE UPDATE ON "audit_log" FOR EACH ROW EXECUTE FUNCTION audit_log_append_only();
CREATE TRIGGER audit_no_delete BEFORE DELETE ON "audit_log" FOR EACH ROW EXECUTE FUNCTION audit_log_append_only();
-- TRUNCATE would also wipe the log, so block it too.
CREATE TRIGGER audit_no_truncate BEFORE TRUNCATE ON "audit_log" FOR EACH STATEMENT EXECUTE FUNCTION audit_log_append_only();

-- Seed rows: the 24 permissions, 3 built-in roles and their grants (same ids as the SQLite database).
INSERT INTO permissions (key, description, grp) VALUES ('content.read', 'View sections, drafts, versions and use preview', 'Content') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('content.edit', 'Save section drafts', 'Content') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('content.publish', 'Publish a draft and roll back to a version', 'Content') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('content.delete', 'Delete a section (site falls back to defaults)', 'Content') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('users.read', 'View users', 'Users') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('users.manage', 'Create, disable, reset and assign roles to users', 'Users') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('roles.read', 'View roles and permissions', 'Roles') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('roles.manage', 'Create, edit and delete custom roles', 'Roles') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('audit.read', 'View the audit log', 'Audit') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('forms.read', 'View form submissions', 'Forms') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('forms.manage', 'Change the status of or delete form submissions', 'Forms') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('forms.export', 'Download form submissions as CSV', 'Forms') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('settings.read', 'View site settings', 'Settings') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('settings.manage', 'Change site settings (signup URL, contact)', 'Settings') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('menus.manage', 'Edit the header and footer menus', 'Menus') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('seo.manage', 'Edit page titles, descriptions and share images', 'SEO') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('media.read', 'View the media library and pick images', 'Media') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('media.upload', 'Upload images and edit alt text', 'Media') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('media.delete', 'Delete uploaded images', 'Media') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('code.edit', 'Use the local code editor (super admin only, dev machine only)', 'Code') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('backups.manage', 'Create, download and delete backups (super admin only)', 'Backups') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('posts.edit', 'Create blog posts and case studies and save drafts', 'Blog and case studies') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('posts.publish', 'Publish, unpublish and roll back posts', 'Blog and case studies') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('posts.delete', 'Move posts to the trash and restore them', 'Blog and case studies') ON CONFLICT DO NOTHING;

INSERT INTO roles (id, key, name, description, builtin) VALUES (1, 'super_admin', 'Super admin', 'Full access, including users and roles', true) ON CONFLICT DO NOTHING;
INSERT INTO roles (id, key, name, description, builtin) VALUES (2, 'editor', 'Editor', 'Edit, preview, publish and roll back content', true) ON CONFLICT DO NOTHING;
INSERT INTO roles (id, key, name, description, builtin) VALUES (3, 'viewer', 'Viewer', 'Read-only access to content', true) ON CONFLICT DO NOTHING;
-- Rows were inserted with explicit ids, so move the id counter past them.
SELECT setval(pg_get_serial_sequence('"roles"', 'id'), (SELECT COALESCE(MAX(id), 1) FROM "roles"));

INSERT INTO role_permissions (role_id, permission) VALUES (1, 'audit.read') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'content.delete') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'content.edit') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'content.publish') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'content.read') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'forms.export') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'forms.manage') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'forms.read') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'menus.manage') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'posts.delete') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'posts.edit') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'posts.publish') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'roles.manage') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'roles.read') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'seo.manage') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'settings.manage') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'settings.read') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'users.manage') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'users.read') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (2, 'content.delete') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (2, 'content.edit') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (2, 'content.publish') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (2, 'content.read') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (2, 'forms.read') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (2, 'media.delete') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (2, 'media.read') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (2, 'media.upload') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (2, 'menus.manage') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (2, 'posts.delete') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (2, 'posts.edit') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (2, 'posts.publish') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (2, 'seo.manage') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (3, 'content.read') ON CONFLICT DO NOTHING;
