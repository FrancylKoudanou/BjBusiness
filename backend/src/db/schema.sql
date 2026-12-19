-- ============================================================================
-- BJ Business — Schéma PostgreSQL préparatoire (Version 2 : Auth & Dashboard)
-- Ce fichier documente le modèle relationnel cible dès l'activation de Postgres.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  company_name TEXT,
  email TEXT UNIQUE NOT NULL,
  whatsapp TEXT,
  country_code VARCHAR(4) NOT NULL,
  password_hash TEXT NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'importer',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sourcing_quotes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code VARCHAR(24) UNIQUE NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  contact_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  contact_whatsapp TEXT,
  product_name TEXT NOT NULL,
  category VARCHAR(64) NOT NULL,
  china_hub VARCHAR(64) NOT NULL DEFAULT 'Guangzhou',
  destination_country VARCHAR(64) NOT NULL,
  destination_port VARCHAR(64),
  quantity_estimate TEXT,
  transport_mode VARCHAR(24) NOT NULL DEFAULT 'maritime',
  details TEXT,
  status VARCHAR(32) NOT NULL DEFAULT 'received',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name TEXT NOT NULL,
  sender_email TEXT NOT NULL,
  sender_whatsapp TEXT,
  subject VARCHAR(120) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(24) NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(80) NOT NULL,
  country VARCHAR(60) NOT NULL,
  role VARCHAR(80),
  feedback TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
