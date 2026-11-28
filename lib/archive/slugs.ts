import { ALL_PROJECT_LOCATIONS, KANO_44_LGAS, NON_LGA_LOCATION_SCOPES } from "@/data/kano-lgas";
import { PROJECT_SECTORS } from "@/lib/archive/constants";
import type { ProjectSector } from "@/types/archive";

/**
 * Deterministic slug generator for controlled archival taxonomies
 * (19 Active Policy Sectors, Kano State's 44 LGAs, Federal/International scopes).
 */
export function slugifyTaxonomy(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Canonical mapping from era alias slugs to the stable archival era slugs
 * published in data/eras/index.ts.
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
  Education:
    "Primary and secondary schools, state universities, technical colleges, specialised post-secondary institutes, domestic and foreign scholarship programmes, examination sponsorship, and student welfare policies.",
  "Healthcare and Public Health":
    "Specialist and general hospitals, primary healthcare centres, medical and nursing training schools, routine immunisation and malaria partnerships, maternal-child health, and drug-quality enforcement.",
  "Roads and Transportation":
    "Urban flyovers and underpasses, metropolitan arterial and gateway roads, 5-km LGA township corridors, rural feeder roads, road maintenance agencies, traffic management, and public transport infrastructure.",
  "Water Supply and Sanitation":
    "Regional water supply schemes, Challawa and Watari waterworks rehabilitation, urban water storage and trunk reticulation, rural boreholes, treatment chemicals, and WRECA water-engineering operations.",
  "Drainage and Flood Control":
    "Urban stormwater drainage networks, Jakara River channelisation and covered box-culvert works, and roadside flood-mitigation drainage across metropolitan and LGA corridors.",
  "Agriculture and Rural Development":
    "Fertiliser blending and distribution, extension services, irrigation schemes, tractor mechanisation, livestock vaccination, dry-season input programmes, and specialised agricultural training institutes.",
  "Housing and Urban Development":
    "Greenfield satellite housing cities, public estate rehabilitation, government quarters, civil servant housing finance schemes, external estate infrastructure, and urban land-use planning.",
  "Markets and Commerce":
    "Major urban market rehabilitation and remodelling, modern commercial hub planning, public abattoir operations, and community/LGA microfinance banks.",
  "Youth Development and Empowerment":
    "Youth entrepreneurship development programmes, multi-trade vocational empowerment, direct starter kits and artisan grants, and public-sector graduate employment initiatives.",
  "Women Development and Empowerment":
    "Women's micro-enterprise cash grants, vocational skills training centres, cooperative enterprise support, catering and artisan equipment, and adult women's literacy programmes.",
  "Sports and Recreation":
    "Public stadium rehabilitation, indoor sports halls, sports complexes, specialised sports academy development, and state support for professional athletics.",
  "Security and Public Safety":
    "Multi-agency security logistics support, fire service trucks and station rehabilitation, corporate security personnel training, emergency disaster relief, urban traffic safety policy, and federal defence administration.",
  "Public Administration and Government Institutions":
    "Statutory public institutions, ministries, electoral administration, public broadcasting and publishing agencies, secretariat facilities, civil service payroll reforms, public finance, and annual state budgets.",
  "Community Development":
    "Ward-level Community Re-orientation Committees, grassroots rural micro-projects across all 44 LGAs, and public cultural heritage preservation institutions.",
  "Environment and Sanitation":
    "Metropolitan waste evacuation, street sweeping and public sanitation agencies, and northern Kano afforestation and shelterbelt tree-planting programmes.",
  "Energy and Electricity":
    "State hydroelectric independent power projects at Tiga and Challawa Gorge dams, rural electrification grid extension and transformers, and solar/generator metropolitan streetlighting.",
  "Industrial and Economic Development":
    "Industrial estate utility and access support across Sharada, Bompai, and Challawa, alongside state investment promotion and equity management agencies.",
  "Social Welfare and Poverty Reduction":
    "Rehabilitation centres for destitutes and persons with disabilities, youth reformatory facilities, welfare stipends, anti-street-begging rehabilitation, social marriage support, and custodial fine-settlement relief.",
  "Religious and Community Institutions":
    "State Pilgrims Welfare Board Hajj logistics and camp upgrades, statutory support to the Kano Emirate Council, community mosque and cemetery fencing works, and Islamiyya teacher support.",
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
      "State-level historical events, public programmes, and statewide institutions spanning Kano State as an administrative polity.",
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
          "Federal executive, ministerial, parliamentary, and national constitutional records spanning Nigeria.",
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
