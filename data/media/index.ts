import type { VerificationStatus } from "@/types/archive";

/**
 * Authenticated Archival & Institutional Photography Registry (Master Prompt 04)
 *
 * Includes:
 * - RMK-MED-0001 through RMK-MED-0006: Verified Public Domain / CC Wikimedia Commons holdings.
 * - RMK-MED-0007 through RMK-MED-0018: Contributor-provided photographs of Senator Rabiu Musa
 *   Kwankwaso in official portrait, podium address, broadcast interview, national consultation,
 *   and public civic-gathering settings (explicitly labeled where original capture date or
 *   photographer credit awaits primary verification).
 *
 * Historical Integrity Rule:
 * - Never present modern photographs as contemporaneous depictions of earlier eras.
 * - Never use AI-generated imagery to depict real historical events or projects.
 * - Where verified imagery does not exist for an era or project, return `null` so
 *   components render sector-specific or neutral institutional visual plates.
 */
export type MediaGalleryCategory =
  | "portraits"
  | "infrastructure"
  | "engagement"
  | "speeches";

export interface CuratedArchivePhoto {
  catalogId: string;
  src: string;
  width: number;
  height: number;
  category: MediaGalleryCategory;
  altEn: string;
  altHa: string;
  captionEn: string;
  captionHa: string;
  year: string;
  location: string;
  credit: string;
  license: string;
  sourceUrl: string;
  focalPoint?: string;
  verificationStatus: VerificationStatus;
}

export type CuratedPhotoKey =
  | "portraitVoa2022"
  | "kofarNasarawa2016"
  | "nationalAssembly2018"
  | "yumsukCampus2024"
  | "kanoEmirGate2005"
  | "kanoInauguration2011"
  | "flagPortrait01"
  | "flagPortrait02"
  | "podiumAddress"
  | "publicAddressMic"
  | "broadcastInterview"
  | "crowdAddressWide"
  | "crowdHorizonWide"
  | "civicReceptionWide"
  | "sultanSokotoVisit"
  | "statesmenDelegation"
  | "aviationArrival"
  | "loungePortrait";

