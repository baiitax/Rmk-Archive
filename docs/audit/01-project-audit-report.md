# 01 — Project Audit Report (Master Prompt 06 — Workstream A)

**Archive:** The Kwankwaso Historical Digital Archive  
**Audit Date:** 28 November 2026  
**Pre-Audit Immutable Backups:**
- Git tag: `mp06-pre-audit-baseline` (commit `3482ed997a`, `main`)
- Compressed JSON data snapshot: `/home/user/docs/audit/baseline-snapshot-pre-mp06.json.gz` (98 KB)

---

## 1. Pre-Cleanup Baseline Inventory

Prior to any destructive edit, a full read-only audit established the exact pre-cleanup baseline across all repository collections:

| Collection | Pre-Cleanup Count | Notes |
| --- | ---: | --- |
| `LEGACY_PROJECTS` (Curated Deep-Dive Dossiers) | 12 | 10 Kano State (8 one-to-one with register + 2 multi-project thematic overviews) + 1 Admin A non-register (`prj-law-school-bagauda`) + 1 Federal MoD (`prj-mod-oversight`) |
| `MASTER_PROJECT_REGISTER` (Kano State Register Rows) | 247 | 107 Administration A (1999–2003) + 140 Administration B (2011–2015); includes 12 explicit Admin B cross-category references (`235` unique Kano rows) |
| `ARCHIVE_ERAS` | 9 | 8 formal public offices + 1 post-office era |
| `TIMELINE_EVENTS` | 18 | Included `tml-2000-sharia-enactment` & 1 `"Legislation"` record type |
| `ARCHIVE_DOCUMENTS` | 14 | Included `doc-sharia-2000-bib` (`Legislative bill / law`) |
| `ARCHIVE_SOURCES` | 24 | Included `src-gamji-sharia-kano` |
| `CONTESTED_RECORDS` | 6 | Included `cnt-sharia-2000`; used `officialOrLegalRecord` field |
| `MEDIA_ASSETS_REGISTRY` | 18 | 6 verified Wikimedia + 12 contributor photos (`Pending Primary Source Verification`) |
| `RESEARCH_BACKLOG` | 7 | Included Sharia reference in `bkl-004` |
| `ARCHIVE_CORRECTIONS` | 4 | Included 1 broken route (`/legacy/prj-specialized-institutes`) |
| Controlled Policy Sectors | 17 | Included deprecated `"Legislation and Governance"` and 8 empty sectors |
| Routable `/legacy/[id]` Detail Pages | 12 | 223 unique Master Register entries lacked standalone `/legacy/[id]` detail pages |

---

## 2. Canonical Project Register Architecture & Post-Cleanup Totals

To satisfy Workstream A2 ("every individual project must be independently searchable and accessible on its own detail page") without inflating unique totals or breaking existing `/legacy/prj-*` URLs, the archive was unified onto a single canonical project registry (`data/legacy/canonical-projects.ts`):

| Canonical Metric | Post-Cleanup Count | Exact Reconciliation Formula |
| --- | ---: | --- |
| **Total Unique Canonical Published Records** | **234** | `105` Admin A + `128` Admin B + `1` Federal MoD (`234`) |
| — Administration A (First Governorship, 1999–2003) | **105** | `104` Kano Master Register unique rows (`107 − 3` removed Sharia rows) + `1` non-register dossier (`prj-law-school-bagauda`) |
| — Administration B (Second Governorship, 2011–2015) | **128** | `140` Kano Master Register rows − `12` explicit cross-category references (`128` unique) |
| — Federal Ministry of Defence (2003–2007) | **1** | `prj-mod-oversight` |
| **Breakdown by Record Type** | **234** | `100` Individual Projects + `98` Programmes + `36` Policy / Institutional Activities (`234`) |
| **Thematic Multi-Project Overview Dossiers** | **2** | `prj-metropolitan-flyovers` & `prj-satellite-cities` — routable at `/legacy/[id]`, explicitly **excluded from unique counts** to prevent double-counting their 9 constituent projects |
| **Total Routable `/legacy/[id]` Detail Pages** | **236** | `234` unique canonical records + `2` thematic overview dossiers (`100%` statically generated via `generateStaticParams`) |
| **Kano Master Register Table Rows (incl. cross-refs)** | **244** | `104` Admin A + `140` Admin B (`12` cross-references cleanly resolve to their primary `/legacy/[id]` route and are preserved as `secondarySectors`) |

---

## 3. Duplicate, Cross-Reference, Phase & Overlap Resolution Audit (Workstream A3)

All pairwise title/location overlaps across the 247 baseline register rows and 12 dossiers were inspected programmatically and individually reviewed:

1. **8 One-to-One Dossier ↔ Register Matches (Unified Without Duplication):**
   - `RMK-A-CAT-05-01` ↔ `prj-kust-wudil`
   - `RMK-B-CAT-05-01` ↔ `prj-northwest-university`
   - `RMK-B-CAT-08-01` ↔ `prj-silver-jubilee-flyover` (Kofar Nassarawa Multi-Level Flyover)
   - `RMK-B-CAT-02-01` ↔ `prj-foreign-scholarships`
   - `RMK-B-CAT-04-01` ↔ `prj-26-institutes`
   - `RMK-B-CAT-04-14` ↔ `prj-kiru-reformatory`
   - `RMK-B-CAT-03-03` ↔ `prj-free-education`
   - `RMK-B-CAT-15-01` ↔ `prj-37-microfinance-banks`
   - *Resolution:* Preserved the existing `/legacy/prj-*` canonical slug, linked `registerCatalogId`, and counted each record **exactly once**.
