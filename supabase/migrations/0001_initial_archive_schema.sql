-- ============================================================================
-- The Rabiu Musa Kwankwaso Digital Archive
-- Migration 0001: Initial Institutional Schema, Full-Text Search & Strict RLS
-- ============================================================================
-- NOTE: This migration is prepared for Phase 8 Supabase deployment.
-- Do NOT execute against unrelated Supabase projects without explicit approval.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. Domain Enums
-- ----------------------------------------------------------------------------
CREATE TYPE public.verification_status AS ENUM (
  'Pending Research',
  'Pending Primary Source Verification',
  'Under Review',
  'Partially Verified',
  'Verified',
  'Contested',
  'Rejected',
  'Archived / Superseded'
);

CREATE TYPE public.editorial_workflow_state AS ENUM (
  'Draft',
  'Research Review',
  'Citation Review',
  'Editorial Approval',
  'Published',
  'Revision Requested',
  'Rejected',
  'Superseded',
  'Archived'
);

CREATE TYPE public.date_precision AS ENUM (
  'exact',
  'month_year',
  'year',
  'range',
  'approximate',
  'unknown'
);

CREATE TYPE public.project_lifecycle_stage AS ENUM (
  'Announced',
  'Approved',
  'Commenced',
  'Completed',
  'Commissioned',
  'Operational',
  'Independently Evaluated'
);

CREATE TYPE public.financial_record_type AS ENUM (
  'Original Announced Cost Estimate',
  'Approved Budget Allocation',
  'Contract Value',
  'Revised Contract Value',
  'Actual Disbursed Amount',
  'Unverified Claimed Expenditure',
  'Disputed / Claimed Arrears'
);

CREATE TYPE public.archive_role AS ENUM (
  'Researcher',
  'Editor',
  'Chief Archivist'
);

-- ----------------------------------------------------------------------------
-- 2. Institutional Users & Role Helper
-- ----------------------------------------------------------------------------
CREATE TABLE public.archive_users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role public.archive_role NOT NULL DEFAULT 'Researcher',
  institution_affiliation TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE OR REPLACE FUNCTION public.current_archive_role()
RETURNS public.archive_role
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.archive_users
  WHERE id = auth.uid() AND is_active = TRUE
  LIMIT 1;
$$;

