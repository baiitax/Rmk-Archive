# The Rabiu Musa Kwankwaso Digital Archive

> **Preserve the Record. Organize the Evidence. Make History Searchable.**

An institutional, evidence-based digital public-history archive documenting the public-service record of Senator Rabiu Musa Kwankwaso and contemporary Kano State and Nigerian history (1975–Present).

## Core Modules

| Route | Module | Description |
| --- | --- | --- |
| `/` | Homepage | Institutional masthead, live repository telemetry, 8 formal career eras + separately classified 2019–Present post-office section, featured documents, and methodology overview. |
| `/timeline` | Interactive Timeline | Vertical reading view & desktop horizontal scrubber, combined filters, URL deep links, and accessible dossier drawers. |
| `/eras` & `/eras/[slug]` | Career Era Chapters | 8 formal office eras (`RMK-ERA-001`–`RMK-ERA-008`) plus `post-office-2019-present` (`RMK-ERA-009`), with date-conflict transparency, contested records, and explicit research gaps. |
| `/legacy` & `/legacy/[id]` | Legacy & Impact Database | Searchable, paginated project registry covering all 44 Kano LGAs + non-LGA scopes, 7-stage lifecycles, institutional attribution separation, and strictly categorized financial ledgers. |
| `/library` & `/library/[id]` | Document, Speech & Media Library | 6 source categories, Master Source Registry, EN/HA transcript reader with honest translation-status notices, copyright compliance, and APA/Chicago/MLA citation export. |
| `/search` | Unified Archive Search | Cross-archive scored search with highlighted terms, category tabs, status filtering, pagination, and URL persistence. |
| `/methodology` | Editorial Standards | 12-section historiographical methodology, 6-tier source rubric, 7-stage lifecycle taxonomy, active Research Backlog, and Zod-validated public evidence intake prototype. |
| `/admin` | Editorial Workbench (UI Prototype) | Explicitly labeled UI prototype demonstrating Researcher / Editor / Chief Archivist workflow transitions, citation gating, and audit logs prior to Supabase Auth activation. |

## Scripts

```bash
npm install        # Install dependencies
npm run dev        # Start local dev server on 0.0.0.0:3000
npm run typecheck  # Strict TypeScript check (tsc --noEmit)
npm run lint       # ESLint check
npm test           # Vitest unit & archival integrity suite
npm run build      # Production Next.js build
```

## Documentation & Phase 8 Migration

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — System architecture, Supabase migration checklist, and Cloudflare R2 storage rules.
- [`docs/EDITORIAL_CHARTER.md`](docs/EDITORIAL_CHARTER.md) — Evidentiary standards, neutrality rules, and bilingual EN/HA policy.
- [`supabase/migrations/0001_initial_archive_schema.sql`](supabase/migrations/0001_initial_archive_schema.sql) — Production-ready PostgreSQL schema with GIN FTS, immutable audit log trigger, and strict Row Level Security (RLS).
