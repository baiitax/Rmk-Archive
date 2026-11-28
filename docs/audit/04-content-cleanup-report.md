# 04 — Content Cleanup Report (Master Prompt 06 — Workstreams D & E)

**Archive:** The Kwankwaso Historical Digital Archive  
**Cleanup Date:** 28 November 2026  
**Pre-Cleanup Immutable Backup:** Git tag `mp06-pre-audit-baseline` + `/home/user/docs/audit/baseline-snapshot-pre-mp06.json.gz`  
**Audit Trail Migration:** `supabase/migrations/0002_mp06_canonical_projects_taxonomy_and_cleanup.sql` (`archive_content_exclusions` table)

---

## 1. Workstream D — Sharia-Related Content Audit, Removals & Mixed-Record Dispositions

### 1.1 Full Public Records Removed (7 Records Excluded from Public Archive)

| Record ID | Dataset / File | Original Title | Exclusion Scope | Live Route Verification |
| --- | --- | --- | --- | --- |
| `RMK-A-CAT-16-03` | `data/legacy/register/part1-meta-categories-admin-a.ts` | Establishment of State-Backed Kano State Hisbah Committee (Pre-Statutory Sharia Compliance Structure) | Sharia Enforcement / Compliance Body | `/legacy/rmk-a-cat-16-03` → **HTTP 404** ✅ |
| `RMK-A-CAT-18-01` | `data/legacy/register/part1-meta-categories-admin-a.ts` | Enactment and Institutional Implementation of Kano State Sharia Legal System & Sharia Courts Restructuring | Sharia System & Courts Implementation | `/legacy/rmk-a-cat-18-01` → **HTTP 404** ✅ |
| `RMK-A-CAT-21-02` | `data/legacy/register/part1-meta-categories-admin-a.ts` | Sharia Public Enlightenment and Advisory Committee Activities | Sharia Public Campaign / Advisory Body | `/legacy/rmk-a-cat-21-02` → **HTTP 404** ✅ |
| `cnt-sharia-2000` | `data/contested/index.ts` | Introduction of Kano State Sharia Penal Code & Legal System Restructuring (2000) | Sharia Implementation Contested Record | Removed from Contested Registry ✅ |
| `tml-2000-sharia-enactment` | `data/timeline/index.ts` | Signing and Implementation of Kano State Sharia Legal Framework | Sharia Timeline Milestone | `/timeline/tml-2000-sharia-enactment` → **HTTP 404** ✅ |
| `doc-sharia-2000-bib` | `data/documents/index.ts` | Kano State Sharia Penal Code Law 2000 & Sharia Courts Law 2000 (Bibliographic Reference) | Sharia Legal Document Reference | `/library/doc-sharia-2000-bib` → **HTTP 404** ✅ |
| `src-gamji-sharia-kano` | `data/sources/index.ts` | Sharia Implementation in Kano State (2000) — Contemporary Archival Documentation | Sharia-Specific Source Record | Removed from Public Source Registry ✅ |

### 1.2 Mixed-Context References Cleaned While Preserving Unrelated Public-Service Records (10 Files)

- `lib/search/engine.ts`: Removed `"Sharia 2000"` from `SEARCH_SUGGESTIONS` (replaced with `"Watari Water"`, `"KAROTA"`, `"Tiga Hydro"`).
- `data/eras/index.ts`: Cleaned Sharia references from `era-04-first-governorship` (preserving all unrelated Wudil university, education, healthcare, water, and electoral-reform history) and `era-09-post-office`.
- `data/sources/index.ts`: Updated `src-eisa-2012` scope note without altering bibliographic provenance.
- `data/backlog/index.ts`: Updated `bkl-004` to focus strictly on Kano State Official Gazettes for KUT Wudil, KANSIEC, and FY 1999–2003 budget enactments.
- `data/legacy/register/part1-meta-categories-admin-a.ts`: Updated `REGISTER_METADATA` counts (`104` Admin A rows, `244` total rows, `232` deduplicated Kano unique) and cleaned category notes on `A-CAT-16`, `A-CAT-18`, `A-CAT-19`, `A-CAT-21`, and `B-CAT-19`.
- `data/legacy/register/part2-admin-b.ts`: Cleaned incidental Hisbah agency tags on retained non-Sharia social welfare records `RMK-B-CAT-13-04`, `RMK-B-CAT-19-01`, and `RMK-B-CAT-19-03`.
- `data/legacy/register/part3-lgas-programmes-finances.ts`: Cleaned incidental Sharia/Hisbah mentions in `KN-LGA-21` (Kano Municipal), `PRG-B-11` (Mass Wedding), `CAR-04` (Career Role 4), `PRESENT_DAY_VALUE_ASSESSMENT`, and `QUALITY_CONTROL_AUDIT`.

### 1.3 Mixed-Scope & Non-Sharia Records Retained with Transparency

