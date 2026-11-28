import type { LegacyProject } from "@/types/archive";

/**
 * Legacy & Impact Database — Structured Public Projects & Programmes (Module 04)
 *
 * Enforces:
 * - Attribution separation (officeholder vs. government vs. agency vs. funding vs. contractor)
 * - Seven distinct lifecycle stages (Announced -> Approved -> Commenced -> Completed -> Commissioned -> Operational -> Independently Evaluated)
 * - Financial data integrity (never conflating announced estimates, approved budgets, contracts, expenditure, and contested arrears)
 * - Clear separation of documented historical lifecycle from present-day operational status
 * - Exact Kano State LGA classification (44 LGAs + non-LGA/multiple/unestablished scopes)
 */
export const LEGACY_PROJECTS: LegacyProject[] = [
  {
    id: "prj-kust-wudil",
    catalogId: "RMK-PRJ-2001-001",
    registerCatalogId: "RMK-A-CAT-05-01",
    alternativeNames: [
      "Kano University of Technology (KUT), Wudil",
      "Aliko Dangote University of Science and Technology (ADUSTECH), Wudil",
    ],
    recordType: "Individual Project",
    administrationCode: "ADMIN_A",
    title: "Kano University of Science and Technology (KUST), Wudil (now ADUSTECH)",
    titleHa: "Jami'ar Kimiyya da Fasaha ta Jihar Kano, Wudil (yanzu ADUSTECH)",
    shortSummary:
      "First Kano State-owned university, proposed and established in Wudil during the 1999–2003 governorship; operational continuously since 2001 with six NUC-overseen faculties.",
    shortSummaryHa:
      "Jami'ar farko mallakar Gwamnatin Jihar Kano da aka kafa a Wudil a zangon farko (2001); tana ci gaba da aiki har yau da tsangayoyi shida.",
    eraId: "era-04-first-governorship",
    administration: "First Governorship (1999–2003)",
    sector: "Education",
    secondarySectors: [],
    classificationRationale:
      "Primary purpose is state higher education and scientific/technological university instruction in Wudil LGA.",
    classification: "State Tertiary Institution Establishment",
    scope: "Kano State",
    location: "Along Gaya/Dutse Road, Wudil",
    lga: "Wudil",
    state: "Kano State",
    lgas: ["Wudil"],
    isStatewide: false,
    coordinatesDisplay: "Not documented in available sources (Wudil town campus, Wudil LGA)",
    lifecycleStatus: "Operational",
    publicationStatus: "Published",
    sourcePageRef: 4,
    attribution: {
      sponsoringGovernment: "Government of Kano State",
      responsibleInstitution: "Kano State Ministry of Education / University Governing Council",
      implementingAgency: "Kano State Government & University Implementation Committee",
      fundingSource: "Kano State Government Treasury (primary capital appropriation records pending)",
      projectOwner: "Government of Kano State",
      contractor: null,
      officeholderRelationship:
        "Proposed and established as state policy during the first tenure of Executive Governor Engr. Rabiu Musa Kwankwaso; sustained, renamed, and expanded under subsequent Kano administrations.",
      attributionUncertaintyNote:
        "Subsequent statutory renamings (KUST Wudil in 2005 under Gov. Ibrahim Shekarau; Aliko Dangote University of Science and Technology in 2022 under Gov. Abdullahi Ganduje) and ongoing faculty expansions reflect multi-administration institutional continuity.",
    },
    chronology: {
      announcementDate: null,
      approvalDate: null,
      contractDate: null,
      commencementDate: {
        isoStart: "2001",
        displayEn: "2001 (Academic activities commenced)",
        precision: "year",
      },
      completionDate: null,
      commissioningDate: null,
      operationalVerificationDate: {
        isoStart: "2026-10",
        displayEn: "October 2026 (Active institutional portal & NUC accreditation records)",
        precision: "month_year",
      },
    },
    financialRecords: [],
    lifecycleEvents: [
      {
        id: "lc-kust-1",
        projectId: "prj-kust-wudil",
        stage: "Announced",
        eventDate: {
          isoStart: "1999",
          isoEnd: "2001",
          displayEn: "1999–2001 (Proposed during first tenure)",
          precision: "range",
        },
        description:
          "Establishment of Kano State's first state-owned university of technology proposed during Governor Kwankwaso's first term.",
        evidenceSourceIds: ["src-kust-official"],
        verificationStatus: "Verified",
      },
      {
        id: "lc-kust-2",
        projectId: "prj-kust-wudil",
        stage: "Commenced",
        eventDate: {
          isoStart: "2001",
          displayEn: "2001",
          precision: "year",
        },
        description:
          "University commenced academic activities in Wudil with two initial faculties: Agriculture & Agricultural Technology, and Science.",
        evidenceSourceIds: ["src-kust-official"],
        verificationStatus: "Verified",
      },
      {
        id: "lc-kust-3",
        projectId: "prj-kust-wudil",
        stage: "Operational",
        eventDate: {
          isoStart: "2026-10",
          displayEn: "Continuous operations documented through 2026",
          precision: "month_year",
        },
        description:
          "Operates as Aliko Dangote University of Science and Technology, Wudil (renamed 2022), expanded to six academic faculties and member of the Association of Commonwealth Universities.",
        evidenceSourceIds: ["src-kust-official"],
        verificationStatus: "Verified",
      },
    ],
    narrative: {
      problemAddressed:
        "Absence of a state-owned university in Kano State to expand higher-education access in science, agriculture, and technical disciplines alongside federal Bayero University Kano.",
      policyObjective:
        "Establish a specialized state university focused on science, engineering, agriculture, and technology training for Kano State and northern Nigeria.",
      projectDescription:
        "State-owned public university situated in Wudil LGA along Gaya/Dutse Road, originally opened as Kano University of Technology (2001), renamed Kano University of Science and Technology (KUST) in 2005, and renamed Aliko Dangote University of Science and Technology (ADUSTECH) in 2022.",
      implementationHistory:
        "Launched with two faculties (Agriculture & Agricultural Technology; Science) in 2001 and expanded incrementally across multiple administrations into six faculties covering Computing & Mathematical Sciences, Earth & Environmental Sciences, Engineering, Science, Agriculture, and Science & Technical Education.",
      documentedOutcomes:
        "Sustained institutional survival and academic growth over 25 years, membership in the Association of Commonwealth Universities, and NUC accreditation of degree programmes.",
      knownLimitations:
        "Initial 1999–2003 enabling law gazette, capital budget disbursements, and early enrollment figures have not yet been ingested into this archive.",
      postAdministrationContinuity:
        "Maintained and expanded across successive Kano State administrations (Shekarau 2003–2011, Kwankwaso 2011–2015, Ganduje 2015–2023, Yusuf 2023–present).",
      presentDayStatus:
        "Fully operational state university operating under the name Aliko Dangote University of Science and Technology, Wudil (ADUSTECH).",
      presentDayStatusVerification: "Verified",
    },
    relatedEventIds: ["tml-2001-kust-wudil"],
    relatedDocumentIds: ["doc-kust-history"],
    relatedContestedIds: [],
    researchNotes: [
      "Primary enabling statute (Kano State House of Assembly Law establishing the university) and 2000–2003 capital expenditure vouchers remain queued for archival acquisition.",
    ],
    verificationStatus: "Verified",
    workflowState: "Published",
    citations: [
      {
        sourceId: "src-kust-official",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "2001 founding during first tenure, six current faculties, ACU membership, 2022 renaming",
      },
    ],
  },
  {
    id: "prj-northwest-university",
    catalogId: "RMK-PRJ-2012-001",
    registerCatalogId: "RMK-B-CAT-05-01",
    alternativeNames: [
      "Yusuf Maitama Sule University, Kano (YUMSUK, 2017–2024)",
    ],
    recordType: "Individual Project",
    administrationCode: "ADMIN_B",
    title: "Northwest University, Kano (Yusuf Maitama Sule University, Kano)",
    titleHa: "Jami'ar Northwest, Kano (Jami'ar Yusuf Maitama Sule)",
    shortSummary:
      "Second Kano State-owned university established in 2012 with city and Gwarzo Road campuses; graduated 2,514 students at its maiden 2019 convocation.",
    shortSummaryHa:
      "Jami'a ta biyu mallakar Gwamnatin Jihar Kano da aka kafa a 2012; ta yaye dalibai 2,514 a bikin yaye dalibai na farko a 2019.",
    eraId: "era-07-second-governorship",
    administration: "Second Governorship (2011–2015)",
    sector: "Education",
    secondarySectors: [],
    classificationRationale:
      "Primary purpose is public university establishment and tertiary academic instruction across City and Main campuses in Kano State.",
    classification: "State Tertiary Institution Establishment",
    scope: "Kano State",
    location: "Kano City Campus & Gwarzo Road Main Campus",
    lga: "Multiple Locations (Kano State)",
    state: "Kano State",
    lgas: ["Gwarzo", "Nassarawa", "Kano Municipal"],
    isStatewide: false,
    coordinatesDisplay: "Not documented in available sources (Kofar Nassarawa City Campus & Gwarzo Road Main Campus)",
    lifecycleStatus: "Operational",
    publicationStatus: "Published",
    sourcePageRef: 18,
    attribution: {
      sponsoringGovernment: "Government of Kano State",
      responsibleInstitution: "Kano State Ministry of Higher Education / University Implementation Committee",
      implementingAgency: "Kano State Government (with NUC regulatory licensing)",
      fundingSource: "Kano State Government Treasury (audited capital schedule pending)",
      projectOwner: "Government of Kano State",
      contractor: null,
      officeholderRelationship:
        "Established during Governor Rabiu Musa Kwankwaso's second tenure (2012); institutional infrastructure and academic cycles continued under subsequent administrations.",
    },
    chronology: {
      announcementDate: null,
      approvalDate: {
        isoStart: "2012",
        displayEn: "2012 (National Universities Commission formal permission)",
        precision: "year",
      },
      contractDate: null,
      commencementDate: {
        isoStart: "2012",
        displayEn: "2012",
        precision: "year",
      },
      completionDate: null,
      commissioningDate: null,
      operationalVerificationDate: {
        isoStart: "2024-11",
        displayEn: "November 2024 (Active operations; State Executive Council name-reversion resolution)",
        precision: "month_year",
      },
    },
    financialRecords: [],
    lifecycleEvents: [
      {
        id: "lc-nwu-1",
        projectId: "prj-northwest-university",
        stage: "Approved",
        eventDate: {
          isoStart: "2012",
          displayEn: "2012",
          precision: "year",
        },
        description:
          "Established as Northwest University, Kano in 2012 with National Universities Commission (NUC) approval.",
        evidenceSourceIds: ["src-solacebase-yumsuk-2019"],
        verificationStatus: "Partially Verified",
      },
      {
        id: "lc-nwu-2",
        projectId: "prj-northwest-university",
        stage: "Operational",
        eventDate: {
          isoStart: "2019-12-14",
          displayEn: "14 December 2019 (Maiden convocation)",
          precision: "exact",
        },
        description:
          "Held maiden convocation graduating 2,514 students across the 2016, 2017, and 2018 cohorts under the name Yusuf Maitama Sule University, Kano (renamed 6 July 2017).",
        evidenceSourceIds: ["src-solacebase-yumsuk-2019"],
        verificationStatus: "Partially Verified",
      },
      {
        id: "lc-nwu-3",
        projectId: "prj-northwest-university",
        stage: "Operational",
        eventDate: {
          isoStart: "2024-11-30",
          displayEn: "November 2024 (Executive Council reversion approval)",
          precision: "month_year",
        },
        description:
          "Kano State Executive Council approved submitting legislation to the Kano State House of Assembly reverting the university's name to Northwest University, Kano.",
        evidenceSourceIds: ["src-stentor-nwu-reversion-2024"],
        verificationStatus: "Partially Verified",
      },
    ],
    narrative: {
      problemAddressed:
        "Growing demand for conventional undergraduate higher education across Kano State in humanities, education, sciences, and social sciences.",
      policyObjective:
        "Expand state-owned university capacity complementing science-focused KUST Wudil.",
      projectDescription:
        "Dual-campus Kano State public university operating a city campus and a permanent site along Gwarzo Road.",
      implementationHistory:
        "Founded in 2012 as Northwest University, Kano; renamed Yusuf Maitama Sule University on 6 July 2017 under Governor Abdullahi Ganduje; held maiden convocation in December 2019; Executive Council approved reversion bill in November 2024.",
      documentedOutcomes:
        "Active NUC-recognized university graduating thousands of students beginning with 2,514 maiden graduates from the 2016–2018 cohorts.",
      knownLimitations:
        "Original 2012 enabling law gazette, NUC recognition letter, and 2012–2015 capital construction contract schedules remain pending primary-source acquisition.",
      postAdministrationContinuity:
        "Continuous academic operation across the 2015–2023 Ganduje administration and the 2023–present Abba Kabir Yusuf administration, with periodic statutory name changes reflecting Kano's political shifts.",
      presentDayStatus:
        "Operational public state university; legislative finalization of the November 2024 reversion bill awaiting Kano State House of Assembly gazette verification.",
      presentDayStatusVerification: "Partially Verified",
    },
    relatedEventIds: ["tml-2012-northwest-university"],
    relatedDocumentIds: ["doc-yumsuk-convocation-2019"],
    relatedContestedIds: [],
    researchNotes: [
      "Acquire primary NUC recognition certificate (2012) and signed Kano State House of Assembly enabling and amendment laws.",
    ],
    verificationStatus: "Partially Verified",
    workflowState: "Published",
    citations: [
      {
        sourceId: "src-solacebase-yumsuk-2019",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "2012 founding, 6 July 2017 renaming, 2,514 graduates at maiden convocation",
      },
      {
        sourceId: "src-stentor-nwu-reversion-2024",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "November 2024 State Executive Council resolution reverting university name",
      },
    ],
  },
  {
    id: "prj-silver-jubilee-flyover",
    catalogId: "RMK-PRJ-2013-001",
    registerCatalogId: "RMK-B-CAT-08-01",
    alternativeNames: [
      "Rabiu Musa Kwankwaso Flyover (Kofar Nassarawa Multi-Level Flyover)",
    ],
    recordType: "Individual Project",
    administrationCode: "ADMIN_B",
    title: "Silver Jubilee – Kofar Nassarawa Flyover Bridge ('Kwankwasiyya Flyover')",
    titleHa: "Gadar Sama ta Silver Jubilee zuwa Kofar Nassarawa",
    shortSummary:
      "780-metre metropolitan overhead bridge connecting Silver Jubilee Roundabout to Kofar Nassarawa, reported by Daily Trust at ₦5.9 billion and commissioned in early 2015.",
    shortSummaryHa:
      "Gadar sama mai tsawon mita 780 daga Silver Jubilee zuwa Kofar Nassarawa da aka kaddamar a farkon 2015.",
    eraId: "era-07-second-governorship",
    administration: "Second Governorship (2011–2015)",
    sector: "Roads and Transportation",
    secondarySectors: [],
    classificationRationale:
      "Primary purpose is urban road traffic grade-separation and arterial congestion relief at Kofar Nassarawa junction.",
    classification: "Urban Overhead Bridge / Grade Separation",
    scope: "Kano State",
    location: "Silver Jubilee Roundabout to Kofar Nassarawa, Kano Metropolis",
    lga: "Kano Municipal",
    state: "Kano State",
    lgas: ["Kano Municipal", "Nassarawa"],
    isStatewide: false,
    coordinatesDisplay: "Not documented in available sources (Kofar Nassarawa Junction, Kano Metropolis)",
    lifecycleStatus: "Operational",
    publicationStatus: "Published",
    sourcePageRef: 20,
    attribution: {
      sponsoringGovernment: "Government of Kano State",
      responsibleInstitution: "Kano State Ministry of Works, Housing and Transport",
      implementingAgency: "Kano State Ministry of Works, Housing and Transport",
      fundingSource: "Kano State Government Treasury (primary payment vouchers pending)",
      projectOwner: "Government of Kano State",
      contractor: null,
      officeholderRelationship:
        "Initiated, constructed, and commissioned during the second tenure of Governor Rabiu Musa Kwankwaso; contractor identity and final audited payout require primary contract records.",
    },
    chronology: {
      announcementDate: {
        isoStart: "2013",
        displayEn: "c. Early 2013 ('two years prior' to Feb 2015 per Daily Trust)",
        precision: "approximate",
      },
      approvalDate: null,
      contractDate: null,
      commencementDate: {
        isoStart: "2013",
        displayEn: "2013 (Construction active during 2013–2014)",
        precision: "year",
      },
      completionDate: {
        isoStart: "2015-01",
        displayEn: "Early 2015 (Completed prior to 2 February 2015 report)",
        precision: "month_year",
      },
      commissioningDate: {
        isoStart: "2015-01",
        displayEn: "January / Early February 2015 (Commissioned with Gen. Muhammadu Buhari)",
        precision: "month_year",
      },
      operationalVerificationDate: {
        isoStart: "2015-02-02",
        displayEn: "2 February 2015 (Active motorist traffic managed by KAROTA/VIO)",
        precision: "exact",
      },
    },
    financialRecords: [
      {
        id: "fin-flyover-1",
        amount: 5900000000,
        amountDisplay: "₦5.9 billion (Media-reported project cost; audited contract sum pending)",
        currency: "NGN",
        category: "Original Announced Amount",
        financialYear: "2013–2015",
        valueType: "Estimated / Media-Reported",
        fundingSource: "Government of Kano State",
        sourceId: "src-dailytrust-flyover-2015",
        dateRecorded: "2015-02-02",
        verificationStatus: "Pending Primary Source Verification",
        notes:
          "Reported by Daily Trust (2 Feb 2015) as 'The N5.9 billion Kwankwasiyya Flyover'. Original signed contract award, variation orders, and final audited disbursement have not yet been verified from Kano State Treasury files.",
      },
    ],
    lifecycleEvents: [
      {
        id: "lc-sjf-1",
        projectId: "prj-silver-jubilee-flyover",
        stage: "Announced",
        eventDate: {
          isoStart: "2013",
          displayEn: "c. 2013",
          precision: "approximate",
        },
        description:
          "Kano State Government announced construction of the state's first metropolitan overhead flyover at Silver Jubilee–Kofar Nassarawa.",
        evidenceSourceIds: ["src-dailytrust-flyover-2015"],
        verificationStatus: "Partially Verified",
      },
      {
        id: "lc-sjf-2",
        projectId: "prj-silver-jubilee-flyover",
        stage: "Completed",
        eventDate: {
          isoStart: "2015-01",
          displayEn: "Early 2015",
          precision: "month_year",
        },
        description:
          "780-metre overpass structure with street-lighting fittings completed across the Silver Jubilee–Kofar Nassarawa corridor.",
        evidenceSourceIds: ["src-dailytrust-flyover-2015"],
        verificationStatus: "Partially Verified",
      },
      {
        id: "lc-sjf-3",
        projectId: "prj-silver-jubilee-flyover",
        stage: "Commissioned",
        eventDate: {
          isoStart: "2015-01",
          displayEn: "Early 2015 (prior to 2 Feb 2015)",
          precision: "month_year",
        },
        description:
          "Formally inaugurated in a public ceremony attended by Governor Kwankwaso and APC presidential candidate retired Gen. Muhammadu Buhari.",
        evidenceSourceIds: ["src-dailytrust-flyover-2015"],
        verificationStatus: "Partially Verified",
      },
      {
        id: "lc-sjf-4",
        projectId: "prj-silver-jubilee-flyover",
        stage: "Operational",
        eventDate: {
          isoStart: "2015-02-02",
          displayEn: "February 2015 onward",
          precision: "exact",
        },
        description:
          "Opened to metropolitan traffic with KAROTA and VIO traffic management; commuters interviewed by Daily Trust reported reduced gridlock along the Kofar Nassarawa axis.",
        evidenceSourceIds: ["src-dailytrust-flyover-2015"],
        verificationStatus: "Partially Verified",
      },
    ],
    narrative: {
      problemAddressed:
        "Severe vehicular congestion around the Silver Jubilee Roundabout, Audu Bako Secretariat, and ancient Kofar Nassarawa gateway.",
      policyObjective:
        "Introduce grade-separated urban road infrastructure to relieve metropolitan bottleneck congestion.",
      projectDescription:
        "780-metre concrete overhead bridge linking Silver Jubilee Roundabout to Kofar Nassarawa, painted in red and white colors and equipped with street lighting.",
      implementationHistory:
        "Constructed between c. 2013 and early 2015 amid initial public skepticism documented by Daily Trust regarding whether overhead bridges could be completed before the May 2015 handover.",
      documentedOutcomes:
        "Completed and commissioned prior to the end of the administration; contemporary reporting confirmed active traffic flow and immediate easing of gridlock along the corridor.",
      knownLimitations:
        "Primary engineering contract documents, contractor name, structural audit reports, and final reconciled expenditure have not yet been acquired.",
      postAdministrationContinuity:
        "Remains a core metropolitan transport corridor in Kano City.",
      presentDayStatus:
        "In active public vehicular use; no independent recent engineering condition audit is currently archived.",
      presentDayStatusVerification: "Pending Primary Source Verification",
    },
    relatedEventIds: ["tml-2015-flyover-commissioning"],
    relatedDocumentIds: ["doc-dailytrust-flyover-2015"],
    relatedContestedIds: [],
    researchNotes: [
      "Verify contractor name, contract award date, exact commissioning date, and Kano State Auditor-General expenditure verification.",
    ],
    verificationStatus: "Partially Verified",
    workflowState: "Published",
    citations: [
      {
        sourceId: "src-dailytrust-flyover-2015",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "780m length, ₦5.9bn media-reported figure, commissioning, traffic impact",
      },
      {
        sourceId: "src-dailytrust-four-flyovers",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Distinction between state-built flyovers and the separate federal Gyadi-Gyadi flyover",
      },
    ],
  },
  {
    id: "prj-metropolitan-flyovers",
    catalogId: "RMK-PRJ-2014-001",
    registerCatalogId: null,
    recordType: "Programme",
    isThematicDossierOverview: true,
    constituentProjectIds: [
      "prj-silver-jubilee-flyover",
      "rmk-b-cat-08-02",
      "rmk-b-cat-08-03",
      "rmk-b-cat-08-04",
      "rmk-b-cat-08-05",
    ],
    administrationCode: "ADMIN_B",
    title: "Kano Metropolitan Flyovers & Underpasses Programme (Ibrahim Taiwo Road, Murtala Muhammad Way, Kofar Kabuga)",
    titleHa: "Shirin Gadojin Sama da Hanyoyin Karkashin Kasa na Birnin Kano",
    shortSummary:
      "Multi-corridor state flyover and underpass construction initiated in 2013–2015, carefully distinguished from the concurrent Federal Government flyover at Gyadi-Gyadi.",
    shortSummaryHa:
      "Ayyukan gadojin sama da hanyoyin karkashin kasa da gwamnatin Jihar Kano ta fara tsakanin 2013 da 2015 (banda gadar gwamnatin tarayya ta Gyadi-Gyadi).",
    eraId: "era-07-second-governorship",
    administration: "Second Governorship (2011–2015)",
    sector: "Roads and Transportation",
    secondarySectors: [],
    classificationRationale:
      "Thematic multi-project overview dossier linking five separately cataloged metropolitan flyover and underpass projects; excluded from unique sector counts to prevent double-counting.",
    classification: "Metropolitan Grade-Separation Network",
    scope: "Kano State",
    location: "Radio Kano–Ibrahim Taiwo Road; Murtala Muhammad Way–Katsina Road (1.9 km); Kofar Kabuga",
    lga: "Multiple Locations (Kano State)",
    state: "Kano State",
    lgas: ["Fagge", "Gwale", "Kano Municipal", "Nassarawa"],
    isStatewide: false,
    coordinatesDisplay: "Not documented in available sources (Multiple metropolitan interchange junctions)",
    lifecycleStatus: "Operational",
    publicationStatus: "Published",
    sourcePageRef: 20,
    attribution: {
      sponsoringGovernment: "Government of Kano State",
      responsibleInstitution: "Kano State Ministry of Works, Housing and Transport",
      implementingAgency: "Kano State Ministry of Works, Housing and Transport",
      fundingSource: "Kano State Government Treasury (primary contract breakdowns pending)",
      projectOwner: "Government of Kano State",
      contractor: null,
      officeholderRelationship:
        "Initiated during Governor Kwankwaso's second tenure; notably, contemporary reporting confirms a fourth metropolitan flyover at Gyadi-Gyadi was a Federal Government project and is NOT attributed to the state administration.",
      attributionUncertaintyNote:
        "Several corridors (such as the 1.9 km Murtala Muhammad Way–Katsina Road flyover) were still under construction in February 2015 and carried over across the May 2015 handover; completion and commissioning attribution between the Kwankwaso and Ganduje administrations requires primary Ministry of Works completion certificates.",
    },
    chronology: {
      announcementDate: {
        isoStart: "2014",
        displayEn: "2014 (Reported underway in Daily Trust)",
        precision: "year",
      },
      approvalDate: null,
      contractDate: null,
      commencementDate: {
        isoStart: "2014",
        displayEn: "2014 (Active construction documented)",
        precision: "year",
      },
      completionDate: null,
      commissioningDate: null,
      operationalVerificationDate: null,
    },
    financialRecords: [],
    lifecycleEvents: [
      {
        id: "lc-mf-1",
        projectId: "prj-metropolitan-flyovers",
        stage: "Commenced",
        eventDate: {
          isoStart: "2014",
          displayEn: "2014 – Early 2015",
          precision: "range",
        },
        description:
          "Daily Trust confirmed active construction on the Radio Kano–Ibrahim Taiwo Road overpass (Olusegun Obasanjo Bridge) and the 1.9 km Murtala Muhammad Way–Yan Kura–Triumph flyover, plus planned underpasses at Kofar Kabuga and Gadon Kaya.",
        evidenceSourceIds: ["src-dailytrust-four-flyovers", "src-dailytrust-flyover-2015"],
        verificationStatus: "Partially Verified",
      },
    ],
    narrative: {
      problemAddressed:
        "Chronic commercial-corridor congestion around Sabon Gari / Yan Kura Market, Ibrahim Taiwo Road, and Kofar Kabuga.",
      policyObjective:
        "Expand grade-separated road crossings across central Kano metropolitan arteries.",
      projectDescription:
        "Package of state-funded overhead bridges and underpasses constructed across central Kano LGAs during 2014–2015, explicitly excluding the Federal Government's Gyadi-Gyadi flyover.",
      implementationHistory:
        "As of February 2015, Radio Kano–Ibrahim Taiwo Road bridge was nearing commissioning while the 1.9 km Murtala Muhammad Way flyover remained under active construction with public concern over completion before 29 May 2015.",
      documentedOutcomes:
        "Substantial urban road restructuring across central Kano; individual structure completion dates and final handover payments between 2015 and subsequent years require primary Ministry of Works records.",
      knownLimitations:
        "Individual contract values, contractor names, and exact post-May 2015 completion percentages are not yet archived.",
      postAdministrationContinuity:
        "Unfinished portions transitioned to the succeeding Ganduje administration in May 2015.",
      presentDayStatus:
        "Metropolitan bridges remain key arterial infrastructure; per-bridge primary completion and maintenance dossiers remain pending.",
      presentDayStatusVerification: "Pending Primary Source Verification",
    },
    relatedEventIds: ["tml-2015-flyover-commissioning"],
    relatedDocumentIds: ["doc-dailytrust-flyover-2015"],
    relatedContestedIds: [],
    researchNotes: [
      "Split into individual per-bridge records once Kano State Ministry of Works contract awards and completion certificates are obtained.",
    ],
    verificationStatus: "Pending Primary Source Verification",
    workflowState: "Published",
    citations: [
      {
        sourceId: "src-dailytrust-four-flyovers",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Project list and explicit attribution separation from Federal Gyadi-Gyadi flyover",
      },
      {
        sourceId: "src-dailytrust-flyover-2015",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Construction status of Ibrahim Taiwo and 1.9 km Murtala Muhammad Way flyovers in Feb 2015",
      },
    ],
  },
  {
    id: "prj-satellite-cities",
    catalogId: "RMK-PRJ-2012-002",
    registerCatalogId: null,
    recordType: "Programme",
    isThematicDossierOverview: true,
    constituentProjectIds: [
      "rmk-b-cat-14-01",
      "rmk-b-cat-14-02",
      "rmk-b-cat-14-03",
      "rmk-b-cat-14-04",
    ],
    administrationCode: "ADMIN_B",
    title: "Kwankwasiyya, Amana, and Bandirawo Satellite Cities Housing Estates",
    titleHa: "Sabbin Birane na Gidaje: Kwankwasiyya, Amana da Bandirawo",
    shortSummary:
      "Three planned metropolitan satellite estates spanning 191 hectares (media-reported cost ₦45 billion); built during 2011–2015 but marked by persistent vacancy, pricing disputes, and a 2015 pensioners' EFCC petition.",
    shortSummaryHa:
      "Sabbin biranen gidaje uku a kan kadada 191 da aka gina tsakanin 2011 da 2015; sun fuskanci kalubalen rashin mazauna, takaddamar farashi, da korafin 'yan fansho.",
    eraId: "era-07-second-governorship",
    administration: "Second Governorship (2011–2015)",
    sector: "Housing and Urban Development",
    secondarySectors: [],
    classificationRationale:
      "Thematic multi-estate housing overview linking three individually cataloged satellite cities (Kwankwasiyya, Amana, Bandirawo) and their external infrastructure contract; excluded from unique sector counts to prevent double-counting.",
    classification: "Planned Satellite Urban Housing Development",
    scope: "Kano State",
    location: "Kwankwasiyya City (Zaria Road axis), Amana City, and Bandirawo City, Greater Kano",
    lga: "Multiple Locations (Kano State)",
    state: "Kano State",
    lgas: ["Dambatta", "Dawakin Kudu", "Kumbotso", "Minjibir", "Ungogo", "Wudil"],
    isStatewide: false,
    coordinatesDisplay: "Not documented in available sources (Zaria, Maiduguri, and Dambatta Road corridors)",
    lifecycleStatus: "Operational",
    publicationStatus: "Published",
    sourcePageRef: 23,
    attribution: {
      sponsoringGovernment: "Government of Kano State",
      responsibleInstitution: "Kano State Government / Kano State Investment and Property Limited (KSIP) & Housing Agencies",
      implementingAgency: "Kano State Ministry of Works, Housing & Property Agencies",
      fundingSource:
        "Kano State Treasury, reported GRA property sales proceeds, and disputed pension-fund remittances (subject of 2015 petition)",
      projectOwner: "Government of Kano State (units subsequently offered for private/corporate purchase)",
      contractor: null,
      officeholderRelationship:
        "Conceived and constructed during Governor Rabiu Musa Kwankwaso's second tenure; marketing, pricing discounts, and occupancy enforcement carried into the Ganduje (2015–2023) and Abba Kabir Yusuf (2023–present) administrations.",
    },
    chronology: {
      announcementDate: null,
      approvalDate: null,
      contractDate: null,
      commencementDate: {
        isoStart: "2012",
        isoEnd: "2015",
        displayEn: "2011–2015 Administration",
        precision: "range",
      },
      completionDate: {
        isoStart: "2015",
        displayEn: "Substantial construction by 2015 (with disputed unpaid contractor claims)",
        precision: "year",
      },
      commissioningDate: {
        isoStart: "2014",
        isoEnd: "2015",
        displayEn: "c. 2014–2015 (Cited as 'commissioned over three years ago' in March 2017)",
        precision: "approximate",
      },
      operationalVerificationDate: {
        isoStart: "2025-03-17",
        displayEn: "17 March 2025 (Punch report on persistent vacancy & revocation ultimatum)",
        precision: "exact",
      },
    },
    financialRecords: [
      {
        id: "fin-cities-1",
        amount: 45000000000,
        amountDisplay: "₦45 billion (Media-reported combined estate cost; unaudited)",
        currency: "NGN",
        category: "Original Announced Amount",
        financialYear: "2011–2015",
        valueType: "Estimated / Media-Reported",
        fundingSource: "Government of Kano State (financing mix contested)",
        sourceId: "src-dailytrust-housing-unoccupied",
        dateRecorded: "2016",
        verificationStatus: "Contested",
        notes:
          "Cited widely by Daily Trust and Vanguard as 'N45 billion' across the 191-hectare three-city development; primary audited contract schedules and total disbursed vouchers remain unverified.",
      },
      {
        id: "fin-cities-2",
        amount: 3600000000,
        amountDisplay: "₦3.6 billion (Claimed unpaid contractor debt — successor allegation)",
        currency: "NGN",
        category: "Reported Arrears / Claimed Liability",
        financialYear: "2015–2017",
        valueType: "Claimed / Contested",
        fundingSource: "Kano State Government liabilities (alleged)",
        sourceId: "src-vanguard-estates-2017",
        dateRecorded: "2017-03-23",
        verificationStatus: "Contested",
        notes:
          "Claimed publicly by successor Governor Abdullahi Ganduje on 23 March 2017; requires independent Kano State Auditor-General debt verification.",
      },
      {
        id: "fin-cities-3",
        amount: 10000000000,
        amountDisplay: "₦10 billion (Petitioners' alleged pension remittances figure — under EFCC inquiry)",
        currency: "NGN",
        category: "Disbursement",
        financialYear: "2011–2015",
        valueType: "Claimed / Contested",
        fundingSource: "Kano State Pension Remittances (alleged in 2015 workers' petition)",
        sourceId: "src-pt-efcc-2021",
        dateRecorded: "2021-10-16",
        verificationStatus: "Contested",
        notes:
          "Figure cited in the 2015 petition by Concerned Kano State Workers and Pensioners investigated by EFCC in October 2021 regarding 1,579 housing units. Represents an investigative allegation, not a judicial finding.",
      },
    ],
    lifecycleEvents: [
      {
        id: "lc-cit-1",
        projectId: "prj-satellite-cities",
        stage: "Commenced",
        eventDate: {
          isoStart: "2012",
          displayEn: "2011–2015 Tenure",
          precision: "range",
        },
        description:
          "Development of Kwankwasiyya, Amana, and Bandirawo estates across 191 hectares with road networks and serviced housing units.",
        evidenceSourceIds: ["src-dailytrust-housing-unoccupied"],
        verificationStatus: "Partially Verified",
      },
      {
        id: "lc-cit-2",
        projectId: "prj-satellite-cities",
        stage: "Commissioned",
        eventDate: {
          isoStart: "2014",
          isoEnd: "2015",
          displayEn: "2014–2015",
          precision: "range",
        },
        description:
          "Estates commissioned prior to the end of the Kwankwaso administration and placed on sale to individual and corporate buyers.",
        evidenceSourceIds: ["src-vanguard-estates-2017", "src-dailytrust-housing-unoccupied"],
        verificationStatus: "Partially Verified",
      },
      {
        id: "lc-cit-3",
        projectId: "prj-satellite-cities",
        stage: "Independently Evaluated",
        eventDate: {
          isoStart: "2016",
          isoEnd: "2025-03-17",
          displayEn: "Post-2015 Field Inspections through March 2025",
          precision: "range",
        },
        description:
          "Independent field visits by Daily Trust and subsequent March 2025 reporting by Punch confirmed extensive long-term vacancy, deterioration concerns, and an official three-month ultimatum by Governor Abba Kabir Yusuf threatening revocation of unoccupied houses.",
        evidenceSourceIds: ["src-dailytrust-housing-unoccupied", "src-punch-housing-2025"],
        verificationStatus: "Contested",
      },
    ],
    narrative: {
      problemAddressed:
        "Rapid metropolitan population growth, urban congestion, and housing deficits in Greater Kano.",
      policyObjective:
        "Create three planned satellite cities with serviced plots, roads, and residential estates to decongest central Kano.",
      projectDescription:
        "Three major residential estates—Kwankwasiyya, Amana, and Bandirawo—constructed across 191 hectares around Kano's metropolitan periphery.",
      implementationHistory:
        "Constructed during 2011–2015 and offered for sale. Financing methods—including the sale of colonial-era GRA government houses and alleged use of Kano pension remittances for 1,579 units—became major points of post-2015 political and investigative controversy.",
      documentedOutcomes:
        "Substantial physical housing stock and road layouts were erected, but high unit prices discouraged mass middle-income uptake even after a 15% discount, leaving large sections vacant for a decade.",
      knownLimitations:
        "High vacancy rates, unauthorized informal sub-letting documented by Daily Trust, contested contractor liabilities, and unresolved EFCC inquiry records regarding pension remittances.",
      postAdministrationContinuity:
        "The Ganduje administration (2015–2023) criticized pricing and left estates largely unrevived while building adjacent lower-cost units; the Abba Kabir Yusuf administration (2023–present) issued revocation ultimatums in March 2025 to force private buyers to occupy or rent units.",
      presentDayStatus:
        "Partially occupied with ongoing state government enforcement ultimatums (March 2025) targeting unoccupied private allocations and undeveloped plots.",
      presentDayStatusVerification: "Partially Verified",
    },
    relatedEventIds: ["tml-2011-second-inauguration", "tml-2021-efcc-inquiry"],
    relatedDocumentIds: ["doc-efcc-inquiry-2021"],
    relatedContestedIds: ["cnt-satellite-cities"],
    researchNotes: [
      "Acquire primary KSIP sales ledger, Kano State Housing Ministry contract certificates, and official EFCC status update on the 2015 pensioners' petition.",
    ],
    verificationStatus: "Contested",
    workflowState: "Published",
    citations: [
      {
        sourceId: "src-dailytrust-housing-unoccupied",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "191 hectares, ₦45bn reported cost, vacancy and sub-letting inspection",
      },
      {
        sourceId: "src-vanguard-estates-2017",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "2017 Ganduje administration critique and ₦3.6bn unpaid contractor claim",
      },
      {
        sourceId: "src-pt-efcc-2021",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "2015 pension remittance petition (₦10bn; 1,579 units) and Oct 2021 EFCC questioning",
      },
      {
        sourceId: "src-punch-housing-2025",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "March 2025 revocation warning over unoccupied units",
      },
    ],
  },
  {
    id: "prj-foreign-scholarships",
    catalogId: "RMK-PRJ-2011-001",
    registerCatalogId: "RMK-B-CAT-02-01",
    alternativeNames: [
      "Kano State Foreign Scholarship Scheme (Master Programme across 14+ Countries)",
    ],
    recordType: "Programme",
    administrationCode: "ADMIN_B",
    title: "Kano State Postgraduate & Specialized Foreign Scholarship Programme",
    titleHa: "Shirin Tallafin Karatu a Kasashen Waje na Jihar Kano",
    shortSummary:
      "State-sponsored overseas university scholarship programme launched during 2011–2015 across multiple countries; widely cited as a flagship initiative while subject to major post-2015 disputes over arrears and continuity.",
    shortSummaryHa:
      "Shirin daukar nauyin daliban Jihar Kano zuwa karatu a kasashen waje tsakanin 2011 da 2015, wanda ya jawo muhawara kan basussuka da dorewa bayan 2015.",
    eraId: "era-07-second-governorship",
    administration: "Second Governorship (2011–2015)",
    sector: "Education",
    secondarySectors: ["Youth Development and Empowerment"],
    classificationRationale:
      "Primary purpose is overseas undergraduate, postgraduate, medical, aviation, and maritime higher-education sponsorship for Kano indigenes.",
    classification: "Overseas Human-Capital Sponsorship Programme",
    scope: "International",
    location: "Beneficiaries from Kano State studying across multiple host countries",
    lga: "Multiple Locations (Kano State)",
    state: "Kano State",
    lgas: [],
    isStatewide: true,
    coordinatesDisplay: "Not applicable (Statewide beneficiary cohort studying at partner overseas universities)",
    lifecycleStatus: "Completed",
    publicationStatus: "Published",
    sourcePageRef: 14,
    attribution: {
      sponsoringGovernment: "Government of Kano State",
      responsibleInstitution: "Kano State Scholarship Board / Office of the Governor",
      implementingAgency: "Kano State Scholarship Board & Partner Foreign Universities",
      fundingSource: "Government of Kano State Public Treasury",
      projectOwner: "Government of Kano State",
      contractor: null,
      officeholderRelationship:
        "Initiated as flagship human-capital policy during Governor Kwankwaso's second tenure; payment of inherited obligations and subsequent awards became sharply contested across the 2015–2023 and post-2023 administrations.",
    },
    chronology: {
      announcementDate: null,
      approvalDate: null,
      contractDate: null,
      commencementDate: {
        isoStart: "2011",
        isoEnd: "2015",
        displayEn: "2011–2015 Administration",
        precision: "range",
      },
      completionDate: null,
      commissioningDate: null,
      operationalVerificationDate: {
        isoStart: "2023-06-19",
        displayEn: "June 2023 (Revival announced by Abba Kabir Yusuf; disputed by Ganduje camp)",
        precision: "exact",
      },
    },
    financialRecords: [
      {
        id: "fin-schol-1",
        amount: 28000000,
        amountDisplay: "$28 million + over ₦6 billion (Alleged inherited arrears — successor administration claim)",
        currency: "USD",
        category: "Reported Arrears / Claimed Liability",
        financialYear: "2015",
        valueType: "Claimed / Contested",
        fundingSource: "Government of Kano State (claimed unpaid tuition & upkeep obligations)",
        sourceId: "src-pt-scholarships-2023",
        dateRecorded: "2023-06-19",
        verificationStatus: "Contested",
        notes:
          "Claimed in June 2023 by former Ganduje Commissioner Muhammad Garba as the unpaid foreign/local scholarship burden inherited from Kwankwaso in May 2015. Requires primary Kano State Treasury audit verification.",
      },
      {
        id: "fin-schol-2",
        amount: 650000,
        amountDisplay: "$650,000 (Alleged misappropriation investigated by Kano PCACC in March 2017)",
        currency: "USD",
        category: "Disbursement",
        financialYear: "2011–2015",
        valueType: "Claimed / Contested",
        fundingSource: "Kano State Foreign Health Scholarship Allocation (alleged)",
        sourceId: "src-punch-scholarship-2017",
        dateRecorded: "2017-03-08",
        verificationStatus: "Contested",
        notes:
          "Subject of March 2017 Kano PCACC detention of former Health Commissioner Dr. Abubakar Yusuf, who denied all allegations as politically motivated. Judicial outcome pending verification.",
      },
    ],
    lifecycleEvents: [
      {
        id: "lc-sch-1",
        projectId: "prj-foreign-scholarships",
        stage: "Commenced",
        eventDate: {
          isoStart: "2011",
          isoEnd: "2015",
          displayEn: "2011–2015",
          precision: "range",
        },
        description:
          "Kano State sponsored cohorts of indigenes for overseas university and postgraduate programmes (exact audited headcount and total state outlay pending primary Scholarship Board nominal rolls).",
        evidenceSourceIds: ["src-pt-scholarships-2023", "src-punch-scholarship-2017"],
        verificationStatus: "Partially Verified",
      },
      {
        id: "lc-sch-2",
        projectId: "prj-foreign-scholarships",
        stage: "Independently Evaluated",
        eventDate: {
          isoStart: "2022-11-19",
          isoEnd: "2023-06-19",
          displayEn: "November 2022 – June 2023",
          precision: "range",
        },
        description:
          "Independent reporting documented sharp political disputes over arrears and continuity; Dubawa separately rated Kwankwaso's claim of selling personal properties to sponsor 3,000 students as 'Insufficient evidence'.",
        evidenceSourceIds: ["src-dubawa-townhall-2022", "src-pt-scholarships-2023"],
        verificationStatus: "Contested",
      },
    ],
    narrative: {
      problemAddressed:
        "Shortage of specialized postgraduate, medical, aviation, engineering, and technical professionals among Kano State indigenes.",
      policyObjective:
        "Build Kano State's high-skill human capital through publicly financed overseas university scholarships.",
      projectDescription:
        "State-funded tuition, accommodation, travel, and upkeep sponsorship placing Kano indigenes in universities across multiple countries including India, Malaysia, Egypt, Cyprus, China, Turkey, Uganda, the United Kingdom, and France.",
      implementationHistory:
        "Expanded rapidly during 2011–2015. Following the 2015 transition, disputes emerged over unpaid university tuition arrears, stranded students, a 2017 Kano anti-graft commission probe into a $650,000 health-scholarship tranche, and whether domestic scholarship allowances had been halted during 2011–2015.",
      documentedOutcomes:
        "Produced overseas-trained Kano graduates across multiple disciplines, though an exact independently verified count of completed degrees and total audited fiscal cost is not yet in the public archive.",
      knownLimitations:
        "Lack of published audited Scholarship Board beneficiary registers and reconciled foreign-exchange disbursement ledgers; unresolved contested arrears figures.",
      postAdministrationContinuity:
        "Former Ganduje officials claimed to have settled over 80% of inherited arrears and sponsored additional cohorts (2015–2023), whereas Governor Abba Kabir Yusuf's NNPP administration announced a formal revival of foreign first-class postgraduate scholarships in June 2023.",
      presentDayStatus:
        "Policy framework revived in 2023 under the Abba Kabir Yusuf administration; historical 2011–2015 financial audit remains pending primary archival release.",
      presentDayStatusVerification: "Contested",
    },
    relatedEventIds: ["tml-2011-second-inauguration"],
    relatedDocumentIds: ["doc-scholarships-dispute-2023", "doc-dubawa-factcheck-2022"],
    relatedContestedIds: ["cnt-foreign-scholarships"],
    researchNotes: [
      "Obtain certified Kano State Scholarship Board 2011–2015 nominal rolls, foreign-university fee remittance receipts, and court disposition of the 2017 PCACC inquiry.",
    ],
    verificationStatus: "Contested",
    workflowState: "Published",
    citations: [
      {
        sourceId: "src-pt-scholarships-2023",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Competing official figures on arrears, continuity, and host countries",
      },
      {
        sourceId: "src-punch-scholarship-2017",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "2017 PCACC investigation into alleged $650,000 health-scholarship discrepancy",
      },
      {
        sourceId: "src-dubawa-townhall-2022",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Independent fact-check finding insufficient evidence for personal-property funding claim",
      },
    ],
  },
  {
    id: "prj-26-institutes",
    catalogId: "RMK-PRJ-2012-003",
    registerCatalogId: "RMK-B-CAT-04-01",
    alternativeNames: [
      "Kano State 26 Entrepreneurship and Specialised Training Institutes Programme (Parent Network)",
    ],
    recordType: "Programme",
    administrationCode: "ADMIN_B",
    title: "Twenty-Six Specialized Post-Secondary & Vocational Training Institutes",
    titleHa: "Cibiyoyin Koyon Sana'o'i da Kwarewa Guda 26 na Jihar Kano",
    shortSummary:
      "Network of 26 specialized vocational and post-secondary institutes launched across Kano LGAs during 2011–2015; independent Daily Trust field checks documented mixed operational continuity.",
    shortSummaryHa:
      "Cibiyoyi 26 na koyon fasaha da sana'o'i da aka kafa a kananan hukumomin Kano tsakanin 2011 da 2015; binciken jaridar Daily Trust ya nuna bambancin aikin su.",
    eraId: "era-07-second-governorship",
    administration: "Second Governorship (2011–2015)",
    sector: "Education",
    secondarySectors: ["Youth Development and Empowerment"],
    classificationRationale:
      "Primary purpose is post-secondary technical, vocational, and specialised institutional education; individual named institutes are additionally cataloged separately across their respective sectors.",
    classification: "Multi-Site Vocational & Technical Education Network",
    scope: "Kano State",
    location: "Distributed across LGAs including Kura, Kiru, Dambatta, Madobi, Gabasawa, Kumbotso, Bebeji, Gezawa, Dawakin Tofa, Tudun Wada",
    lga: "Multiple Locations (Kano State)",
    state: "Kano State",
    lgas: [],
    isStatewide: true,
    coordinatesDisplay: "Not documented in available sources (Multi-LGA network across Kano State)",
    lifecycleStatus: "Operational",
    publicationStatus: "Published",
    sourcePageRef: 16,
    attribution: {
      sponsoringGovernment: "Government of Kano State",
      responsibleInstitution: "Kano State Ministry of Higher Education / Relevant Sectoral Ministries",
      implementingAgency: "Government of Kano State",
      fundingSource: "Kano State Government Treasury (per-institute capital schedules pending)",
      projectOwner: "Government of Kano State",
      contractor: null,
      officeholderRelationship:
        "Established within approximately 3.5 years of Governor Kwankwaso's second tenure; operational continuity varied significantly before and after the May 2015 transition.",
    },
    chronology: {
      announcementDate: null,
      approvalDate: null,
      contractDate: null,
      commencementDate: {
        isoStart: "2011",
        isoEnd: "2014",
        displayEn: "2011–2014 (Launched over ~3.5 years of second tenure)",
        precision: "range",
      },
      completionDate: null,
      commissioningDate: null,
      operationalVerificationDate: {
        isoStart: "2016",
        displayEn: "Post-2015 field inspection by Daily Trust",
        precision: "approximate",
      },
    },
    financialRecords: [],
    lifecycleEvents: [
      {
        id: "lc-inst-1",
        projectId: "prj-26-institutes",
        stage: "Commenced",
        eventDate: {
          isoStart: "2011",
          isoEnd: "2014",
          displayEn: "2011–2014",
          precision: "range",
        },
        description:
          "Twenty-six specialized institutes established across Kano State, beginning with the Institute of Information Technology (Informatics Institute) in Kura LGA.",
        evidenceSourceIds: ["src-dailytrust-institutes"],
        verificationStatus: "Partially Verified",
      },
      {
        id: "lc-inst-2",
        projectId: "prj-26-institutes",
        stage: "Independently Evaluated",
        eventDate: {
          isoStart: "2016",
          displayEn: "Post-2015 Daily Trust field inspection",
          precision: "approximate",
        },
        description:
          "Independent field visits verified functioning institutions (School of Basic Studies Tudun-Wada, College of Nursing Madobi, Corporate Security Training Institute Gabasawa, Driving Institute Kumbotso, Informatics Institute Kura) while documenting that many other sites stood empty without equipment or staffing.",
        evidenceSourceIds: ["src-dailytrust-institutes"],
        verificationStatus: "Contested",
      },
    ],
    narrative: {
      problemAddressed:
        "High youth and women unemployment and shortage of practical vocational, agricultural, healthcare, and ICT skills across Kano's 44 LGAs.",
      policyObjective:
        "Establish specialized, sector-focused training institutes distributed across rural and semi-urban LGAs.",
      projectDescription:
        "Network of 26 specialized institutes including Informatics Institute Kura, Kano Reformatory Institute Kiru, College of Nursing & Midwifery Madobi, Driving Institute Kumbotso, Poultry & Farm Mechanization Institutes Dambatta, Corporate Security Training Institute Gabasawa, Entrepreneurship Development Institute Dawakin Tofa, School of Health Technology Bebeji, and Post-Basic Midwifery School Gezawa.",
      implementationHistory:
        "Launched rapidly within three and a half years (2011–2014). Independent reporting by Daily Trust noted that several facilities had not been equipped or staffed prior to May 2015, while others ceased operations after the 2015 administration change.",
      documentedOutcomes:
        "Core institutions such as Informatics Institute Kura, Driving Institute Kumbotso, College of Nursing Madobi, and School of Basic Studies Tudun-Wada sustained operations; a substantial share of the 26 sites became dormant.",
      knownLimitations:
        "Rapid launch outpaced staffing, equipment procurement, and multi-year recurrent budgeting; primary site-by-site capital cost and enrollment records are not yet archived.",
      postAdministrationContinuity:
        "Many dormant institutes remained unused during 2015–2023; beginning in 2023–2024, Governor Abba Kabir Yusuf's administration announced renovation and reopening initiatives across Kiru and other institutes.",
      presentDayStatus:
        "Mixed operational status across the 26 sites; per-institute 2024–2026 operational verification remains ongoing.",
      presentDayStatusVerification: "Contested",
    },
    relatedEventIds: ["tml-2011-second-inauguration"],
    relatedDocumentIds: ["doc-dailytrust-institutes"],
    relatedContestedIds: ["cnt-26-institutes"],
    researchNotes: [
      "Create individual LGA-level sub-records for all 26 institutes once official Kano State Ministry of Higher Education asset registers are obtained.",
    ],
    verificationStatus: "Contested",
    workflowState: "Published",
    citations: [
      {
        sourceId: "src-dailytrust-institutes",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Complete institutional roster and on-site operational vs. abandoned assessment",
      },
    ],
  },
  {
    id: "prj-kiru-reformatory",
    catalogId: "RMK-PRJ-2013-002",
    registerCatalogId: "RMK-B-CAT-04-14",
    recordType: "Individual Project",
    administrationCode: "ADMIN_B",
    title: "Kano State Reformatory Institute, Kiru",
    titleHa: "Cibiyar Gyaran Halayya ta Jihar Kano, Kiru",
    shortSummary:
      "Youth rehabilitation and drug-dependency reformatory facility established in Kiru LGA during the 2011–2015 governorship; dormant during 2015–2023 and renovated after 2023.",
    shortSummaryHa:
      "Cibiyar gyaran halayya da tarbiyyar matasa da aka kafa a Karamar Hukumar Kiru tsakanin 2011 da 2015.",
    eraId: "era-07-second-governorship",
    administration: "Second Governorship (2011–2015)",
    sector: "Social Welfare and Poverty Reduction",
    secondarySectors: ["Education", "Youth Development and Empowerment"],
    classificationRationale:
      "Primary purpose is social rehabilitation, substance-abuse recovery, and reintegration of vulnerable youth in Kiru LGA.",
    classification: "State Rehabilitation & Youth Reintegration Facility",
    scope: "Kano State",
    location: "Kiru Town, Kiru LGA",
    lga: "Kiru",
    state: "Kano State",
    lgas: ["Kiru"],
    isStatewide: false,
    coordinatesDisplay: "Not documented in available sources (Kiru town, Kiru LGA)",
    lifecycleStatus: "Rehabilitated",
    publicationStatus: "Published",
    sourcePageRef: 17,
    attribution: {
      sponsoringGovernment: "Government of Kano State",
      responsibleInstitution: "Government of Kano State (Social Welfare / Reformatory Board)",
      implementingAgency: "Government of Kano State",
      fundingSource: "Kano State Government Treasury (primary cost vouchers pending)",
      projectOwner: "Government of Kano State",
      contractor: null,
      officeholderRelationship:
        "Established as one of the 26 specialized state institutes during Governor Kwankwaso's second tenure; subsequently renovated under Governor Abba Kabir Yusuf after a period of non-operation.",
    },
    chronology: {
      announcementDate: null,
      approvalDate: null,
      contractDate: null,
      commencementDate: {
        isoStart: "2011",
        isoEnd: "2015",
        displayEn: "2011–2015 Administration",
        precision: "range",
      },
      completionDate: null,
      commissioningDate: null,
      operationalVerificationDate: {
        isoStart: "2016",
        displayEn: "Documented dormant post-2015 (Daily Trust); renovation reported 2024",
        precision: "approximate",
      },
    },
    financialRecords: [],
    lifecycleEvents: [
      {
        id: "lc-kiru-1",
        projectId: "prj-kiru-reformatory",
        stage: "Commenced",
        eventDate: {
          isoStart: "2011",
          isoEnd: "2015",
          displayEn: "2011–2015",
          precision: "range",
        },
        description:
          "Established in Kiru LGA as part of Kano State's specialized institutes programme targeting youth substance-abuse rehabilitation and reintegration.",
        evidenceSourceIds: ["src-dailytrust-institutes"],
        verificationStatus: "Partially Verified",
      },
      {
        id: "lc-kiru-2",
        projectId: "prj-kiru-reformatory",
        stage: "Independently Evaluated",
        eventDate: {
          isoStart: "2016",
          displayEn: "Post-2015 inspection",
          precision: "approximate",
        },
        description:
          "Identified in Daily Trust's field assessment of the 26 institutes as requiring operational continuity; subsequent 2023–2024 state reports documented post-2015 abandonment followed by renovation.",
        evidenceSourceIds: ["src-dailytrust-institutes"],
        verificationStatus: "Pending Primary Source Verification",
      },
    ],
    narrative: {
      problemAddressed:
        "Rising youth substance abuse and lack of structured state rehabilitation and vocational reintegration centers in Kano State.",
      policyObjective:
        "Provide institutional drug rehabilitation, counseling, and vocational training for affected youth.",
      projectDescription:
        "Dedicated residential reformatory and rehabilitation center located in Kiru LGA.",
      implementationHistory:
        "Constructed during 2011–2015 as part of the 26-institute expansion; experienced prolonged dormancy during 2015–2023 before undergoing renovation following the May 2023 change in administration.",
      documentedOutcomes:
        "Facility infrastructure established in Kiru LGA; verified historical beneficiary intake and rehabilitation completion rates await primary institutional records.",
      knownLimitations:
        "Primary capital cost, staffing rosters, and independently evaluated rehabilitation outcomes are not yet archived.",
      postAdministrationContinuity:
        "Dormant for much of 2015–2023; targeted for renovation and reopening under Governor Abba Kabir Yusuf after May 2023.",
      presentDayStatus:
        "Renovation reported in 2024; current active enrollment figures await independent verification.",
      presentDayStatusVerification: "Pending Primary Source Verification",
    },
    relatedEventIds: ["tml-2011-second-inauguration"],
    relatedDocumentIds: ["doc-dailytrust-institutes"],
    relatedContestedIds: ["cnt-26-institutes"],
    researchNotes: [
      "Acquire official Kano State Reformatory Institute enabling statute and annual intake statistics.",
    ],
    verificationStatus: "Pending Primary Source Verification",
    workflowState: "Published",
    citations: [
      {
        sourceId: "src-dailytrust-institutes",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Inclusion of Kano Reformatory Institute Kiru among the 26 institutes",
      },
    ],
  },
  {
    id: "prj-free-education",
    catalogId: "RMK-PRJ-2013-003",
    registerCatalogId: "RMK-B-CAT-03-03",
    alternativeNames: [
      "Statewide Free Public Education Policy Declaration (Basic through State Tertiary Access)",
    ],
    recordType: "Policy / Institutional Activity",
    administrationCode: "ADMIN_B",
    title: "Kano State Free and Compulsory Education Policy (2013–2015)",
    titleHa: "Tsarin Ilimi Kyauta kuma Dole a Makarantun Gwamnatin Jihar Kano",
    shortSummary:
      "Policy abolishing tuition in Kano State-owned schools declared in December 2013 and funded in the 2014 budget session through May 2015 — independently distinguished by Dubawa from broader eight-year claims.",
    shortSummaryHa:
      "Tsarin bayar da ilimi kyauta a makarantun gwamnatin Jihar Kano da aka sanar a Disamba 2013 aka kuma aiwatar a kasafin 2014 zuwa Mayu 2015.",
    eraId: "era-07-second-governorship",
    administration: "Second Governorship (2011–2015)",
    sector: "Education",
    secondarySectors: ["Social Welfare and Poverty Reduction"],
    classificationRationale:
      "Primary purpose is public education tuition-fee waiver policy across state primary, secondary, and state-owned tertiary schools.",
    classification: "Public Education Fee-Abolition Policy",
    scope: "Kano State",
    location: "Statewide across Kano State public schools",
    lga: "Multiple Locations (Kano State)",
    state: "Kano State",
    lgas: [],
    isStatewide: true,
    coordinatesDisplay: "Not applicable (Statewide public education policy across all 44 LGAs)",
    lifecycleStatus: "Completed",
    publicationStatus: "Published",
    sourcePageRef: 15,
    attribution: {
      sponsoringGovernment: "Government of Kano State",
      responsibleInstitution: "Kano State Ministry of Education & State Universal Basic Education Board",
      implementingAgency: "Kano State Ministry of Education",
      fundingSource: "Kano State 2014 & 2015 Approved Budgets",
      projectOwner: "Government of Kano State",
      contractor: null,
      officeholderRelationship:
        "Declared by Governor Rabiu Musa Kwankwaso in December 2013 and implemented during the final 17 months of his second tenure (2014 budget session – May 2015).",
    },
    chronology: {
      announcementDate: {
        isoStart: "2013-12",
        displayEn: "December 2013",
        precision: "month_year",
      },
      approvalDate: {
        isoStart: "2014",
        displayEn: "2014 Kano State Budget Session",
        precision: "year",
      },
      contractDate: null,
      commencementDate: {
        isoStart: "2014",
        displayEn: "2014 Academic/Budget Session",
        precision: "year",
      },
      completionDate: {
        isoStart: "2015-05",
        displayEn: "May 2015 (End of administration)",
        precision: "month_year",
      },
      commissioningDate: null,
      operationalVerificationDate: {
        isoStart: "2026-10-26",
        displayEn: "26 October 2026 (Dubawa archival budget verification)",
        precision: "exact",
      },
    },
    financialRecords: [],
    lifecycleEvents: [
      {
        id: "lc-fe-1",
        projectId: "prj-free-education",
        stage: "Announced",
        eventDate: {
          isoStart: "2013-12",
          displayEn: "December 2013",
          precision: "month_year",
        },
        description:
          "Governor Kwankwaso formally declared free and compulsory education in state-owned schools.",
        evidenceSourceIds: ["src-dubawa-education-2026"],
        verificationStatus: "Partially Verified",
      },
      {
        id: "lc-fe-2",
        projectId: "prj-free-education",
        stage: "Operational",
        eventDate: {
          isoStart: "2014",
          isoEnd: "2015-05",
          displayEn: "2014 Budget Session – May 2015",
          precision: "range",
        },
        description:
          "Fee-free education operated in state-owned institutions from the 2014 budget session until May 2015.",
        evidenceSourceIds: ["src-dubawa-education-2026"],
        verificationStatus: "Partially Verified",
      },
      {
        id: "lc-fe-3",
        projectId: "prj-free-education",
        stage: "Independently Evaluated",
        eventDate: {
          isoStart: "2026-10-26",
          displayEn: "26 October 2026 (Dubawa Fact-Check)",
          precision: "exact",
        },
        description:
          "Dubawa verified the December 2013–May 2015 policy window and rated retrospective claims that free education from primary to university operated across all eight years (1999–2003 and 2011–2015) as 'Misleading'.",
        evidenceSourceIds: ["src-dubawa-education-2026"],
        verificationStatus: "Contested",
      },
    ],
    narrative: {
      problemAddressed:
        "Financial barriers limiting primary, secondary, and state tertiary school enrollment in Kano State.",
      policyObjective:
        "Eliminate direct school fees in Kano State-owned educational institutions to boost enrollment and retention.",
      projectDescription:
        "Statewide fee-abolition policy covering Kano State-owned public schools introduced in the final period of the 2011–2015 tenure (distinct from earlier primary-school feeding initiatives).",
      implementationHistory:
        "Formally announced in December 2013 and incorporated into the 2014 fiscal budget through May 2015.",
      documentedOutcomes:
        "Implemented across state-owned schools in 2014–2015; verified statewide enrollment change statistics require primary Kano State Ministry of Education EMIS datasets.",
      knownLimitations:
        "Policy duration (~17 months) has frequently been overstated in later political discourse as spanning all eight years of both governorships.",
      postAdministrationContinuity:
        "Subsequent Kano administrations adopted separate free basic-education declarations with varying funding and implementation records.",
      presentDayStatus:
        "Historical tenure policy superseded by subsequent administrations' education policies; primary 2014 budget line-items awaiting direct archival PDF ingestion.",
      presentDayStatusVerification: "Partially Verified",
    },
    relatedEventIds: ["tml-2013-free-education-apc"],
    relatedDocumentIds: ["doc-dubawa-factcheck-2026"],
    relatedContestedIds: ["cnt-free-education-debt"],
    researchNotes: [
      "Acquire Kano State 2014 Approved Budget Education chapter and 2013–2015 SUBEB enrollment censuses.",
    ],
    verificationStatus: "Partially Verified",
    workflowState: "Published",
    citations: [
      {
        sourceId: "src-dubawa-education-2026",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "December 2013 declaration, 2014 budget execution, and independent fact-check verdict",
      },
    ],
  },
  {
    id: "prj-37-microfinance-banks",
    catalogId: "RMK-PRJ-2013-004",
    registerCatalogId: "RMK-B-CAT-15-01",
    alternativeNames: [
      "Establishment of 37 Community / LGA Microfinance Banks Across Kano State",
    ],
    recordType: "Individual Project",
    administrationCode: "ADMIN_B",
    title: "Registration of 37 Kano Microfinance Banks (MFBs)",
    titleHa: "Kafa Bankunan Kanana da Matsakaitan Sana'o'i (MFB) Guda 37 a Kano",
    shortSummary:
      "State-facilitated registration of 37 microfinance banks across Kano LGAs during the 2011–2015 governorship to expand grassroots financial inclusion; core fact independently verified by CDD Election War Room.",
    shortSummaryHa:
      "Kafa bankunan kananan bashi guda 37 a Jihar Kano don habaka hada-hadar kudi; cibiyar CDD ta tabbatar da wannan ikirari.",
    eraId: "era-07-second-governorship",
    administration: "Second Governorship (2011–2015)",
    sector: "Markets and Commerce",
    secondarySectors: ["Community Development"],
    classificationRationale:
      "Primary purpose is grassroots commercial credit, SME banking, and local financial inclusion across 37 LGAs (also preserving cross-category link from Local Government Development B-CAT-20).",
    classification: "Sub-National Financial Inclusion Initiative",
    scope: "Kano State",
    location: "Local Government Areas across Kano State",
    lga: "Multiple Locations (Kano State)",
    state: "Kano State",
    lgas: [],
    isStatewide: true,
    coordinatesDisplay: "Not documented in available sources (37 LGA community banking branches across Kano State)",
    lifecycleStatus: "Operational",
    publicationStatus: "Published",
    sourcePageRef: 23,
    attribution: {
      sponsoringGovernment: "Government of Kano State",
      responsibleInstitution: "Kano State Government / Central Bank of Nigeria (Licensing Regulator)",
      implementingAgency: "Kano State Ministry of Finance / Local Government Councils",
      fundingSource: "Kano State & LGA equity capitalization (exact audited share capital pending)",
      projectOwner: "LGA / State-backed Microfinance Banking Entities",
      contractor: null,
      officeholderRelationship:
        "Initiated during Governor Kwankwaso's second tenure; regulatory licensing exercised independently by the Central Bank of Nigeria (CBN).",
    },
    chronology: {
      announcementDate: null,
      approvalDate: null,
      contractDate: null,
      commencementDate: {
        isoStart: "2011",
        isoEnd: "2015",
        displayEn: "2011–2015 Administration",
        precision: "range",
      },
      completionDate: null,
      commissioningDate: null,
      operationalVerificationDate: {
        isoStart: "2023-04-11",
        displayEn: "11 April 2023 (CDD Fact-Check confirmation of registration)",
        precision: "exact",
      },
    },
    financialRecords: [],
    lifecycleEvents: [
      {
        id: "lc-mfb-1",
        projectId: "prj-37-microfinance-banks",
        stage: "Approved",
        eventDate: {
          isoStart: "2011",
          isoEnd: "2015",
          displayEn: "2011–2015",
          precision: "range",
        },
        description:
          "Kwankwaso-led Kano State administration established/registered 37 microfinance banks to support local e-payment and credit access.",
        evidenceSourceIds: ["src-cdd-factcheck-2023"],
        verificationStatus: "Partially Verified",
      },
      {
        id: "lc-mfb-2",
        projectId: "prj-37-microfinance-banks",
        stage: "Independently Evaluated",
        eventDate: {
          isoStart: "2023-04-11",
          displayEn: "11 April 2023 (CDD Election War Room)",
          precision: "exact",
        },
        description:
          "Centre for Democracy and Development (CDD) Election War Room rated the claim that the Kwankwaso administration registered 37 microfinance banks in Kano as TRUE.",
        evidenceSourceIds: ["src-cdd-factcheck-2023"],
        verificationStatus: "Partially Verified",
      },
    ],
    narrative: {
      problemAddressed:
        "Limited rural banking coverage and low formal e-payment infrastructure across Kano's 44 LGAs.",
      policyObjective:
        "Establish community-level microfinance institutions to facilitate e-payments, salaries, and small-enterprise credit.",
      projectDescription:
        "State-backed registration of 37 unit microfinance banks distributed across Kano Local Government Areas.",
      implementationHistory:
        "Registered during the 2011–2015 governorship; individual CBN license numbers and exact LGA rollout dates remain queued for primary Central Bank registry retrieval.",
      documentedOutcomes:
        "Registration of 37 microfinance banks independently corroborated by CDD in 2023.",
      knownLimitations:
        "Current solvency, active CBN license retention, loan-repayment performance, and capitalization audits across all 37 institutions have not yet been independently evaluated in this archive.",
      postAdministrationContinuity:
        "Post-2015 operational survival of individual LGA MFBs requires current Central Bank of Nigeria / NDIC status verification.",
      presentDayStatus:
        "Current operational & regulatory status across all 37 individual banks is not yet verified.",
      presentDayStatusVerification: "Pending Primary Source Verification",
    },
    relatedEventIds: ["tml-2011-second-inauguration"],
    relatedDocumentIds: ["doc-cdd-factcheck-2023"],
    relatedContestedIds: [],
    researchNotes: [
      "Retrieve Central Bank of Nigeria (CBN) list of licensed Kano Microfinance Banks and NDIC active-status records for all 37 entities.",
    ],
    verificationStatus: "Partially Verified",
    workflowState: "Published",
    citations: [
      {
        sourceId: "src-cdd-factcheck-2023",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Independent confirmation that 37 microfinance banks were registered under the Kwankwaso administration",
      },
    ],
  },
  {
    id: "prj-law-school-bagauda",
    catalogId: "RMK-PRJ-2001-002",
    registerCatalogId: null,
    alternativeNames: [
      "Nigerian Law School Kano Campus (Bagauda) Facility Support",
    ],
    recordType: "Individual Project",
    administrationCode: "ADMIN_A",
    title: "Nigerian Law School — Kano Campus (Bagauda) Facility Support",
    titleHa: "Goyon Bayan Ginin Makarantar Koyon Aikin Lauya ta Najeriya (Reshen Bagauda, Kano)",
    shortSummary:
      "Federal Council of Legal Education campus opened at Bagauda (Bebeji LGA) in 2001 on facilities associated with Kano State Government support during Kwankwaso's first tenure; exact deed of transfer pending primary verification.",
    shortSummaryHa:
      "Reshen Makarantar Koyon Aikin Lauya ta Najeriya a Bagauda (Karamar Hukumar Bebeji) da aka bude a 2001; ainihin takardar mika gini na jiran tabbaci.",
    eraId: "era-04-first-governorship",
    administration: "First Governorship (1999–2003)",
    sector: "Education",
    secondarySectors: ["Public Administration and Government Institutions"],
    classificationRationale:
      "Primary purpose is professional tertiary education infrastructure support enabling the federal Nigerian Law School campus at Bagauda, Bebeji LGA.",
    classification: "Federal-State Intergovernmental Institutional Hosting",
    scope: "Federal / National",
    location: "Bagauda, Bebeji LGA",
    lga: "Bebeji",
    state: "Kano State",
    lgas: ["Bebeji"],
    isStatewide: false,
    coordinatesDisplay: "Not documented in available sources (Bagauda, Bebeji LGA, Kano State)",
    lifecycleStatus: "Operational",
    publicationStatus: "Published",
    sourcePageRef: null,
    attribution: {
      sponsoringGovernment: "Federal Government of Nigeria (with Kano State Government host-facility support)",
      responsibleInstitution: "Council of Legal Education (Nigerian Law School)",
      implementingAgency: "Council of Legal Education / Federal Ministry of Justice",
      fundingSource: "Federal Government of Nigeria (operational funding); Kano State property allocation reported in secondary sources",
      projectOwner: "Federal Government of Nigeria (Council of Legal Education)",
      contractor: null,
      officeholderRelationship:
        "STRICT ATTRIBUTION DISTINCTION: The Nigerian Law School Kano Campus is a federal institution owned and operated by the Council of Legal Education. Secondary profiles credit the 1999–2003 Kano State Government with providing/transferring the Bagauda property that facilitated campus establishment in 2001; primary handover instruments remain pending verification.",
      attributionUncertaintyNote:
        "Must NOT be attributed as a solely Kano State-owned project; exact scope of Kano State's property transfer versus Federal capital spending awaits Council of Legal Education archival verification.",
    },
    chronology: {
      announcementDate: null,
      approvalDate: null,
      contractDate: null,
      commencementDate: {
        isoStart: "2001",
        displayEn: "2001 (Campus establishment widely cited; note one secondary wiki typo states 2021)",
        precision: "year",
        uncertaintyNote: "Multiple Nigerian legal-education directories confirm 2001 establishment; official Council of Legal Education gazette required.",
      },
      completionDate: null,
      commissioningDate: null,
      operationalVerificationDate: {
        isoStart: "2025",
        displayEn: "2025 (Active Nigerian Law School campus)",
        precision: "year",
      },
    },
    financialRecords: [],
    lifecycleEvents: [
      {
        id: "lc-nls-1",
        projectId: "prj-law-school-bagauda",
        stage: "Operational",
        eventDate: {
          isoStart: "2001",
          displayEn: "2001 – Present",
          precision: "year",
        },
        description:
          "Nigerian Law School Kano Campus at Bagauda trains Bar Part II candidates serving Nigeria's North-West zone and nationwide.",
        evidenceSourceIds: ["src-wikipedia-rmk"],
        verificationStatus: "Pending Primary Source Verification",
      },
    ],
    narrative: {
      problemAddressed:
        "Overcrowding at the centralized Abuja (Bwari) and Lagos Nigerian Law School campuses prior to 2001 decentralization.",
      policyObjective:
        "Support federal decentralization of professional legal education by hosting a North-West campus in Kano State.",
      projectDescription:
        "Professional vocational bar-training campus operated by the Federal Council of Legal Education at Bagauda in Bebeji LGA.",
      implementationHistory:
        "Opened in 2001 as part of the federal multi-campus expansion (alongside Enugu and Lagos); primary documentation detailing the Kano State Government's exact property transfer terms remains on the acquisition backlog.",
      documentedOutcomes:
        "Long-standing operational federal Law School campus training thousands of Nigerian legal practitioners.",
      knownLimitations:
        "Primary Federal-State Memorandum of Understanding and property handover deed have not yet been archived.",
      postAdministrationContinuity:
        "Operated continuously by the Federal Council of Legal Education regardless of state political transitions.",
      presentDayStatus:
        "Active operational campus of the Nigerian Law School in Bagauda, Kano State.",
      presentDayStatusVerification: "Pending Primary Source Verification",
    },
    relatedEventIds: ["tml-1999-first-inauguration"],
    relatedDocumentIds: [],
    relatedContestedIds: [],
    researchNotes: [
      "Request official establishment date and Kano State facility-transfer records from the Council of Legal Education, Bwari, Abuja.",
    ],
    verificationStatus: "Pending Primary Source Verification",
    workflowState: "Published",
    citations: [
      {
        sourceId: "src-wikipedia-rmk",
        directlySupportsClaim: false,
        isIndependent: false,
        claimScope: "Contextual lead only; primary Council of Legal Education record required before upgrade",
      },
    ],
  },
  {
    id: "prj-mod-oversight",
    catalogId: "RMK-PRJ-2003-001",
    registerCatalogId: null,
    recordType: "Policy / Institutional Activity",
    administrationCode: "FEDERAL_MOD",
    title: "Civilian Administrative Oversight of the Federal Ministry of Defence (2003–2007)",
    titleHa: "Gudanar da Ma'aikatar Tsaro ta Tarayya a Karkashin Farar Hula (2003–2007)",
    shortSummary:
      "Placeholder institutional programme record documenting Kwankwaso's 2003–2007 civilian tenure as Federal Minister of Defence pending acquisition of primary Defence Ministry annual reports and appropriation acts.",
    shortSummaryHa:
      "Bayanin rikon kwarya kan aikin Ma'aikatar Tsaro ta Tarayya (2003–2007) har sai an samu ainihin rahotannin ma'aikatar.",
    eraId: "era-05-minister-of-defence",
    administration: "Ministry of Defence (2003–2007)",
    sector: "Security and Public Safety",
    secondarySectors: ["Public Administration and Government Institutions"],
    classificationRationale:
      "Primary purpose is national defence administration, civil-military governance, and peacekeeping coordination at the Federal Ministry of Defence (2003–2007).",
    classification: "Federal Ministerial Administration Record (Research Placeholder)",
    scope: "Federal / National",
    location: "Ship House, Abuja, Federal Capital Territory",
    lga: "Federal / National",
    state: "Federal Republic of Nigeria",
    lgas: [],
    isStatewide: false,
    coordinatesDisplay: "Not applicable (Federal Ministry of Defence, Ship House, Abuja)",
    lifecycleStatus: "Completed",
    publicationStatus: "Published",
    sourcePageRef: null,
    attribution: {
      sponsoringGovernment: "Federal Government of Nigeria (President Olusegun Obasanjo Administration)",
      responsibleInstitution: "Federal Ministry of Defence",
      implementingAgency: "Federal Ministry of Defence & Defence Headquarters",
      fundingSource: "Federal Appropriation Acts (2003–2007) — primary budget figures pending",
      projectOwner: "Federal Republic of Nigeria",
      contractor: null,
      officeholderRelationship:
        "Served as Honourable Minister of Defence (July 2003 – 2007) under Commander-in-Chief President Olusegun Obasanjo alongside Ministers of State Roland Oritsejafor and Thomas Aguiyi-Ironsi.",
      attributionUncertaintyNote:
        "Major national defence decisions during 2003–2007 involved the Presidency, National Security Council, Service Chiefs, and National Assembly. No individual procurement or operational programme is attributed personally until primary Ministry of Defence archives are examined.",
    },
    chronology: {
      announcementDate: null,
      approvalDate: null,
      contractDate: null,
      commencementDate: {
        isoStart: "2003-07",
        displayEn: "July 2003",
        precision: "month_year",
      },
      completionDate: {
        isoStart: "2007-05",
        displayEn: "2007 (Exact resignation/departure date under review)",
        precision: "month_year",
      },
      commissioningDate: null,
      operationalVerificationDate: null,
    },
    financialRecords: [],
    lifecycleEvents: [
      {
        id: "lc-mod-1",
        projectId: "prj-mod-oversight",
        stage: "Commenced",
        eventDate: {
          isoStart: "2003-07",
          displayEn: "July 2003",
          precision: "month_year",
        },
        description:
          "Assumed office as the Fourth Republic's first Minister of Defence without prior military background, succeeding retired Gen. Theophilus Danjuma.",
        evidenceSourceIds: ["src-sun-2018-senate", "src-wikipedia-rmk"],
        verificationStatus: "Pending Primary Source Verification",
      },
    ],
    narrative: {
      problemAddressed:
        "Consolidation of democratic civilian administrative oversight over the Nigerian Armed Forces in the early Fourth Republic alongside internal security challenges.",
      policyObjective:
        "Administer federal defence policy, armed forces welfare, and civil-military governance within President Obasanjo's second cabinet.",
      projectDescription:
        "Research-led institutional record tracking civilian ministerial administration of the Federal Ministry of Defence (2003–2007). Specific defence programmes, barracks rehabilitation, peacekeeping logistics, and procurement contracts are intentionally withheld pending primary documentary verification.",
      implementationHistory:
        "Tenure spanned July 2003 until 2007; detailed programmatic milestones await retrieval of Federal Ministry of Defence Annual Reports and National Assembly Defence Committee oversight reports.",
      documentedOutcomes:
        "Tenure represented a notable milestone in civilian defence leadership; substantive programmatic outcomes remain unverified pending primary federal records.",
      knownLimitations:
        "Primary Federal Gazette appointment/resignation instruments, defence appropriation ledgers, and independent defence-sector performance audits are not yet in the archive.",
      postAdministrationContinuity:
        "Succeeded as Minister of Defence by Yayale Ahmed under President Umaru Musa Yar'Adua in July 2007.",
      presentDayStatus:
        "Historical federal ministerial tenure concluded in 2007.",
      presentDayStatusVerification: "Pending Primary Source Verification",
    },
    relatedEventIds: ["tml-2003-defence-minister"],
    relatedDocumentIds: [],
    relatedContestedIds: [],
    researchNotes: [
      "HIGH PRIORITY BACKLOG: Obtain Federal Ministry of Defence 2003–2007 Annual Reports, Federal Gazettes, and Senate Defence Committee records before adding individual defence projects.",
    ],
    verificationStatus: "Pending Primary Source Verification",
    workflowState: "Published",
    citations: [
      {
        sourceId: "src-sun-2018-senate",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Appointment as Minister of Defence in July 2003 under President Obasanjo",
      },
      {
        sourceId: "src-wikipedia-rmk",
        directlySupportsClaim: true,
        isIndependent: false,
        claimScope: "Contextual corroboration of tenure and ministerial succession",
      },
    ],
  },
];
