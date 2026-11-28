/**
 * Database Row Interfaces matching supabase/migrations/0001_initial_archive_schema.sql
 *
 * Kept strictly aligned with PostgreSQL column naming so the repository layer
 * can transition cleanly from the local development dataset to Supabase once
 * schema migration is explicitly approved.
 */

import type {
  CopyrightStatus,
  DatePrecision,
  DocumentType,
  EditorialWorkflowState,
  FinancialCategory,
  GeographicScope,
  ProjectLifecycleStage,
  ProjectSector,
  SourceCategory,
  SourceTier,
  TimelineRecordType,
  TranslationStatus,
  VerificationStatus,
} from "./archive";

export interface DbEraRow {
  id: string;
  slug: string;
  catalog_id: string;
  era_number: string;
  title: string;
  title_ha: string;
  is_formal_public_office: boolean;
  start_date_iso: string | null;
  start_date_display_en: string;
  start_date_precision: DatePrecision;
  end_date_iso: string | null;
  end_date_display_en: string;
  end_date_precision: DatePrecision;
  date_validation_note: string;
  official_position: string;
  official_position_ha: string;
  institution: string;
  scope: GeographicScope;
  short_description: string;
  short_description_ha: string;
  historical_background: string;
  political_context: string;
  legislative_highlights: string[];
  research_gaps: string[];
  verification_status: VerificationStatus;
  workflow_state: EditorialWorkflowState;
  created_at: string;
  updated_at: string;
}

export interface DbSourceRow {
  id: string;
  catalog_id: string;
  title: string;
  author: string | null;
  institution: string;
  source_category: SourceCategory;
  source_tier: SourceTier;
  publication_date_iso: string | null;
  publication_date_display: string | null;
  publication_date_precision: DatePrecision;
  document_date_iso: string | null;
  document_date_display: string | null;
  original_url: string | null;
  repository_location: string | null;
  document_reference: string | null;
  page_or_section_ref: string | null;
  language: string;
  copyright_status: CopyrightStatus;
  date_accessed: string | null;
  file_attachment_ref: string | null;
  verification_notes: string;
  independence_note: string;
  is_complete_citation: boolean;
  created_at: string;
  updated_at: string;
}

export interface DbTimelineEventRow {
  id: string;
  catalog_id: string;
  title: string;
  title_ha: string | null;
  event_date_iso: string | null;
  event_date_end_iso: string | null;
  event_date_display_en: string;
  date_precision: DatePrecision;
  date_uncertainty_note: string | null;
  sort_year: number;
  sort_order: number;
  description: string;
  description_ha: string | null;
  institutional_context: string;
  era_id: string;
  scope: GeographicScope;
  record_type: TimelineRecordType;
  location: string;
  verification_status: VerificationStatus;
  workflow_state: EditorialWorkflowState;
  created_at: string;
  updated_at: string;
}

export interface DbLegacyProjectRow {
  id: string;
  catalog_id: string;
  title: string;
  title_ha: string | null;
  short_summary: string;
  short_summary_ha: string | null;
  era_id: string;
  administration: string;
  sector: ProjectSector;
  classification: string;
  scope: GeographicScope;
  location: string;
  lga: string;
  sponsoring_government: string;
  responsible_institution: string;
  implementing_agency: string;
  funding_source: string;
  project_owner: string;
  contractor: string | null;
  officeholder_relationship: string;
  attribution_uncertainty_note: string | null;
  problem_addressed: string;
  policy_objective: string;
  project_description: string;
  implementation_history: string;
  documented_outcomes: string;
  known_limitations: string;
  post_administration_continuity: string;
  present_day_status: string;
  present_day_status_verification: VerificationStatus;
  verification_status: VerificationStatus;
  workflow_state: EditorialWorkflowState;
  created_at: string;
  updated_at: string;
}

export interface DbProjectLifecycleRow {
  id: string;
  project_id: string;
  stage: ProjectLifecycleStage;
  event_date_iso: string | null;
  event_date_display_en: string;
  date_precision: DatePrecision;
  description: string;
  verification_status: VerificationStatus;
  created_at: string;
}

export interface DbFinancialRecordRow {
  id: string;
  project_id: string;
  amount: number | null;
  amount_display: string;
  currency: string;
  category: FinancialCategory;
  financial_year: string | null;
  value_type: string;
  funding_source: string;
  source_id: string;
  date_recorded: string;
  verification_status: VerificationStatus;
  notes: string;
  created_at: string;
}

export interface DbArchiveDocumentRow {
  id: string;
  catalog_id: string;
  title: string;
  title_ha: string | null;
  author: string | null;
  issuing_institution: string;
  document_type: DocumentType;
  source_category: SourceCategory;
  source_tier: SourceTier;
  publication_date_iso: string | null;
  publication_date_display: string | null;
  event_date_iso: string | null;
  event_date_display: string | null;
  language: string;
  original_language: string;
  description: string;
  description_ha: string | null;
  transcript_en: string;
  transcript_en_status: TranslationStatus;
  transcript_ha: string | null;
  transcript_ha_status: TranslationStatus;
  copyright_status: CopyrightStatus;
  copyright_notice: string;
  can_download: boolean;
  file_type: string | null;
  file_size: string | null;
  r2_storage_key: string | null;
  original_url: string | null;
  verification_status: VerificationStatus;
  workflow_state: EditorialWorkflowState;
  created_at: string;
  updated_at: string;
}
