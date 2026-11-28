/**
 * Complete Official List of the 44 Local Government Areas of Kano State
 * plus non-LGA and indeterminate scope classifications required by Module 04.
 */

export const KANO_44_LGAS = [
  "Ajingi",
  "Albasu",
  "Bagwai",
  "Bebeji",
  "Bichi",
  "Bunkure",
  "Dala",
  "Dambatta",
  "Dawakin Kudu",
  "Dawakin Tofa",
  "Doguwa",
  "Fagge",
  "Gabasawa",
  "Garko",
  "Garun Mallam",
  "Gaya",
  "Gezawa",
  "Gwale",
  "Gwarzo",
  "Kabo",
  "Kano Municipal",
  "Karaye",
  "Kibiya",
  "Kiru",
  "Kumbotso",
  "Kunchi",
  "Kura",
  "Madobi",
  "Makoda",
  "Minjibir",
  "Nassarawa",
  "Rano",
  "Rimin Gado",
  "Rogo",
  "Shanono",
  "Sumaila",
  "Takai",
  "Tarauni",
  "Tofa",
  "Tsanyawa",
  "Tudun Wada",
  "Ungogo",
  "Warawa",
  "Wudil",
] as const;

export const NON_LGA_LOCATION_SCOPES = [
  "Federal / National",
  "International",
  "Multiple Locations (Kano State)",
  "Location Not Established",
] as const;

export const ALL_PROJECT_LOCATIONS = [
  ...NON_LGA_LOCATION_SCOPES,
  ...KANO_44_LGAS,
] as const;

export type KanoLgaName = (typeof KANO_44_LGAS)[number];
export type NonLgaScope = (typeof NON_LGA_LOCATION_SCOPES)[number];
export type ProjectLocationFilterValue = (typeof ALL_PROJECT_LOCATIONS)[number];