1. **Retained Unrelated Non-Sharia Public-Service & Community Records (Never Erased):**
   - `RMK-A-CAT-21-01` & `RMK-B-CAT-21-02` (Hajj Pilgrimage Operations & Hajj Camp Upgrades)
   - `RMK-A-CAT-21-03` & `RMK-B-CAT-21-03` (Kano Emirate Council Statutory Support & 2014 Succession)
   - `RMK-B-CAT-21-01` & `RMK-B-CAT-21-04` (Community Mosques, Public Cemeteries, Islamiyya Schools & Recitation Competitions)
   - `RMK-A-CAT-05-07` (Aminu Kano College of Islamic and Legal Studies — accredited state tertiary college)
   - `RMK-B-CAT-01-05` (Model Tsangaya / Integrated Qur'anic Boarding Schools)
   - `RMK-B-CAT-19-02` (Anti-Street-Begging Policy & Almajiri/Destitute Rehabilitation Support)
2. **Retained Mixed-Context Records Explicitly Flagged for Editorial Governance Review (`classificationReviewFlag: true`):**
   - `RMK-B-CAT-19-01` (*Kano State Mass Wedding Social Welfare Programme — Auren Gata*): Retained under `Social Welfare and Poverty Reduction` with incidental Hisbah reference removed; flagged for governance confirmation.
   - `RMK-B-CAT-19-03` (*Monthly Stipends & Welfare Support for Persons with Disabilities and Destitutes*): Retained under `Social Welfare and Poverty Reduction`; flagged for governance confirmation.
   - `RMK-A-CAT-18-03` (*Kano State Censorship Board*): Retained under `Public Administration and Government Institutions` as statutory film/publication licensing regulator; flagged for governance confirmation.
3. **Verified Linguistic False Positives Retained (3 Hausa Judicial Honorific Strings):**
   - `data/contested/index.ts:14`, `data/documents/index.ts:73`, and `data/timeline/index.ts:275` contain the standard Hausa judicial title **`Mai Shari'a Ahmed Badamasi`** (= *"Hon. Justice Ahmed Badamasi"*, chair of the 2004 Kano State Administrative Commission of Inquiry). This is the standard Hausa word for a civil High Court Judge and has zero relation to Sharia law implementation; retained accurately in Hausa titles and explicitly documented here.

---

## 2. Workstream E — Legal-Record Tag & Classification Removal

Every legal-record taxonomy category, badge, filter, document type, timeline type, navigation label, and schema field was removed from the public application without deleting unrelated historical projects or official source records:

| Layer | Pre-Cleanup Legal-Record Element | Post-Cleanup Replacement / Action |
| --- | --- | --- |
| Sector Taxonomy (`types/archive.ts`, `lib/archive/constants.ts`, `lib/archive/slugs.ts`) | `"Legislation and Governance"` sector (`/sectors/legislation-and-governance`) | Replaced by `"Public Administration and Government Institutions"`; legacy URL returns **HTTP 404** ✅ |
| Timeline Record Types (`types/archive.ts`, `lib/archive/constants.ts`, `data/timeline/index.ts`) | `"Legislation"` timeline record type (`tml-1994-constitutional-conf`) | Removed from controlled `TIMELINE_RECORD_TYPES` (7 clean types); `tml-1994-constitutional-conf` reclassified to `"Historical context"` ✅ |
| Document Types (`types/archive.ts`, `lib/validation/schemas.ts`) | `"Court / legal record"`, `"Legislative bill / law"` | Removed from `DocumentType` union and Zod schemas; zero remaining documents use either type ✅ |
| Contested Record Schema (`types/archive.ts`, `data/contested/index.ts`, `lib/search/engine.ts`, `EraChapterView.tsx`, `app/admin/contested-records/[id]/page.tsx`) | `officialOrLegalRecord` property & `"Official or Legal Record"` / `"Official / Legal Position"` UI headers | Renamed to `officialRecord` and `"Official & Institutional Record"` / `"Official & Institutional Position"` across all 5 records, search engine, public UI, and admin CMS ✅ |
| Public Governance Pages & Footer (`app/{privacy,terms,copyright,accessibility}/page.tsx`, `ArchiveFooter.tsx`) | `LEGAL_SUBNAV`, `"Legal & Institutional Governance"`, `"Legal & Data Protection"`, `"Bottom Legal & Edition Bar"`, `"legislation"` footer copy | Renamed to `GOVERNANCE_SUBNAV`, `"Institutional Governance & Terms"`, `"Data Protection & Privacy"`, and `"Bottom Governance & Edition Bar"` ✅ |
| SQL Schema Migration (`supabase/migrations/0002_*.sql`) | `contested_records.official_or_legal_record`, `Legislation`, `Court / legal record`, `Legislative bill / law` | Renamed column to `official_record` and migrated rows cleanly ✅ |

---

## 3. Post-Cleanup Automated Re-Scan Results

- **Dataset & Search Re-Scan (`tests/mp06-audit-reconciliation-and-cleanup.test.ts`):**
  - `0` English `\bsharia\b` or `\bhisbah\b` matches across all 11 serialized public datasets (`ARCHIVE_ERAS`, `TIMELINE_EVENTS`, `ARCHIVE_DOCUMENTS`, `ARCHIVE_SOURCES`, `CONTESTED_RECORDS`, `RESEARCH_BACKLOG`, `ARCHIVE_CORRECTIONS`, `CANONICAL_PROJECTS`, `THEMATIC_DOSSIER_OVERVIEWS`, `MASTER_PROJECT_REGISTER`, `SEARCH_SUGGESTIONS`).
  - `searchArchive({ q: "sharia" }).total === 0` and `searchArchive({ q: "hisbah" }).total === 0`.
- **Live Rendered HTML Re-Scan (81 Live HTTP 200 Public Routes + 6 Retired HTTP 404 Routes):**
  - `0` residual matches for Sharia, Hisbah, `"Official or Legal Record"`, `"Legislation and Governance"`, `"Court / legal record"`, draft `"(Page XX)"` labels, or stale `"247 Master Register"` counts.
- **Note on Historical Files:** The immutable pre-cleanup snapshot (`/home/user/docs/audit/baseline-snapshot-pre-mp06.json.gz`), git tag `mp06-pre-audit-baseline`, audit reports (`/home/user/docs/audit/*.md`), and exclusion log table (`0002_*.sql`) intentionally retain non-public archival audit provenance per Workstreams D & F.