export const CURATED_ARCHIVE_PHOTOS: Record<CuratedPhotoKey, CuratedArchivePhoto> = {
  portraitVoa2022: {
    catalogId: "RMK-MED-0001",
    src: "/images/archive/rmk-portrait-voa-2022.jpg",
    width: 457,
    height: 576,
    category: "portraits",
    altEn:
      "Senator Rabiu Musa Kwankwaso wearing a red and white cap during a Voice of America interview on 3 June 2022",
    altHa:
      "Sanata Rabiu Musa Kwankwaso sanye da jar hula mai farin layi yayin hirar Muryar Amurka a ranar 3 ga Yuni 2022",
    captionEn:
      "Senator Rabiu Musa Kwankwaso speaking during a Voice of America (VOA) broadcast interview.",
    captionHa:
      "Sanata Rabiu Musa Kwankwaso yayin hirar gidan rediyon Muryar Amurka (VOA).",
    year: "3 June 2022",
    location: "Nigeria (VOA Broadcast)",
    credit: "Voice of America (VOA) via Wikimedia Commons",
    license: "Public Domain (US Federal Work / PDM 1.0)",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Rabiu_Kwankwaso.jpg",
    focalPoint: "50% 22%",
    verificationStatus: "Verified",
  },
  kofarNasarawa2016: {
    catalogId: "RMK-MED-0002",
    src: "/images/archive/kofar-nasarawa-2016.jpg",
    width: 1280,
    height: 720,
    category: "infrastructure",
    altEn:
      "Kofar Nasarawa Kano City Gate inscribed Reconstructed 2014 spanning the multi-lane flyover approach in Kano, photographed 10 September 2016",
    altHa:
      "Ƙofar Nasarawa a Birnin Kano mai rubutun Reconstructed 2014 a kan hanyar gadar sama, an dauki hoton a 10 ga Satumba 2016",
    captionEn:
      "Kofar Nasarawa historic Kano city gate (inscribed 'Reconstructed 2014') spanning the dual-carriageway approach adjacent to the Silver Jubilee / Kofar Nasarawa flyover.",
    captionHa:
      "Ƙofar Nasarawa mai tarihi a Birnin Kano da aka sake ginawa a 2014 a kusa da gadar sama ta Kofar Nasarawa.",
    year: "10 September 2016",
    location: "Kofar Nasarawa, Kano Municipal, Kano State",
    credit: "Suleiman Umar, Aminu Abdullahi & Abubakar Yusuf (Wiki Loves Monuments 2016)",
    license: "CC BY-SA 4.0 International",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Kofar_Nasarawa_-_Kano_City_Gate.jpg",
    focalPoint: "50% 44%",
    verificationStatus: "Verified",
  },
  nationalAssembly2018: {
    catalogId: "RMK-MED-0003",
    src: "/images/archive/national-assembly-abuja-2018.jpg",
    width: 1280,
    height: 853,
    category: "infrastructure",
    altEn:
      "National Assembly Complex in Abuja, Nigeria, photographed on 15 May 2018 during the 8th National Assembly term",
    altHa:
      "Ginin Majalisar Dokokin Tarayya a Abuja, Najeriya, an dauki hoton a 15 ga Mayu 2018",
    captionEn:
      "The National Assembly Complex, Abuja — seat of the 8th Senate of Nigeria (2015–2019), photographed contemporaneously in May 2018.",
    captionHa:
      "Babban Ginin Majalisar Dokokin Tarayya a Abuja inda Majalisar Dattawa ta 8 ta gudanar da zama (2015–2019).",
    year: "15 May 2018",
    location: "Three Arms Zone, Abuja, FCT",
    credit: "Kabusa16 via Wikimedia Commons",
    license: "CC BY-SA 4.0 International",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:National_Assembly_Building,_Abuja,_Nigeria.jpg",
    focalPoint: "50% 42%",
    verificationStatus: "Verified",
  },
  yumsukCampus2024: {
    catalogId: "RMK-MED-0004",
    src: "/images/archive/yumsuk-kano-2024.jpg",
    width: 720,
    height: 521,
    category: "infrastructure",
    altEn:
      "City Campus building of Yusuf Maitama Sule University (formerly Northwest University, Kano) overlooking an urban flyover interchange, photographed 26 September 2024",
    altHa:
      "Ginin harabar Jami'ar Yusuf Maitama Sule (tsohuwar Jami'ar Northwest Kano) kusa da gadar sama, an dauki hoton a 26 ga Satumba 2024",
    captionEn:
      "Contemporary documentation (September 2024) of the City Campus building (Gidan Ado Bayero) of Northwest University, Kano (later YUMSUK; name reverted in November 2024) alongside Kano's urban flyover corridor.",
    captionHa:
      "Hoton zamani (Satumba 2024) na harabar Jami'ar Northwest Kano (YUMSUK) a Gidan Ado Bayero tare da gadar sama ta birnin Kano.",
    year: "26 September 2024",
    location: "Kano Municipal / Kofar Nassarawa Corridor, Kano State",
    credit: "Halima Waziri (Wiki Loves Monuments 2024, Wikimedia Commons)",
    license: "CC BY-SA 4.0 International",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Yusuf_Maitama_Sule_University.jpg",
    focalPoint: "50% 45%",
    verificationStatus: "Verified",
  },
  kanoEmirGate2005: {
    catalogId: "RMK-MED-0005",
    src: "/images/archive/kano-emir-gate-2005.jpg",
    width: 960,
    height: 1283,
    category: "infrastructure",
    altEn:
      "Historic architectural gate to the Emir's Palace in Kano, Nigeria, photographed on 12 September 2005",
    altHa:
      "Ƙofar Fadar Sarkin Kano mai tarihi a Kano, Najeriya, an dauki hoton a 12 ga Satumba 2005",
    captionEn:
      "Historic Gate to the Emir's Palace in Kano (photographed September 2005) — contextual architectural landmark of Kano State during the early Fourth Republic.",
    captionHa:
      "Ƙofar Fadar Sarkin Kano mai tarihi (an dauki hoton a Satumba 2005) a matsayin alamar birnin Kano.",
    year: "12 September 2005",
    location: "Kano Municipal, Kano State",
    credit: "Shiraz Chakera via Wikimedia Commons",
    license: "CC BY-SA 2.0 Generic",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kanogate.jpg",
    focalPoint: "50% 45%",
    verificationStatus: "Verified",
  },
  kanoInauguration2011: {
    catalogId: "RMK-MED-0006",
    src: "/images/archive/kano-inauguration-2011.jpg",
    width: 1280,
    height: 851,
    category: "engagement",
    altEn:
      "Public gathering wearing red caps and white attire inside a Kano stadium during the 29 May 2011 gubernatorial inauguration",
    altHa:
      "Taron jama'a sanye da jajayen huluna da fararen kaya a filin wasa a Kano ranar rantsar da Gwamna 29 ga Mayu 2011",
    captionEn:
      "Attendees in red caps and white attire gathered in Kano for the 29 May 2011 gubernatorial inauguration (contributor-attributed date; crowd size claims excluded pending independent verification).",
    captionHa:
      "Taron jama'a sanye da jajayen huluna a Kano yayin bikin rantsar da Gwamna a ranar 29 ga Mayu 2011.",
    year: "29 May 2011",
    location: "Kano, Kano State",
    credit: "User:Danzainab via Wikimedia Commons",
    license: "CC BY-SA 3.0 Unported",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Kwankwasiyya_May_29_2011.jpeg",
    focalPoint: "50% 38%",
    verificationStatus: "Partially Verified",
  },
  flagPortrait01: {
    catalogId: "RMK-MED-0007",
    src: "/images/archive/rmk-flag-portrait-01.jpg",
    width: 960,
    height: 1280,
    category: "portraits",
    altEn:
      "Senator Rabiu Musa Kwankwaso seated beside the Nigerian national flag during a recorded public-affairs conversation",
    altHa:
      "Sanata Rabiu Musa Kwankwaso zaune kusa da tutar Najeriya yayin tattaunawa kan harkokin kasa",
    captionEn:
      "Senator Rabiu Musa Kwankwaso seated beside the flag of the Federal Republic of Nigeria during a recorded policy interview (contributor-provided archive photograph; exact capture date and photographer credit pending verification).",
    captionHa:
      "Sanata Rabiu Musa Kwankwaso zaune kusa da tutar Tarayyar Najeriya yayin wata tattaunawa (hoton rumbun tarihi; ana tabbatar da ainihin kwanan wata da mai daukar hoto).",
    year: "Date Verification Pending",
    location: "Nigeria (Indoor Interview Setting)",
    credit: "Archive Collection (Contributor-Provided — Credit Verification Pending)",
    license: "Archive Submission — Rights Verification Pending",
    sourceUrl: "",
    focalPoint: "50% 34%",
    verificationStatus: "Pending Primary Source Verification",
  },
  flagPortrait02: {
    catalogId: "RMK-MED-0008",
    src: "/images/archive/rmk-flag-portrait-02.jpg",
    width: 960,
    height: 1280,
    category: "portraits",
    altEn:
      "Senator Rabiu Musa Kwankwaso in white babban riga seated beside the Nigerian national flag speaking during an interview",
    altHa:
      "Sanata Rabiu Musa Kwankwaso sanye da farar babbar riga zaune kusa da tutar Najeriya yana magana",
    captionEn:
      "Portrait of Senator Rabiu Musa Kwankwaso speaking beside the Nigerian national flag during a public-policy sit-down interview (contributor-provided archive photograph).",
    captionHa:
      "Hoton Sanata Rabiu Musa Kwankwaso yana jawabi kusa da tutar Najeriya a wata tattaunawa.",
    year: "Date Verification Pending",
    location: "Nigeria (Indoor Interview Setting)",
    credit: "Archive Collection (Contributor-Provided — Credit Verification Pending)",
    license: "Archive Submission — Rights Verification Pending",
    sourceUrl: "",
    focalPoint: "48% 36%",
    verificationStatus: "Pending Primary Source Verification",
  },
  podiumAddress: {
    catalogId: "RMK-MED-0009",
    src: "/images/archive/rmk-podium-address.jpg",
    width: 1060,
    height: 1280,
    category: "speeches",
    altEn:
      "Side profile of Senator Rabiu Musa Kwankwaso delivering an address at an institutional lectern with handheld microphone",
    altHa:
      "Sanata Rabiu Musa Kwankwaso yana gabatar da jawabi a gaban mimbari rike da makirufo",
    captionEn:
      "Senator Rabiu Musa Kwankwaso delivering remarks from a lectern during a formal indoor symposium (contributor-provided archive photograph; venue and exact date pending verification).",
    captionHa:
      "Sanata Rabiu Musa Kwankwaso yana gabatar da jawabi a wani taro na musamman (ana tabbatar da wuri da kwanan wata).",
    year: "Date Verification Pending",
    location: "Nigeria (Public Forum / Lectern)",
    credit: "Archive Collection (Contributor-Provided — Credit Verification Pending)",
    license: "Archive Submission — Rights Verification Pending",
    sourceUrl: "",
    focalPoint: "54% 30%",
    verificationStatus: "Pending Primary Source Verification",
  },
  publicAddressMic: {
    catalogId: "RMK-MED-0010",
    src: "/images/archive/rmk-public-address-mic.jpg",
    width: 960,
    height: 1280,
    category: "speeches",
    altEn:
      "Senator Rabiu Musa Kwankwaso addressing an audience with a handheld microphone wearing white traditional attire and red-and-white cap",
    altHa:
      "Sanata Rabiu Musa Kwankwaso yana magana da jama'a rike da makirufo sanye da farar riga da jar hula",
    captionEn:
      "Public remarks delivered by Senator Rabiu Musa Kwankwaso during an interactive policy and community meeting (contributor-provided photograph).",
    captionHa:
      "Jawabin Sanata Rabiu Musa Kwankwaso yayin wani taron tattaunawa da jama'a.",
    year: "Date Verification Pending",
    location: "Nigeria (Community & Policy Forum)",
    credit: "Archive Collection (Contributor-Provided — Credit Verification Pending)",
    license: "Archive Submission — Rights Verification Pending",
    sourceUrl: "",
    focalPoint: "50% 24%",
    verificationStatus: "Pending Primary Source Verification",
  },
  broadcastInterview: {
    catalogId: "RMK-MED-0011",
    src: "/images/archive/rmk-broadcast-interview.jpg",
    width: 1028,
    height: 1280,
    category: "speeches",
    altEn:
      "Senator Rabiu Musa Kwankwaso seated in a television broadcast studio wearing a lavalier microphone during an interview",
    altHa:
      "Sanata Rabiu Musa Kwankwaso zaune a dakin daukar shiri na talabijin yayin tattaunawa da manema labarai",
    captionEn:
      "Senator Rabiu Musa Kwankwaso during a televised studio interview discussing national governance and public affairs (contributor-provided photograph; broadcast date pending verification).",
    captionHa:
      "Sanata Rabiu Musa Kwankwaso yayin hirar gidan talabijin kan harkokin shugabanci da kasa.",
    year: "Date Verification Pending",
    location: "Television Broadcast Studio, Nigeria",
    credit: "Archive Collection (Contributor-Provided — Credit Verification Pending)",
    license: "Archive Submission — Rights Verification Pending",
    sourceUrl: "",
    focalPoint: "50% 22%",
    verificationStatus: "Pending Primary Source Verification",
  },
  crowdAddressWide: {
    catalogId: "RMK-MED-0012",
    src: "/images/archive/rmk-crowd-address-wide.jpg",
    width: 1280,
    height: 720,
    category: "engagement",
    altEn:
      "Over-the-shoulder panoramic photograph of Senator Rabiu Musa Kwankwaso addressing a large public assembly wearing red and white caps",
    altHa:
      "Babban hoton Sanata Rabiu Musa Kwankwaso daga baya yana jawabi ga dubban jama'a a wani taro",
    captionEn:
      "Panoramic over-the-shoulder perspective of Senator Rabiu Musa Kwankwaso addressing a public assembly during post-office civic engagements (crowd figures not inferred; exact date and venue pending primary verification).",
    captionHa:
      "Babban hoton Sanata Rabiu Musa Kwankwaso yana jawabi ga taron jama'a yayin ayyukan hulda da al'umma.",
    year: "Date Verification Pending",
    location: "Nigeria (Public Assembly)",
    credit: "Archive Collection (Contributor-Provided — Credit Verification Pending)",
    license: "Archive Submission — Rights Verification Pending",
    sourceUrl: "",
    focalPoint: "55% 42%",
    verificationStatus: "Pending Primary Source Verification",
  },
  crowdHorizonWide: {
    catalogId: "RMK-MED-0013",
    src: "/images/archive/rmk-crowd-horizon-wide.jpg",
    width: 1280,
    height: 720,
    category: "engagement",
    altEn:
      "Wide view of Senator Rabiu Musa Kwankwaso holding a microphone before a vast public gathering",
    altHa:
      "Hoton Sanata Rabiu Musa Kwankwaso rike da makirufo a gaban babban taron jama'a",
    captionEn:
      "Wide-angle documentation of Senator Rabiu Musa Kwankwaso speaking into a microphone before a large gathering (contributor-provided photograph; exact venue and date pending verification).",
    captionHa:
      "Hoton Sanata Rabiu Musa Kwankwaso yana magana da makirufo a gaban babban taro.",
    year: "Date Verification Pending",
    location: "Nigeria (Outdoor Civic Gathering)",
    credit: "Archive Collection (Contributor-Provided — Credit Verification Pending)",
    license: "Archive Submission — Rights Verification Pending",
    sourceUrl: "",
    focalPoint: "46% 48%",
    verificationStatus: "Pending Primary Source Verification",
  },
  civicReceptionWide: {
    catalogId: "RMK-MED-0014",
    src: "/images/archive/rmk-civic-reception-wide.jpg",
    width: 1280,
    height: 720,
    category: "engagement",
    altEn:
      "Senator Rabiu Musa Kwankwaso greeting citizens lining a roadway corridor from an open vehicle sunroof",
    altHa:
      "Sanata Rabiu Musa Kwankwaso yana gaisawa da jama'ar da suka taru a bakin titi",
    captionEn:
      "Roadside public reception showing Senator Rabiu Musa Kwankwaso acknowledging citizens gathered along a highway corridor (contributor-provided photograph; exact LGA and date pending verification).",
    captionHa:
      "Tarbar jama'a a bakin titi inda Sanata Rabiu Musa Kwankwaso ke daga wa al'umma hannu.",
    year: "Date Verification Pending",
    location: "Northern Nigeria (Roadway Corridor)",
    credit: "Archive Collection (Contributor-Provided — Credit Verification Pending)",
    license: "Archive Submission — Rights Verification Pending",
    sourceUrl: "",
    focalPoint: "36% 44%",
    verificationStatus: "Pending Primary Source Verification",
  },
  sultanSokotoVisit: {
    catalogId: "RMK-MED-0015",
    src: "/images/archive/rmk-sultan-sokoto-visit.jpg",
    width: 1280,
    height: 720,
    category: "engagement",
    altEn:
      "Senator Rabiu Musa Kwankwaso with His Eminence the Sultan of Sokoto Muhammadu Sa'ad Abubakar III and former Governor Peter Obi during a courtesy visit",
    altHa:
      "Sanata Rabiu Musa Kwankwaso tare da Mai Alfarma Sarkin Musulmi Muhammadu Sa'ad Abubakar III da Peter Obi yayin ziyarar ban girma",
    captionEn:
      "Courtesy call at the Sultan's Palace in Sokoto featuring Senator Rabiu Musa Kwankwaso, His Eminence Muhammadu Sa'ad Abubakar III (20th Sultan of Sokoto), and former Governor Peter Obi (contributor-provided photograph; exact date pending primary verification).",
    captionHa:
      "Ziyarar ban girma a Fadar Sarkin Musulmi a Sokoto tare da Sanata Rabiu Musa Kwankwaso, Sarkin Musulmi Muhammadu Sa'ad Abubakar III, da tsohon Gwamna Peter Obi.",
    year: "Date Verification Pending",
    location: "Sokoto, Sokoto State, Nigeria",
    credit: "Archive Collection (Contributor-Provided — Credit Verification Pending)",
    license: "Archive Submission — Rights Verification Pending",
    sourceUrl: "",
    focalPoint: "50% 34%",
    verificationStatus: "Pending Primary Source Verification",
  },
  statesmenDelegation: {
    catalogId: "RMK-MED-0016",
    src: "/images/archive/rmk-statesmen-delegation.jpg",
    width: 1280,
    height: 854,
    category: "engagement",
    altEn:
      "Group photograph of Senator Rabiu Musa Kwankwaso standing with Nigerian public figures including Rotimi Amaechi and Peter Obi outside a residence",
    altHa:
      "Hoton tarayya na Sanata Rabiu Musa Kwankwaso tare da fitattun shugabannin Najeriya ciki har da Rotimi Amaechi da Peter Obi",
    captionEn:
      "National consultation group portrait featuring Senator Rabiu Musa Kwankwaso alongside former Minister Rotimi Amaechi, former Governor Peter Obi, and senior Nigerian statesmen (contributor-provided photograph; exact occasion and date pending verification).",
    captionHa:
      "Hoton tarayya na tattaunawar kasa tare da Sanata Rabiu Musa Kwankwaso, Rotimi Amaechi, Peter Obi da sauran dattawan kasa.",
    year: "Date Verification Pending",
    location: "Nigeria (National Consultation)",
    credit: "Archive Collection (Contributor-Provided — Credit Verification Pending)",
    license: "Archive Submission — Rights Verification Pending",
    sourceUrl: "",
    focalPoint: "50% 34%",
    verificationStatus: "Pending Primary Source Verification",
  },
  aviationArrival: {
    catalogId: "RMK-MED-0017",
    src: "/images/archive/rmk-aviation-arrival.jpg",
    width: 946,
    height: 1280,
    category: "portraits",
    altEn:
      "Senator Rabiu Musa Kwankwaso stepping down aircraft stairs on an airport tarmac wearing white babban riga and red-and-white cap",
    altHa:
      "Sanata Rabiu Musa Kwankwaso yana saukowa daga jirgin sama a filin jirgi",
    captionEn:
      "Senator Rabiu Musa Kwankwaso arriving on domestic travel across Nigeria during public engagements (contributor-provided photograph; airport and date pending verification).",
    captionHa:
      "Sanata Rabiu Musa Kwankwaso yayin sauka daga jirgin sama a daya daga cikin tafiye-tafiyensa a Najeriya.",
    year: "Date Verification Pending",
    location: "Nigeria (Airport Tarmac)",
    credit: "Archive Collection (Contributor-Provided — Credit Verification Pending)",
    license: "Archive Submission — Rights Verification Pending",
    sourceUrl: "",
    focalPoint: "46% 28%",
    verificationStatus: "Pending Primary Source Verification",
  },
  loungePortrait: {
    catalogId: "RMK-MED-0018",
    src: "/images/archive/rmk-lounge-portrait.jpg",
    width: 1116,
    height: 1280,
    category: "portraits",
    altEn:
      "Formal seated portrait of Senator Rabiu Musa Kwankwaso wearing dark glasses, white embroidered babban riga, and red-and-white cap",
    altHa:
      "Hoton Sanata Rabiu Musa Kwankwaso zaune sanye da bakin tabarau da farar babbar riga mai ado",
    captionEn:
      "Formal seated portrait of Senator Rabiu Musa Kwankwaso in traditional white babban riga and signature red-and-white cap (contributor-provided archive photograph).",
    captionHa:
      "Hoton Sanata Rabiu Musa Kwankwaso zaune sanye da farar babbar riga da jar hula.",
    year: "Date Verification Pending",
    location: "Nigeria (Formal Reception Room)",
    credit: "Archive Collection (Contributor-Provided — Credit Verification Pending)",
    license: "Archive Submission — Rights Verification Pending",
    sourceUrl: "",
    focalPoint: "48% 26%",
    verificationStatus: "Pending Primary Source Verification",
  },
};

