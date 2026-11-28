import type { ArchiveDocument, SourceRecord } from "@/types/archive";

export type CitationFormat = "APA" | "Chicago" | "MLA";

const ARCHIVE_PUBLISHER = "The Rabiu Musa Kwankwaso Digital Archive";

function extractYear(dateDisplay?: string | null, iso?: string | null): string | null {
  if (iso && /^\d{4}/.test(iso)) {
    return iso.slice(0, 4);
  }
  if (dateDisplay) {
    const match = dateDisplay.match(/\b(19|20)\d{2}\b/);
    if (match) return match[0];
  }
  return null;
}

/**
 * Formats an APA 7th, Chicago 17th, or MLA 9th citation strictly from
 * verified metadata. Unavailable fields are omitted or explicitly noted as
 * undated (n.d.) — publication details are never fabricated.
 */
export function formatDocumentCitation(
  doc: ArchiveDocument,
  format: CitationFormat
): string {
  const authorOrInstitution = doc.author ?? doc.issuingInstitution;
  const year =
    extractYear(doc.publicationDate?.displayEn, doc.publicationDate?.isoStart) ??
    extractYear(doc.eventDate?.displayEn, doc.eventDate?.isoStart);
  const dateDisplay =
    doc.publicationDate?.displayEn ?? doc.eventDate?.displayEn ?? null;
  const urlPart = doc.originalUrl ? ` ${doc.originalUrl}` : "";

  if (format === "APA") {
    const dateSegment = year ? `(${year})` : "(n.d.)";
    const publisherSegment =
      doc.author && doc.author !== doc.issuingInstitution
        ? ` ${doc.issuingInstitution}.`
        : "";
    return `${authorOrInstitution}. ${dateSegment}. ${doc.title} [${doc.documentType}, Catalog ID: ${doc.catalogId}].${publisherSegment} Cataloged in ${ARCHIVE_PUBLISHER}.${urlPart}`.trim();
  }

  if (format === "Chicago") {
    const dateSegment = dateDisplay ?? "n.d.";
    const institutionSegment =
      doc.author && doc.author !== doc.issuingInstitution
        ? `${doc.issuingInstitution}, `
        : "";
    return `${authorOrInstitution}. "${doc.title}." ${institutionSegment}${dateSegment}. Catalog ID ${doc.catalogId}, ${ARCHIVE_PUBLISHER}.${urlPart}`.trim();
  }

  // MLA 9th
  const dateSegment = dateDisplay ?? "Date unknown";
  const container =
    doc.author && doc.author !== doc.issuingInstitution
      ? `${doc.issuingInstitution}, `
      : "";
  return `${authorOrInstitution}. "${doc.title}." ${container}${dateSegment}. ${ARCHIVE_PUBLISHER}, Catalog ID ${doc.catalogId}.${urlPart}`.trim();
}

export function formatSourceCitation(
  source: SourceRecord,
  format: CitationFormat
): string {
  const authorOrInstitution = source.author ?? source.institution;
  const year =
    extractYear(
      source.publicationDate?.displayEn,
      source.publicationDate?.isoStart
    ) ??
    extractYear(source.documentDate?.displayEn, source.documentDate?.isoStart);
  const dateDisplay =
    source.publicationDate?.displayEn ?? source.documentDate?.displayEn ?? null;
  const accessed = source.dateAccessed ? ` Accessed ${source.dateAccessed}.` : "";
  const urlPart = source.originalUrl ? ` ${source.originalUrl}` : "";
  const refPart = source.documentReference ? ` (${source.documentReference})` : "";

  if (format === "APA") {
    const dateSegment = year ? `(${year})` : "(n.d.)";
    const pubSegment =
      source.author && source.author !== source.institution
        ? ` ${source.institution}.`
        : "";
    return `${authorOrInstitution}. ${dateSegment}. ${source.title}${refPart}.${pubSegment} [Archive Ref: ${source.catalogId}, Tier ${source.sourceTier}].${urlPart}`.trim();
  }

  if (format === "Chicago") {
    const dateSegment = dateDisplay ?? "n.d.";
    const instSegment =
      source.author && source.author !== source.institution
        ? `${source.institution}, `
        : "";
    return `${authorOrInstitution}. "${source.title}." ${instSegment}${dateSegment}.${refPart}${accessed}${urlPart} [Archive Ref: ${source.catalogId}].`.trim();
  }

  // MLA 9th
  const dateSegment = dateDisplay ?? "Date unknown";
  const instSegment =
    source.author && source.author !== source.institution
      ? `${source.institution}, `
      : "";
  return `${authorOrInstitution}. "${source.title}." ${instSegment}${dateSegment}.${urlPart}${accessed} [Archive Ref: ${source.catalogId}].`.trim();
}