-- ----------------------------------------------------------------------------
-- 3. Core Archival Tables
-- ----------------------------------------------------------------------------
CREATE TABLE public.sources (
  id TEXT PRIMARY KEY,
  catalog_id TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  author TEXT,
  institution TEXT NOT NULL,
  source_tier SMALLINT NOT NULL CHECK (source_tier BETWEEN 1 AND 6),
  source_category TEXT NOT NULL,
  publication_date_json JSONB,
  original_url TEXT,
  archive_location TEXT,
  language TEXT NOT NULL DEFAULT 'English',
  date_accessed DATE,
  is_complete_citation BOOLEAN NOT NULL DEFAULT FALSE,
  independence_note TEXT NOT NULL,
  verification_notes TEXT NOT NULL,
  search_vector TSVECTOR GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(institution, '') || ' ' || coalesce(author, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(verification_notes, '')), 'C')
  ) STORED,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.eras (
  id TEXT PRIMARY KEY,
  catalog_id TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  era_number TEXT NOT NULL,
  is_formal_public_office BOOLEAN NOT NULL DEFAULT TRUE,
  title TEXT NOT NULL,
  title_ha TEXT,
  official_role TEXT NOT NULL,
  official_role_ha TEXT,
  institution TEXT NOT NULL,
  period_label TEXT NOT NULL,
  start_date_json JSONB NOT NULL,
  end_date_json JSONB,
  date_conflict_note TEXT,
  historical_background TEXT NOT NULL,
  historical_background_ha TEXT,
  institutional_context TEXT NOT NULL,
  key_responsibilities JSONB NOT NULL DEFAULT '[]'::jsonb,
  major_policies_and_initiatives JSONB NOT NULL DEFAULT '[]'::jsonb,
  key_achievements JSONB NOT NULL DEFAULT '[]'::jsonb,
  challenges_and_controversies JSONB NOT NULL DEFAULT '[]'::jsonb,
  research_gaps JSONB NOT NULL DEFAULT '[]'::jsonb,
  citations JSONB NOT NULL DEFAULT '[]'::jsonb,
  verification_status public.verification_status NOT NULL DEFAULT 'Pending Primary Source Verification',
  workflow_state public.editorial_workflow_state NOT NULL DEFAULT 'Draft',
  search_vector TSVECTOR GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce(title, '') || ' ' || coalesce(official_role, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(institution, '') || ' ' || coalesce(period_label, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(historical_background, '')), 'C')
  ) STORED,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.timeline_events (
  id TEXT PRIMARY KEY,
  catalog_id TEXT NOT NULL UNIQUE,
  era_id TEXT NOT NULL REFERENCES public.eras(id) ON DELETE RESTRICT,
  title TEXT NOT NULL,
  title_ha TEXT,
  event_date_json JSONB NOT NULL,
  sort_year INTEGER NOT NULL,
  sort_month INTEGER NOT NULL DEFAULT 1,
  sort_day INTEGER NOT NULL DEFAULT 1,
  scope TEXT NOT NULL,
  record_type TEXT NOT NULL,
  institution TEXT NOT NULL,
  location TEXT NOT NULL,
  summary TEXT NOT NULL,
  summary_ha TEXT,
  significance_note TEXT NOT NULL,
  date_conflict_note TEXT,
  citations JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_document_ids TEXT[] NOT NULL DEFAULT '{}',
  related_project_ids TEXT[] NOT NULL DEFAULT '{}',
  related_contested_ids TEXT[] NOT NULL DEFAULT '{}',
  verification_status public.verification_status NOT NULL DEFAULT 'Pending Primary Source Verification',
  workflow_state public.editorial_workflow_state NOT NULL DEFAULT 'Draft',
  search_vector TSVECTOR GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(institution, '') || ' ' || coalesce(location, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(summary, '')), 'C')
  ) STORED,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.legacy_projects (
  id TEXT PRIMARY KEY,
  catalog_id TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  title_ha TEXT,
  era_id TEXT NOT NULL REFERENCES public.eras(id) ON DELETE RESTRICT,
  sector TEXT NOT NULL,
  locations TEXT[] NOT NULL DEFAULT '{}',
  location_detail TEXT NOT NULL,
  highest_verified_stage public.project_lifecycle_stage NOT NULL,
  attribution_json JSONB NOT NULL,
  milestones_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  financial_records_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  summary TEXT NOT NULL,
  summary_ha TEXT,
  historical_context TEXT NOT NULL,
  documented_outcomes TEXT NOT NULL,
  present_day_status TEXT NOT NULL,
  present_day_as_of TEXT NOT NULL,
  limitations_and_disputes TEXT,
  citations JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_document_ids TEXT[] NOT NULL DEFAULT '{}',
  related_contested_ids TEXT[] NOT NULL DEFAULT '{}',
  verification_status public.verification_status NOT NULL DEFAULT 'Pending Primary Source Verification',
  workflow_state public.editorial_workflow_state NOT NULL DEFAULT 'Draft',
  search_vector TSVECTOR GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(sector, '') || ' ' || coalesce(location_detail, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(summary, '') || ' ' || coalesce(historical_context, '')), 'C')
  ) STORED,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.documents (
  id TEXT PRIMARY KEY,
  catalog_id TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  title_ha TEXT,
  document_type TEXT NOT NULL,
  source_category TEXT NOT NULL,
  source_tier SMALLINT NOT NULL CHECK (source_tier BETWEEN 1 AND 6),
  author TEXT,
  issuing_institution TEXT NOT NULL,
  publication_date_json JSONB,
  event_date_json JSONB,
  language TEXT NOT NULL,
  original_language TEXT NOT NULL,
  description TEXT NOT NULL,
  description_ha TEXT,
  transcript_en TEXT NOT NULL,
  transcript_en_status TEXT NOT NULL,
  transcript_ha TEXT,
  transcript_ha_status TEXT NOT NULL,
  copyright_status TEXT NOT NULL,
  copyright_notice TEXT NOT NULL,
  original_url TEXT,
  storage_reference TEXT,
  file_type TEXT,
  can_download BOOLEAN NOT NULL DEFAULT FALSE,
  related_era_ids TEXT[] NOT NULL DEFAULT '{}',
  related_event_ids TEXT[] NOT NULL DEFAULT '{}',
  related_project_ids TEXT[] NOT NULL DEFAULT '{}',
  citations JSONB NOT NULL DEFAULT '[]'::jsonb,
  verification_status public.verification_status NOT NULL DEFAULT 'Pending Primary Source Verification',
  workflow_state public.editorial_workflow_state NOT NULL DEFAULT 'Draft',
  search_vector TSVECTOR GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(issuing_institution, '') || ' ' || coalesce(document_type, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(description, '') || ' ' || coalesce(transcript_en, '')), 'C')
  ) STORED,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.contested_records (
  id TEXT PRIMARY KEY,
  catalog_id TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  title_ha TEXT,
  era_id TEXT NOT NULL REFERENCES public.eras(id) ON DELETE RESTRICT,
  related_project_id TEXT REFERENCES public.legacy_projects(id) ON DELETE SET NULL,
  disputed_detail TEXT NOT NULL,
  summary TEXT NOT NULL,
  accounts_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  editorial_assessment TEXT NOT NULL,
  last_reviewed_date DATE NOT NULL,
  verification_status public.verification_status NOT NULL DEFAULT 'Contested',
  workflow_state public.editorial_workflow_state NOT NULL DEFAULT 'Draft',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.media_assets (
  id TEXT PRIMARY KEY,
  catalog_id TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  r2_object_key TEXT,
  mime_type TEXT NOT NULL,
  byte_size BIGINT,
  creator_or_agency TEXT NOT NULL,
  capture_date_json JSONB NOT NULL,
  location TEXT NOT NULL,
  copyright_status TEXT NOT NULL,
  license_note TEXT NOT NULL,
  is_placeholder BOOLEAN NOT NULL DEFAULT TRUE,
  alt_text_en TEXT NOT NULL,
  alt_text_ha TEXT NOT NULL,
  verification_status public.verification_status NOT NULL DEFAULT 'Pending Primary Source Verification',
  workflow_state public.editorial_workflow_state NOT NULL DEFAULT 'Draft',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.research_backlog (
  id TEXT PRIMARY KEY,
  catalog_id TEXT NOT NULL UNIQUE,
  topic TEXT NOT NULL,
  era_id TEXT REFERENCES public.eras(id) ON DELETE SET NULL,
  priority TEXT NOT NULL CHECK (priority IN ('High', 'Medium', 'Low')),
  needed_primary_sources TEXT[] NOT NULL DEFAULT '{}',
  current_status public.verification_status NOT NULL DEFAULT 'Pending Primary Source Verification',
  notes TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.editorial_reviews (
  id TEXT PRIMARY KEY,
  record_catalog_id TEXT NOT NULL,
  record_type TEXT NOT NULL,
  record_title TEXT NOT NULL,
  submitted_by UUID REFERENCES public.archive_users(id),
  assigned_reviewer UUID REFERENCES public.archive_users(id),
  workflow_state public.editorial_workflow_state NOT NULL DEFAULT 'Draft',
  verification_status public.verification_status NOT NULL DEFAULT 'Under Review',
  citation_count INTEGER NOT NULL DEFAULT 0,
  has_primary_source BOOLEAN NOT NULL DEFAULT FALSE,
  review_note TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  actor_id UUID REFERENCES public.archive_users(id),
  actor_name TEXT NOT NULL,
  actor_role public.archive_role NOT NULL,
  action TEXT NOT NULL,
  record_catalog_id TEXT NOT NULL,
  previous_state TEXT NOT NULL,
  next_state TEXT NOT NULL,
  rationale TEXT NOT NULL
);

CREATE TABLE public.public_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_type TEXT NOT NULL,
  target_catalog_id TEXT,
  submitter_name TEXT NOT NULL,
  submitter_email TEXT NOT NULL,
  affiliation TEXT,
  source_title TEXT NOT NULL,
  source_tier SMALLINT NOT NULL CHECK (source_tier BETWEEN 1 AND 6),
  source_url_or_repository TEXT NOT NULL,
  summary TEXT NOT NULL,
  triage_status TEXT NOT NULL DEFAULT 'Pending Triage',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 4. Indexes (Full-Text Search & Facets)
-- ----------------------------------------------------------------------------
CREATE INDEX idx_sources_fts ON public.sources USING GIN (search_vector);
CREATE INDEX idx_eras_fts ON public.eras USING GIN (search_vector);
CREATE INDEX idx_timeline_fts ON public.timeline_events USING GIN (search_vector);
CREATE INDEX idx_projects_fts ON public.legacy_projects USING GIN (search_vector);
CREATE INDEX idx_documents_fts ON public.documents USING GIN (search_vector);

CREATE INDEX idx_timeline_era_sort ON public.timeline_events (era_id, sort_year, sort_month, sort_day);
CREATE INDEX idx_projects_locations_gin ON public.legacy_projects USING GIN (locations);
CREATE INDEX idx_projects_sector_stage ON public.legacy_projects (sector, highest_verified_stage);
CREATE INDEX idx_documents_category_tier ON public.documents (source_category, source_tier);

-- ----------------------------------------------------------------------------
-- 5. Immutable Audit Log Protection Trigger
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.prevent_audit_log_mutation()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  RAISE EXCEPTION 'Archive audit_logs are append-only and cannot be modified or deleted.';
END;
$$;

CREATE TRIGGER trg_audit_logs_immutable
BEFORE UPDATE OR DELETE ON public.audit_logs
FOR EACH ROW EXECUTE FUNCTION public.prevent_audit_log_mutation();

-- ----------------------------------------------------------------------------
-- 6. Strict Row Level Security (RLS)
-- ----------------------------------------------------------------------------
ALTER TABLE public.archive_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.eras ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.timeline_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.legacy_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contested_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.research_backlog ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.editorial_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.public_submissions ENABLE ROW LEVEL SECURITY;

-- Public read access ONLY for published historical records
CREATE POLICY "Public read published eras" ON public.eras
  FOR SELECT TO anon, authenticated
  USING (workflow_state = 'Published' OR public.current_archive_role() IS NOT NULL);

CREATE POLICY "Public read published timeline" ON public.timeline_events
  FOR SELECT TO anon, authenticated
  USING (workflow_state = 'Published' OR public.current_archive_role() IS NOT NULL);

CREATE POLICY "Public read published projects" ON public.legacy_projects
  FOR SELECT TO anon, authenticated
  USING (workflow_state = 'Published' OR public.current_archive_role() IS NOT NULL);

CREATE POLICY "Public read published documents" ON public.documents
  FOR SELECT TO anon, authenticated
  USING (workflow_state = 'Published' OR public.current_archive_role() IS NOT NULL);

CREATE POLICY "Public read published contested" ON public.contested_records
  FOR SELECT TO anon, authenticated
  USING (workflow_state = 'Published' OR public.current_archive_role() IS NOT NULL);

CREATE POLICY "Public read published media" ON public.media_assets
  FOR SELECT TO anon, authenticated
  USING (workflow_state = 'Published' OR public.current_archive_role() IS NOT NULL);

CREATE POLICY "Public read sources" ON public.sources
  FOR SELECT TO anon, authenticated USING (TRUE);

CREATE POLICY "Public read research backlog" ON public.research_backlog
  FOR SELECT TO anon, authenticated USING (TRUE);

-- Editorial write permissions: Editors & Chief Archivists only for publication
CREATE POLICY "Staff manage drafts eras" ON public.eras
  FOR ALL TO authenticated
  USING (public.current_archive_role() IN ('Researcher', 'Editor', 'Chief Archivist'))
  WITH CHECK (
    (workflow_state <> 'Published' AND public.current_archive_role() IN ('Researcher', 'Editor', 'Chief Archivist'))
    OR (workflow_state = 'Published' AND public.current_archive_role() = 'Chief Archivist')
  );

-- Internal governance tables: never readable by anon
CREATE POLICY "Staff read archive users" ON public.archive_users
  FOR SELECT TO authenticated
  USING (id = auth.uid() OR public.current_archive_role() = 'Chief Archivist');

CREATE POLICY "Staff read editorial reviews" ON public.editorial_reviews
  FOR SELECT TO authenticated
  USING (public.current_archive_role() IS NOT NULL);

CREATE POLICY "Staff read audit logs" ON public.audit_logs
  FOR SELECT TO authenticated
  USING (public.current_archive_role() IN ('Editor', 'Chief Archivist'));

CREATE POLICY "Staff append audit logs" ON public.audit_logs
  FOR INSERT TO authenticated
  WITH CHECK (public.current_archive_role() IS NOT NULL);

-- Public evidence submissions: anyone can insert; only Editors/Chief Archivists read
CREATE POLICY "Public insert evidence submission" ON public.public_submissions
  FOR INSERT TO anon, authenticated
  WITH CHECK (triage_status = 'Pending Triage');

CREATE POLICY "Editors read submissions" ON public.public_submissions
  FOR SELECT TO authenticated
  USING (public.current_archive_role() IN ('Editor', 'Chief Archivist'));
