-- Lead management, ad spend and click tracking.

-- Old stages: read -> new, handled (shown as "Replied") -> contacted.
UPDATE "form_submissions" SET "status" = 'new' WHERE "status" = 'read';
UPDATE "form_submissions" SET "status" = 'contacted' WHERE "status" = 'handled';

ALTER TABLE "form_submissions"
  ADD COLUMN "assigned_to" INTEGER,
  ADD COLUMN "notes" TEXT NOT NULL DEFAULT '',
  ADD COLUMN "follow_up_on" DATE,
  ADD COLUMN "deal_value" INTEGER,
  ADD COLUMN "campaign" TEXT NOT NULL DEFAULT '',
  ADD COLUMN "source" TEXT NOT NULL DEFAULT '',
  ADD COLUMN "first_touch" JSONB,
  ADD COLUMN "last_touch" JSONB;

ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_status_check"
  CHECK ("status" IN ('new', 'contacted', 'demo_booked', 'won', 'lost', 'spam'));
ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_deal_value_check"
  CHECK ("deal_value" IS NULL OR "deal_value" >= 0);

CREATE INDEX "form_submissions_campaign" ON "form_submissions"("campaign", "source");
CREATE INDEX "form_submissions_owner" ON "form_submissions"("assigned_to");

CREATE TABLE "ad_spend" (
    "id" SERIAL NOT NULL,
    "campaign" TEXT NOT NULL,
    "source" TEXT NOT NULL DEFAULT '',
    "month" DATE NOT NULL,
    "amount" INTEGER NOT NULL,
    "updated_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_by" INTEGER,

    CONSTRAINT "ad_spend_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "ad_spend_amount_check" CHECK ("amount" >= 0),
    CONSTRAINT "ad_spend_month_check" CHECK (EXTRACT(DAY FROM "month") = 1)
);
CREATE UNIQUE INDEX "ad_spend_key" ON "ad_spend"("campaign", "source", "month");

CREATE TABLE "click_events" (
    "id" SERIAL NOT NULL,
    "at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "kind" TEXT NOT NULL,
    "page" TEXT NOT NULL,
    "campaign" TEXT NOT NULL DEFAULT '',
    "source" TEXT NOT NULL DEFAULT '',

    CONSTRAINT "click_events_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "click_events_kind_check" CHECK ("kind" IN ('whatsapp', 'signup', 'demo', 'sales', 'phone', 'email'))
);
CREATE INDEX "click_events_at" ON "click_events"("at");
CREATE INDEX "click_events_campaign" ON "click_events"("campaign", "source");

-- Permissions. Super admin holds every permission anyway; the grants below are for the built-in editor (2) and viewer (3).
-- Viewer reads leads and the report. Editor edits leads and enters ad spend.
INSERT INTO permissions (key, description, grp) VALUES ('leads.edit', 'Change a lead''s stage, owner, notes, follow-up date and deal value', 'Leads') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('campaigns.read', 'View the Campaigns report and ad spend', 'Leads') ON CONFLICT DO NOTHING;
INSERT INTO permissions (key, description, grp) VALUES ('campaigns.edit', 'Enter and delete ad spend', 'Leads') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'leads.edit') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'campaigns.read') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (1, 'campaigns.edit') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (2, 'leads.edit') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (2, 'campaigns.read') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (2, 'campaigns.edit') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (3, 'forms.read') ON CONFLICT DO NOTHING;
INSERT INTO role_permissions (role_id, permission) VALUES (3, 'campaigns.read') ON CONFLICT DO NOTHING;
