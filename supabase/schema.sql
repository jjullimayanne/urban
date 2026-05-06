-- UrbanScore MVP — Supabase Schema
-- Execute no SQL Editor do Supabase ou via CLI

-- ─── Leads ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  whatsapp TEXT,
  address TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('negocio', 'comprar', 'investir', 'comercial')),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_leads_email ON leads(email);
CREATE INDEX idx_leads_created_at ON leads(created_at DESC);

-- ─── Searches ───────────────────────────────────────────
CREATE TABLE IF NOT EXISTS searches (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  address TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('negocio', 'comprar', 'investir', 'comercial')),
  ip_address TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_searches_address ON searches(address);
CREATE INDEX idx_searches_category ON searches(category);
CREATE INDEX idx_searches_created_at ON searches(created_at DESC);

-- ─── Purchase Intents ───────────────────────────────────
CREATE TABLE IF NOT EXISTS purchase_intents (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  address TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('negocio', 'comprar', 'investir', 'comercial')),
  price NUMERIC(10, 2) NOT NULL,
  ip_address TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_purchase_intents_created_at ON purchase_intents(created_at DESC);

-- ─── Analysis Events (Analytics) ────────────────────────
CREATE TABLE IF NOT EXISTS analysis_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  event TEXT NOT NULL,
  properties JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_analysis_events_event ON analysis_events(event);
CREATE INDEX idx_analysis_events_created_at ON analysis_events(created_at DESC);

-- ─── Row Level Security (RLS) ───────────────────────────
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE searches ENABLE ROW LEVEL SECURITY;
ALTER TABLE purchase_intents ENABLE ROW LEVEL SECURITY;
ALTER TABLE analysis_events ENABLE ROW LEVEL SECURITY;

-- Permitir insert via anon key (público)
CREATE POLICY "Allow public insert on leads"
  ON leads FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Allow public insert on searches"
  ON searches FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Allow public insert on purchase_intents"
  ON purchase_intents FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Allow public insert on analysis_events"
  ON analysis_events FOR INSERT TO anon WITH CHECK (true);

-- Bloquear leitura pública (apenas autenticado)
CREATE POLICY "Allow authenticated read on leads"
  ON leads FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow authenticated read on searches"
  ON searches FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow authenticated read on purchase_intents"
  ON purchase_intents FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow authenticated read on analysis_events"
  ON analysis_events FOR SELECT TO authenticated USING (true);
