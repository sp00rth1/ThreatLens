/*
# Create diagnosis_reports table (single-tenant, no auth)

1. New Tables
- `diagnosis_reports`: saved ThreatLens diagnosis reports so users can look back at past analyses.
  - `id` (uuid, primary key, default gen_random_uuid)
  - `description` (text, not null): the user's original description of the problem
  - `device` (text, not null): device/context selected (computer, phone, browser, account, network)
  - `threat_id` (text, not null): identifier of the diagnosed threat type
  - `threat_name` (text, not null): human-readable threat name
  - `severity` (text, not null): low / medium / high / critical
  - `confidence` (integer, not null): confidence percentage 0-100
  - `matched_symptoms` (jsonb, not null): list of matched symptom strings
  - `answers` (jsonb, not null): follow-up question answers given during diagnosis
  - `created_at` (timestamptz, default now)

2. Security
- Enable RLS on `diagnosis_reports`.
- Grant SELECT, INSERT, DELETE to `anon` + `authenticated` (no sign-in in this app; reports are intentionally shared single-tenant prototype data).
- Policies allow anon + authenticated to insert, read, and delete rows (USING/WITH CHECK (true)) because this prototype has no accounts and stores no personal data beyond what the user typed.
*/

CREATE TABLE IF NOT EXISTS diagnosis_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  description text NOT NULL,
  device text NOT NULL,
  threat_id text NOT NULL,
  threat_name text NOT NULL,
  severity text NOT NULL,
  confidence integer NOT NULL,
  matched_symptoms jsonb NOT NULL DEFAULT '[]'::jsonb,
  answers jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE diagnosis_reports ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, DELETE ON diagnosis_reports TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_diagnosis_reports" ON diagnosis_reports;
CREATE POLICY "anon_select_diagnosis_reports" ON diagnosis_reports
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_diagnosis_reports" ON diagnosis_reports;
CREATE POLICY "anon_insert_diagnosis_reports" ON diagnosis_reports
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_diagnosis_reports" ON diagnosis_reports;
CREATE POLICY "anon_delete_diagnosis_reports" ON diagnosis_reports
FOR DELETE TO anon, authenticated USING (true);
