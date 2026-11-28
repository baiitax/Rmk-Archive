import { describe, expect, it } from "vitest";
import { searchArchive } from "@/lib/search/engine";
import { evaluateWorkflowTransition } from "@/lib/permissions/workflow";
import { PublicEvidenceSubmissionSchema } from "@/lib/validation/schemas";
import {
  buildR2ObjectKey,
  validateArchivalMediaUpload,
} from "@/lib/storage/r2";
import { INITIAL_EDITORIAL_QUEUE } from "@/data/admin";

describe("Unified Archive Search Engine", () => {
  it("finds cross-archive matches by keyword and returns accurate category facets", () => {
    const res = searchArchive({ q: "Wudil" });
    expect(res.total).toBeGreaterThan(0);
    expect(res.items.some((i) => i.catalogId === "RMK-PRJ-2001-001")).toBe(true);
    expect(res.categoryCounts["Legacy Project"]).toBeGreaterThan(0);
  });

  it("filters cleanly by exact catalog ID", () => {
    const res = searchArchive({ q: "RMK-DOC-2023-001" });
    expect(res.total).toBe(1);
    expect(res.items[0]?.category).toBe("Document");
  });

  it("handles combined category and verification status filters", () => {
    const res = searchArchive({
      category: "Contested Record",
      verificationStatus: "Contested",
    });
    expect(res.total).toBe(5);
    expect(res.items.every((i) => i.verificationStatus === "Contested")).toBe(
      true
    );
  });
});

describe("Editorial Workflow & Role-Based Governance", () => {
  const citedReview = INITIAL_EDITORIAL_QUEUE.find(
    (r) => r.recordCatalogId === "RMK-PRJ-2012-002"
  )!;
  const uncitedReview = INITIAL_EDITORIAL_QUEUE.find(
    (r) => r.recordCatalogId === "RMK-BKL-006"
  )!;

  it("blocks Researchers from publishing records", () => {
    const res = evaluateWorkflowTransition({
      role: "Researcher",
      review: citedReview,
      targetState: "Published",
    });
    expect(res.allowed).toBe(false);
  });

  it("blocks Chief Archivist from publishing a record with zero citations", () => {
    const res = evaluateWorkflowTransition({
      role: "Chief Archivist",
      review: uncitedReview,
      targetState: "Published",
    });
    expect(res.allowed).toBe(false);
    expect(res.reason).toMatch(/zero traceable source citations/i);
  });

  it("allows Chief Archivist to publish a properly cited record", () => {
    const res = evaluateWorkflowTransition({
      role: "Chief Archivist",
      review: citedReview,
      targetState: "Published",
    });
    expect(res.allowed).toBe(true);
  });
});

describe("Public Evidence Submission Validation & R2 Media Guards", () => {
  it("validates structured evidence submission payloads and rejects invalid ones", () => {
    const valid = PublicEvidenceSubmissionSchema.safeParse({
      submissionType: "New Historical Evidence",
      targetCatalogId: "RMK-ERA-005",
      submitterName: "Dr. Amina Bello",
      submitterEmail: "amina@example.edu.ng",
      sourceTitle: "Federal Ministry of Defence Annual Report 2005",
      sourceTier: 1,
      sourceUrlOrRepository: "National Archives Kaduna, Box FMD-2005-04",
      summary:
        "Documents exact cabinet dates and Defence Headquarters briefing minutes from 2005.",
    });
    expect(valid.success).toBe(true);

    const invalid = PublicEvidenceSubmissionSchema.safeParse({
      submissionType: "Factual Correction",
      submitterName: "A",
      submitterEmail: "not-an-email",
      sourceTitle: "x",
      sourceTier: 9,
      sourceUrlOrRepository: "",
      summary: "too short",
    });
    expect(invalid.success).toBe(false);
  });

  it("enforces Cloudflare R2 MIME allowlist, size limits, and rights metadata", () => {
    const ok = validateArchivalMediaUpload({
      mimeType: "application/pdf",
      sizeBytes: 2 * 1024 * 1024,
      hasProvenanceMetadata: true,
      hasRightsClearance: true,
    });
    expect(ok.valid).toBe(true);

    const badMime = validateArchivalMediaUpload({
      mimeType: "application/x-msdownload",
      sizeBytes: 1024,
      hasProvenanceMetadata: true,
      hasRightsClearance: true,
    });
    expect(badMime.valid).toBe(false);

    const missingRights = validateArchivalMediaUpload({
      mimeType: "image/jpeg",
      sizeBytes: 2048,
      hasProvenanceMetadata: true,
      hasRightsClearance: false,
    });
    expect(missingRights.valid).toBe(false);

    expect(buildR2ObjectKey("RMK-DOC-2001-001", ".pdf")).toBe(
      "archive/records/RMK-DOC-2001-001/RMK-DOC-2001-001.pdf"
    );
  });
});
