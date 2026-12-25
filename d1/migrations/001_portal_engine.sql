-- Additive migration 001: Semi-live client portal engine, invoice statuses, phone login, admin role & magic links.
-- Preserves all existing rows in customers, projects, workstreams, sessions, and newsletter_signups.

ALTER TABLE customers ADD COLUMN role TEXT NOT NULL DEFAULT 'client';
ALTER TABLE customers ADD COLUMN phone TEXT NOT NULL DEFAULT '';

ALTER TABLE projects ADD COLUMN project_ref TEXT NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN client_meta TEXT NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN preview_url TEXT NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN updated_at TEXT;

ALTER TABLE workstreams ADD COLUMN invoice_status TEXT NOT NULL DEFAULT 'Pending';
ALTER TABLE workstreams ADD COLUMN phase TEXT NOT NULL DEFAULT '';
ALTER TABLE workstreams ADD COLUMN summary TEXT NOT NULL DEFAULT '';
ALTER TABLE workstreams ADD COLUMN deliverable_url TEXT NOT NULL DEFAULT '';
ALTER TABLE workstreams ADD COLUMN sort_order INTEGER NOT NULL DEFAULT 0;
ALTER TABLE workstreams ADD COLUMN review_requested_at TEXT;
ALTER TABLE workstreams ADD COLUMN updated_at TEXT;

CREATE TABLE IF NOT EXISTS magic_tokens (
  token_hash TEXT PRIMARY KEY,
  customer_id TEXT NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  used_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_magic_tokens_customer ON magic_tokens(customer_id);
CREATE INDEX IF NOT EXISTS idx_workstreams_project_order ON workstreams(project_id, sort_order);
