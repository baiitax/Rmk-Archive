import type {
  ArchiveRole,
  EditorialReview,
  EditorialWorkflowState,
} from "@/types/archive";

export interface WorkflowTransitionResult {
  allowed: boolean;
  reason: string;
}

/**
 * Editorial Workflow Governance State Machine (Section 4.5 & Module 07)
 *
 * Enforces:
 * Draft -> Research Review -> Citation Review -> Editorial Approval -> Published
 * plus Revision Requested, Rejected, Superseded, Archived.
 *
 * Strictly prevents unauthorized role transitions and blocks publication
 * or 'Verified' promotion when zero traceable citations exist.
 */
export function evaluateWorkflowTransition(params: {
  role: ArchiveRole;
  review: EditorialReview;
  targetState: EditorialWorkflowState;
}): WorkflowTransitionResult {
  const { role, review, targetState } = params;
  const current = review.workflowState;

  if (current === targetState) {
    return { allowed: false, reason: "Record is already in this workflow state." };
  }

  // Mandatory anti-fabrication citation gate (Section 2.4 & 4.5)
  if (targetState === "Published" && review.citationCount < 1) {
    return {
      allowed: false,
      reason:
        "Publication blocked: Editorial policy prohibits publishing any record with zero traceable source citations.",
    };
  }

  if (targetState === "Editorial Approval" && review.citationCount < 1) {
    return {
      allowed: false,
      reason:
        "Citation Review gate failed: Attach at least one verified source citation before advancing to Editorial Approval.",
    };
  }

  if (role === "Researcher") {
    if (
      (current === "Draft" || current === "Revision Requested") &&
      targetState === "Research Review"
    ) {
      return {
        allowed: true,
        reason: "Researcher submitted draft into Research Review.",
      };
    }
    return {
      allowed: false,
      reason:
        "Role restriction: Researchers may only submit Draft or Revision Requested records to Research Review.",
    };
  }

  if (role === "Editor") {
    if (current === "Research Review" && targetState === "Citation Review") {
      return {
        allowed: true,
        reason: "Editor advanced record to Citation Review.",
      };
    }
    if (current === "Citation Review" && targetState === "Editorial Approval") {
      return {
        allowed: true,
        reason: "Editor verified citations and forwarded record to Chief Archivist.",
      };
    }
    if (
      (current === "Research Review" || current === "Citation Review") &&
      targetState === "Revision Requested"
    ) {
      return {
        allowed: true,
        reason: "Editor returned record to Researcher for additional primary evidence.",
      };
    }
    return {
      allowed: false,
      reason:
        "Role restriction: Editors cannot directly publish, supersede, or archive records without Chief Archivist authorization.",
    };
  }

  // Chief Archivist permissions
  if (role === "Chief Archivist") {
    const archivistTargets: EditorialWorkflowState[] = [
      "Research Review",
      "Citation Review",
      "Editorial Approval",
      "Published",
      "Revision Requested",
      "Rejected",
      "Superseded",
      "Archived",
    ];
    if (archivistTargets.includes(targetState)) {
      if (targetState === "Published" && current !== "Editorial Approval") {
        return {
          allowed: false,
          reason:
            "Workflow gate: Even the Chief Archivist must move records through Editorial Approval before Publication.",
        };
      }
      return {
        allowed: true,
        reason: `Chief Archivist authorized transition from ${current} to ${targetState}.`,
      };
    }
  }

  return { allowed: false, reason: "Transition not permitted under archival governance rules." };
}
