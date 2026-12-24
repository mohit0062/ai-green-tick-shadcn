-- 008_form_mail: did the "new lead" email go out? 'none' = no mail tried (log-only mode), 'sent', 'failed'.
-- The lead itself is always kept, whatever this says.

ALTER TABLE form_submissions ADD COLUMN mail_status TEXT NOT NULL DEFAULT 'none';
