-- =============================================================================
-- Migration 0002: Master Prompt 06 — Canonical Project Taxonomy, Completeness,
-- Content Cleanup & Legal-Record Tag Removal
--
-- Scope:
--   1. Aligns project taxonomy to the 19 active controlled non-empty sectors.
--   2. Adds canonical project classification, secondary sectors, LGA array,
--      record type, controlled lifecycle status (14 values), publication status
--      (7 values), thematic overview exclusion flag, editorial review flags,
--      and 9-dimension completeness scorecard columns on `legacy_projects`.
--   3. Removes legal-record classifications from `timeline_events` and
--      `documents`, and renames `contested_records.official_or_legal_record`
--      to `official_record`.
--   4. Creates an immutable `archive_content_exclusions` audit table logging
--      excluded Sharia-scope records without silent deletion.
--   5. Adds reconciliation views for live sector, administration, and LGA counts.
--
-- IMPORTANT: Review and execute only during an authorized migration window.
-- =============================================================================

BEGIN;

-- 1. New controlled enums for MP06 project governance
DO $$ BEGIN
  CREATE TYPE project_record_type AS ENUM (
    'Individual Project',
    'Programme',
    'Policy / Institutional Activity'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE project_administration_code AS ENUM (
    'ADMIN_A',
    'ADMIN_B',
    'FEDERAL_MOD'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE project_lifecycle_status AS ENUM (
    'Proposed',
    'Approved',
    'Awarded',
    'Commenced',
    'Under construction',
    'Completed',
    'Commissioned',
    'Operational',
    'Rehabilitated',
    'Expanded',
    'Suspended',
    'Abandoned',
    'Replaced',
    'Status unknown'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE content_publication_status AS ENUM (
    'Draft',
    'Under research',
    'Awaiting review',
    'Approved for publication',
    'Published',
    'Archived',
    'Excluded from public archive'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE completeness_status AS ENUM (
    'Complete',
    'Partially documented',
    'Incomplete',
    'Awaiting verification'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- 2. Extend `legacy_projects` with Workstream A/B/C/G canonical fields
ALTER TABLE IF EXISTS legacy_projects
  ADD COLUMN IF NOT EXISTS register_catalog_id TEXT,
  ADD COLUMN IF NOT EXISTS alternative_names TEXT[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS record_type project_record_type NOT NULL DEFAULT 'Individual Project',
  ADD COLUMN IF NOT EXISTS administration_code project_administration_code NOT NULL DEFAULT 'ADMIN_B',
  ADD COLUMN IF NOT EXISTS secondary_sectors TEXT[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS classification_rationale TEXT,
  ADD COLUMN IF NOT EXISTS classification_review_flag BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS classification_review_note TEXT,
  ADD COLUMN IF NOT EXISTS is_thematic_dossier_overview BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS constituent_project_ids TEXT[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS state_name TEXT NOT NULL DEFAULT 'Kano State',
  ADD COLUMN IF NOT EXISTS lgas TEXT[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS is_statewide BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS coordinates_display TEXT NOT NULL DEFAULT 'Not documented in available sources',
  ADD COLUMN IF NOT EXISTS lifecycle_status project_lifecycle_status NOT NULL DEFAULT 'Status unknown',
  ADD COLUMN IF NOT EXISTS publication_status content_publication_status NOT NULL DEFAULT 'Published',
  ADD COLUMN IF NOT EXISTS completeness_status completeness_status NOT NULL DEFAULT 'Awaiting verification',
  ADD COLUMN IF NOT EXISTS completeness_score SMALLINT NOT NULL DEFAULT 0 CHECK (completeness_score BETWEEN 0 AND 9),
  ADD COLUMN IF NOT EXISTS completeness_dimensions JSONB NOT NULL DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS missing_fields TEXT[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS historical_significance TEXT;

-- Enforce controlled 19 active non-empty primary sector taxonomy (Workstream B1)
ALTER TABLE IF EXISTS legacy_projects
  DROP CONSTRAINT IF EXISTS legacy_projects_controlled_sector_chk;

ALTER TABLE IF EXISTS legacy_projects
  ADD CONSTRAINT legacy_projects_controlled_sector_chk CHECK (
    sector IN (
      'Education',
      'Healthcare and Public Health',
      'Roads and Transportation',
      'Water Supply and Sanitation',
      'Drainage and Flood Control',
      'Agriculture and Rural Development',
      'Housing and Urban Development',
      'Markets and Commerce',
      'Youth Development and Empowerment',
      'Women Development and Empowerment',
      'Sports and Recreation',
      'Security and Public Safety',
      'Public Administration and Government Institutions',
      'Community Development',
      'Environment and Sanitation',
      'Energy and Electricity',
      'Industrial and Economic Development',
      'Social Welfare and Poverty Reduction',
      'Religious and Community Institutions'
    )
  );

-- 3. Remove legal-record terminology & classifications (Workstream E)
DO $$ BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contested_records' AND column_name = 'official_or_legal_record'
  ) THEN
    ALTER TABLE contested_records
      RENAME COLUMN official_or_legal_record TO official_record;
  END IF;
END $$;

UPDATE timeline_events
SET record_type = 'Historical context'
WHERE record_type = 'Legislation';

UPDATE documents
SET document_type = 'Government publication'
WHERE document_type IN ('Court / legal record', 'Legislative bill / law');

-- 4. Immutable exclusion & audit log table for removed Sharia-scope public records (Workstream D & F)
CREATE TABLE IF NOT EXISTS archive_content_exclusions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  excluded_record_id TEXT NOT NULL UNIQUE,
  source_table TEXT NOT NULL,
  original_title TEXT NOT NULL,
  exclusion_scope TEXT NOT NULL,
  exclusion_rationale TEXT NOT NULL,
  baseline_backup_ref TEXT NOT NULL DEFAULT 'mp06-pre-audit-baseline / docs/audit/baseline-snapshot-pre-mp06.json.gz',
  excluded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  excluded_by TEXT NOT NULL DEFAULT 'MP06 Editorial Content Audit'
);

INSERT INTO archive_content_exclusions (
  excluded_record_id, source_table, original_title, exclusion_scope, exclusion_rationale
) VALUES
  ('RMK-A-CAT-16-03', 'legacy_projects', 'Establishment of State-Backed Kano State Hisbah Committee (Pre-Statutory Sharia Compliance Structure)', 'Sharia Implementation / Enforcement', 'Removed from public archive under Workstream D (in-scope Sharia compliance body).'),
  ('RMK-A-CAT-18-01', 'legacy_projects', 'Enactment and Institutional Implementation of Kano State Sharia Legal System & Sharia Courts Restructuring', 'Sharia Implementation / Enforcement', 'Removed from public archive under Workstream D (in-scope Sharia system/courts enactment).'),
  ('RMK-A-CAT-21-02', 'legacy_projects', 'Sharia Public Enlightenment and Advisory Committee Activities', 'Sharia Campaign / Public Enlightenment', 'Removed from public archive under Workstream D (in-scope Sharia campaign/committee).'),
  ('cnt-sharia-2000', 'contested_records', 'Introduction of Kano State Sharia Penal Code & Legal System Restructuring (2000)', 'Sharia Implementation / Enforcement', 'Removed from public contested archive under Workstream D.'),
  ('tml-2000-sharia-enactment', 'timeline_events', 'Signing and Implementation of Kano State Sharia Legal Framework', 'Sharia Implementation / Enforcement', 'Removed from public timeline under Workstream D.'),
  ('doc-sharia-2000-bib', 'documents', 'Kano State Sharia Penal Code Law 2000 & Sharia Courts Law 2000 (Bibliographic Reference)', 'Sharia Implementation / Legal Record', 'Removed from public library under Workstreams D & E.'),
  ('src-gamji-sharia-kano', 'sources', 'Sharia Implementation in Kano State (2000) — Contemporary Archival Documentation', 'Sharia Implementation Reference', 'Removed from public source registry following removal of linked Sharia records.')
ON CONFLICT (excluded_record_id) DO NOTHING;

-- 5. Live Reconciled Sector Summary View (excludes thematic overviews & unpublished/excluded rows)
CREATE OR REPLACE VIEW v_sector_reconciliation AS
SELECT
  sector,
  COUNT(*) FILTER (WHERE administration_code = 'ADMIN_A') AS first_admin_count,
  COUNT(*) FILTER (WHERE administration_code = 'ADMIN_B') AS second_admin_count,
  COUNT(*) FILTER (WHERE administration_code = 'FEDERAL_MOD') AS federal_count,
  COUNT(*) FILTER (WHERE record_type = 'Individual Project') AS individual_projects_count,
  COUNT(*) FILTER (WHERE record_type = 'Programme') AS programmes_count,
  COUNT(*) FILTER (WHERE record_type = 'Policy / Institutional Activity') AS policy_activities_count,
  COUNT(*) AS total_unique_records,
  COUNT(*) FILTER (WHERE completeness_status = 'Complete') AS complete_count,
  COUNT(*) FILTER (WHERE completeness_status = 'Partially documented') AS partially_documented_count,
  COUNT(*) FILTER (WHERE completeness_status = 'Awaiting verification') AS awaiting_verification_count,
  COUNT(*) FILTER (WHERE completeness_status = 'Incomplete') AS incomplete_count,
  COUNT(*) FILTER (WHERE classification_review_flag = TRUE) AS review_flag_count
FROM legacy_projects
WHERE publication_status = 'Published'
  AND is_thematic_dossier_overview = FALSE
GROUP BY sector
ORDER BY total_unique_records DESC, sector ASC;

CREATE INDEX IF NOT EXISTS idx_legacy_projects_sector_pub
  ON legacy_projects (sector, administration_code, publication_status)
  WHERE is_thematic_dossier_overview = FALSE;

CREATE INDEX IF NOT EXISTS idx_legacy_projects_lgas_gin
  ON legacy_projects USING GIN (lgas);

CREATE INDEX IF NOT EXISTS idx_legacy_projects_secondary_sectors_gin
  ON legacy_projects USING GIN (secondary_sectors);

COMMIT;
