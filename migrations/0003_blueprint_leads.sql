-- Live System Configurator blueprint leads
CREATE TABLE IF NOT EXISTS blueprint_leads (
  id TEXT PRIMARY KEY,
  reference_code TEXT NOT NULL UNIQUE,
  business_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  email TEXT NOT NULL,
  industry_preset TEXT NOT NULL DEFAULT 'custom',
  modules_json TEXT NOT NULL,
  estimate_zar INTEGER NOT NULL,
  kickoff_zar INTEGER NOT NULL DEFAULT 1200,
  timeline_label TEXT NOT NULL,
  notes TEXT NOT NULL DEFAULT '',
  paystack_reference TEXT,
  paystack_status TEXT NOT NULL DEFAULT 'unpaid',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_blueprint_leads_created ON blueprint_leads(created_at DESC);
