import { ALL_PROJECT_LOCATIONS, KANO_44_LGAS, NON_LGA_LOCATION_SCOPES } from "@/data/kano-lgas";
import { PROJECT_SECTORS } from "@/lib/archive/constants";
import type { ProjectSector } from "@/types/archive";

/**
 * Deterministic slug generator for controlled archival taxonomies
 * (Sectors, Kano State's 44 LGAs, Federal/International scopes).
 */
export function slugifyTaxonomy(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Canonical mapping from proposed Master Prompt 03 era slugs to the
 * stable archival era slugs already published in data/eras/index.ts.
 */
export const ERA_SLUG_ALIASES: Record<string, string> = {
  "engineering-civil-service": "wreca-civil-service",
  "house-of-representatives": "deputy-speaker-house-of-representatives",
  "constitutional-conference": "national-constitutional-conference",
  "first-governorship": "first-tenure-governor-of-kano-state",
  "special-adviser-nddc-board": "special-envoy-and-nddc-board",
  "second-governorship": "second-tenure-governor-of-kano-state",
  senate: "senator-kano-central-8th-assembly",
  "post-office": "post-office-public-activities",
};

export interface SectorTaxonomyMeta {
  slug: string;
  name: ProjectSector;
  description: string;
}

const SECTOR_DESCRIPTIONS: Record<ProjectSector, string> = {
  Infrastructure:
    "Major civil works, public buildings, interchanges, and metropolitan structural assets documented across state and federal portfolios.",
  "Roads and Transportation":
    "Urban flyovers, arterial highways, metropolitan corridors, and rural trunk roads evaluated across planning, construction, and operational phases.",
  "Education and Human Capital":
    "State universities, specialized institutes, overseas and domestic scholarship programmes, and foundational schooling reforms.",
  Healthcare:
    "Hospital facilities, primary healthcare initiatives, maternal-child interventions, and medical workforce training records.",
  Agriculture:
    "Irrigation schemes, agricultural training institutes, farm inputs, and agro-economic initiatives across Kano's rural LGAs.",
  "Water and Drainage":
    "Municipal water supply systems, WRECA engineering works, dam maintenance, and urban flood drainage programmes.",
  "Urban Development":
    "Metropolitan planning, new town layouts, urban renewal projects, and civic beautification works.",
  Housing:
    "Public estate developments, satellite city schemes, and housing finance records, including transparently documented contested liabilities.",
  "Markets and Commerce":
    "Commercial hubs, market modernization works, and enterprise support programmes.",
  "Defence and Security":
    "Federal Ministry of Defence institutional portfolio, peacekeeping diplomacy, and security coordination records.",
  "Legislation and Governance":
    "Parliamentary leadership, constitutional conference proceedings, statutory enactments, fiscal governance, and administrative reforms.",
  "Youth Development":
    "Vocational craft institutes, technical skill acquisition centres, and youth employment programmes.",
  "Women and Social Development":
    "Women's empowerment centres, social inclusion initiatives, and family support interventions.",
  Sports:
    "Sporting institutes, stadium works, and athletics development programmes.",
  "Social Welfare":
    "Public social assistance, school feeding initiatives, and poverty alleviation schemes.",
  "Institutional Development":
    "Creation and restructuring of statutory agencies, academic bodies, and public-sector training institutions.",
  "Other documented sectors":
    "Cross-cutting or multi-sector historical records that do not fall strictly within a single primary sector classification.",
};

export const SECTOR_TAXONOMY: SectorTaxonomyMeta[] = PROJECT_SECTORS.map(
  (sector) => ({
    slug: slugifyTaxonomy(sector),
    name: sector,
    description: SECTOR_DESCRIPTIONS[sector],
  })
);

export function toSectorSlug(sector: ProjectSector): string {
  return slugifyTaxonomy(sector);
}

export function getSectorBySlug(slug: string): SectorTaxonomyMeta | undefined {
  return SECTOR_TAXONOMY.find((s) => s.slug === slug);
}

export type LocationCategory =
  | "Kano State LGA"
  | "Statewide / Multi-LGA"
  | "Federal / National"
  | "International"
  | "Unspecified";

export interface LocationTaxonomyMeta {
  slug: string;
  name: string;
  category: LocationCategory;
  parentJurisdiction: string;
  description: string;
}

const KANO_LGA_SET = new Set<string>(KANO_44_LGAS);

export const LOCATION_TAXONOMY: LocationTaxonomyMeta[] = [
  {
    slug: "kano-state",
    name: "Kano State",
    category: "Statewide / Multi-LGA",
    parentJurisdiction: "Federal Republic of Nigeria",
    description:
      "State-level historical events, legislation, and statewide institutions spanning Kano State as an administrative polity.",
  },
  ...ALL_PROJECT_LOCATIONS.map((loc): LocationTaxonomyMeta => {
    if (KANO_LGA_SET.has(loc)) {
      return {
        slug: slugifyTaxonomy(loc),
        name: loc,
        category: "Kano State LGA",
        parentJurisdiction: "Kano State (Official 44 LGAs)",
        description: `Documented archive records explicitly linked to ${loc} Local Government Area, Kano State. Geographic links are never inferred without explicit source attribution.`,
      };
    }
    if (loc === "Federal / National") {
      return {
        slug: "federal-national",
        name: loc,
        category: "Federal / National",
        parentJurisdiction: "Federal Republic of Nigeria",
        description:
          "Federal executive, ministerial, legislative, and national constitutional records spanning Nigeria.",
      };
    }
    if (loc === "International") {
      return {
        slug: "international",
        name: loc,
        category: "International",
        parentJurisdiction: "International / Diplomatic",
        description:
          "Overseas diplomatic assignments, international policy addresses, and foreign scholarship or institutional engagements.",
      };
    }
    if (loc === "Multiple Locations (Kano State)") {
      return {
        slug: "multiple-locations-kano-state",
        name: loc,
        category: "Statewide / Multi-LGA",
        parentJurisdiction: "Kano State",
        description:
          "Programmes and multi-corridor infrastructure operating across several Kano Local Government Areas where individual LGA breakdowns remain documented collectively.",
      };
    }
    return {
      slug: "location-not-established",
      name: loc,
      category: "Unspecified",
      parentJurisdiction: "Pending Geographic Verification",
      description:
        "Historical records whose exact local government area or physical site has not yet been established from primary documentation.",
    };
  }),
];

export function toLocationSlug(locationName: string): string {
  const exact = LOCATION_TAXONOMY.find((l) => l.name === locationName);
  return exact ? exact.slug : slugifyTaxonomy(locationName);
}

export function getLocationBySlug(slug: string): LocationTaxonomyMeta | undefined {
  return LOCATION_TAXONOMY.find((l) => l.slug === slug);
}

export { NON_LGA_LOCATION_SCOPES };
