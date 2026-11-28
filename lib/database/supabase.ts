/**
 * Supabase Migration-Ready Configuration & Security Boundary (Phase 8 Preparation)
 *
 * Security Invariants (Section 13):
 * - Service-role credentials are NEVER referenced in client-side code.
 * - Public reads must rely exclusively on anon key + strict PostgreSQL RLS
 *   limiting anonymous SELECT to `workflow_state = 'Published'`.
 * - Active data provider remains 'local' until schema migration is approved.
 */

export interface SupabaseReadinessStatus {
  providerMode: "local" | "supabase";
  hasPublicUrl: boolean;
  hasAnonKey: boolean;
  isConfiguredForRead: boolean;
  migrationFile: string;
}

export function getSupabaseReadiness(): SupabaseReadinessStatus {
  const providerMode =
    process.env.ARCHIVE_DATA_PROVIDER === "supabase" ? "supabase" : "local";
  const hasPublicUrl = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const hasAnonKey = Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  return {
    providerMode,
    hasPublicUrl,
    hasAnonKey,
    isConfiguredForRead:
      providerMode === "supabase" && hasPublicUrl && hasAnonKey,
    migrationFile: "supabase/migrations/0001_initial_archive_schema.sql",
  };
}