2. **2 Thematic Multi-Project Overview Dossiers (Separated to Prevent Double-Counting):**
   - `prj-metropolitan-flyovers` (links constituent projects `prj-silver-jubilee-flyover`, `rmk-b-cat-08-02`, `rmk-b-cat-08-03`, `rmk-b-cat-08-04`, `rmk-b-cat-08-05`)
   - `prj-satellite-cities` (links constituent projects `rmk-b-cat-14-01` Kwankwasiyya City, `rmk-b-cat-14-02` Amana City, `rmk-b-cat-14-03` Bandirawo City, `rmk-b-cat-14-04` External Utilities)
   - *Resolution:* Flagged `isThematicDossierOverview: true`, excluded from unique counts, and rendered with a prominent disclosure banner linking directly to every constituent individual project.
3. **12 Admin B Cross-Category Reference Rows (Folded into `secondarySectors`):**
   - `RMK-B-CAT-07-02` → `rmk-b-cat-06-07` (`Roads and Transportation` secondary)
   - `RMK-B-CAT-11-02` & `RMK-B-CAT-12-03` → `prj-26-institutes` + individual agro/youth institutes
   - `RMK-B-CAT-13-03` → `rmk-b-cat-03-01` (`Women Development and Empowerment` secondary)
   - `RMK-B-CAT-13-04` → `rmk-b-cat-19-01` (`Women Development and Empowerment` secondary)
   - `RMK-B-CAT-16-02` → `rmk-b-cat-04-15` (`Security and Public Safety` primary + `Education` secondary)
   - `RMK-B-CAT-17-01` → `rmk-b-cat-04-16` (`Sports and Recreation` primary + `Education` secondary)
   - `RMK-B-CAT-17-04` → `rmk-b-cat-04-05` (`Sports and Recreation` secondary)
   - `RMK-B-CAT-18-02` → `rmk-b-cat-08-06` (`Public Administration and Government Institutions` secondary)
   - `RMK-B-CAT-18-03` → `rmk-b-cat-07-07` (`Public Administration and Government Institutions` secondary)
   - `RMK-B-CAT-20-01` → `rmk-b-cat-07-01` (`Community Development` secondary)
   - `RMK-B-CAT-20-02` → `prj-37-microfinance-banks` (`Community Development` secondary)
4. **Distinct Phases / Rehabilitations Across Administrations (Correctly Preserved Separately):**
   - KUT Wudil Founding (1999–2003, `prj-kust-wudil`) vs. Second-Tenure Expansion (2011–2015, `rmk-b-cat-05-04`)
   - Watari Water Maintenance (1999–2003, `rmk-a-cat-06-03`) vs. 50 MLD Expansion (2011–2015, `rmk-b-cat-06-01`)
   - Challawa Water Rehab (1999–2003, `rmk-a-cat-06-01`) vs. 2014 Routine Rehab (`rmk-b-cat-06-02`) & Backup Generators (`rmk-b-cat-06-03`)
   - Madobi–Kiru Rehab (1999–2003, `rmk-a-cat-07-02`) vs. Madobi–Panshekara–Kwankwaso Dualisation (2012–2015, `rmk-b-cat-07-05`)
   - Sani Abacha Stadium Maintenance (`rmk-a-cat-17-01`) vs. Stadium Rehab & Mahaha Sports Complex (`rmk-b-cat-17-03`)
   - Jakara Channel Desilting (`rmk-a-cat-06-07`) vs. Jakara Covered Box-Culvert Contract (`rmk-b-cat-06-07`)
5. **Manual-Review Overlap Flag (`DUP-FLAG-01`) — Retained Without Silent Deletion:**
   - `RMK-B-CAT-05-05` (*Establishment of Kano State School of Nursing, Madobi*) and `RMK-B-CAT-09-05` (*Construction & Upgrading of School of Nursing, Madobi and Kano Metropolis Health Training Facilities*).
   - *Resolution:* Both retained as separate records, cross-linked in `relatedProjectIds`, and explicitly flagged with `classificationReviewFlag: true` and a visible `Editorial Review Flag` notice pending primary contract-schedule inspection.

---

## 4. Data Integrity Bugs Discovered & Fixed During Audit

1. **244 Broken `eraSlug` Links Fixed:** All rows in `part1-meta-categories-admin-a.ts` and `part2-admin-b.ts` previously referenced `"first-tenure-governor-kano"` and `"second-tenure-governor-kano"`, which mismatched canonical `ARCHIVE_ERAS` slugs (`first-tenure-governor-of-kano-state` and `second-tenure-governor-of-kano-state`) and broke the "Era Chapter" button in `RegisterMasterTab.tsx`. All 244 rows + 46 category metadata records are now aligned and verified by Vitest.
2. **5 False `"Tofa"` LGA Substring Collisions Fixed:** Prior extraction matched `"Tofa"` inside `"Dawakin Tofa"` on `RMK-A-CAT-01-05`, `RMK-A-CAT-06-03`, `RMK-A-CAT-15-02`, `RMK-B-CAT-04-17`, and `RMK-B-CAT-06-01`, falsely inflating Tofa LGA's project count by 5 records. Removed `"Tofa"` from all 5 rows while retaining `"Dawakin Tofa"`.
3. **11 Missing Explicit Hospital LGAs Populated on `RMK-A-CAT-09-05`:** Populated `lgas: ["Bichi", "Dambatta", "Dawakin Kudu", "Dawakin Tofa", "Gaya", "Gwarzo", "Kura", "Rano", "Sumaila", "Tudun Wada", "Wudil"]` directly from the record's explicit title/location list.
4. **Broken Correction Cross-Link Fixed:** `data/corrections/index.ts` (`cor-2026-004`) pointed to non-existent `/legacy/prj-specialized-institutes` (`RMK-PRJ-2012-004`); fixed to `/legacy/prj-26-institutes` (`RMK-PRJ-2012-003`).