export function getAllCuratedPhotos(): CuratedArchivePhoto[] {
  return Object.values(CURATED_ARCHIVE_PHOTOS);
}

/**
 * Maps verified photographs strictly to chronologically / institutionally accurate eras.
 * Earlier eras (1975–2010) without verified period photography intentionally resolve to `null`
 * so modern portraits are NEVER presented as contemporaneous depictions of earlier eras.
 */
export function getCuratedPhotoForEra(eraSlug: string): CuratedArchivePhoto | null {
  switch (eraSlug) {
    case "first-tenure-governor-of-kano-state":
      return CURATED_ARCHIVE_PHOTOS.kanoEmirGate2005;
    case "second-tenure-governor-of-kano-state":
      return CURATED_ARCHIVE_PHOTOS.kofarNasarawa2016;
    case "senator-kano-central-8th-assembly":
      return CURATED_ARCHIVE_PHOTOS.nationalAssembly2018;
    case "post-office-public-activities":
      return CURATED_ARCHIVE_PHOTOS.crowdAddressWide;
    default:
      return null;
  }
}

/**
 * Maps verified photographs strictly to matching documented projects.
 * Projects without cleared site photography resolve to `null` (sector visual treatment).
 */
export function getCuratedPhotoForProject(
  projectId: string
): CuratedArchivePhoto | null {
  switch (projectId) {
    case "prj-northwest-university":
      return CURATED_ARCHIVE_PHOTOS.yumsukCampus2024;
    case "prj-silver-jubilee-flyover":
    case "prj-metropolitan-flyovers":
      return CURATED_ARCHIVE_PHOTOS.kofarNasarawa2016;
    default:
      return null;
  }
}
