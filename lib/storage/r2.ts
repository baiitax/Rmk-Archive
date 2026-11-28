/**
 * Cloudflare R2 Archival Media Storage Contract (Section 12 & Phase 8)
 *
 * Enforces strict upload allowlists, size bounds, and provenance metadata
 * before any scanned document, PDF, or authenticated historical photograph
 * can be stored in Cloudflare R2.
 */

export const ALLOWED_ARCHIVE_MIME_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "audio/mpeg",
  "audio/wav",
] as const;

export const MAX_UPLOAD_BYTES_BY_TYPE: Record<string, number> = {
  "application/pdf": 25 * 1024 * 1024, // 25 MB max per scanned dossier
  "image/jpeg": 10 * 1024 * 1024,
  "image/png": 10 * 1024 * 1024,
  "image/webp": 8 * 1024 * 1024,
  "audio/mpeg": 50 * 1024 * 1024,
  "audio/wav": 50 * 1024 * 1024,
};

export interface MediaUploadValidationResult {
  valid: boolean;
  error?: string;
}

export function validateArchivalMediaUpload(params: {
  mimeType: string;
  sizeBytes: number;
  hasProvenanceMetadata: boolean;
  hasRightsClearance: boolean;
}): MediaUploadValidationResult {
  const { mimeType, sizeBytes, hasProvenanceMetadata, hasRightsClearance } = params;

  if (!ALLOWED_ARCHIVE_MIME_TYPES.includes(mimeType as (typeof ALLOWED_ARCHIVE_MIME_TYPES)[number])) {
    return {
      valid: false,
      error: `Unsupported file type '${mimeType}'. Allowed archival formats: PDF, JPEG, PNG, WebP, MP3, WAV.`,
    };
  }

  const maxBytes = MAX_UPLOAD_BYTES_BY_TYPE[mimeType] ?? 10 * 1024 * 1024;
  if (sizeBytes <= 0 || sizeBytes > maxBytes) {
    return {
      valid: false,
      error: `File size exceeds archival limit (${Math.round(maxBytes / (1024 * 1024))} MB max for ${mimeType}).`,
    };
  }

  if (!hasProvenanceMetadata) {
    return {
      valid: false,
      error: "Provenance metadata (creator/source and attribution requirement) is mandatory before archival upload.",
    };
  }

  if (!hasRightsClearance) {
    return {
      valid: false,
      error: "Copyright/permission basis must be recorded before hosting media in Cloudflare R2.",
    };
  }

  return { valid: true };
}

export function buildR2ObjectKey(catalogId: string, extension: string): string {
  const safeId = catalogId.replace(/[^A-Za-z0-9-]/g, "");
  const safeExt = extension.replace(/[^A-Za-z0-9]/g, "").toLowerCase();
  return `archive/records/${safeId}/${safeId}.${safeExt}`;
}
