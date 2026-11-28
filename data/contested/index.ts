import type { ContestedRecord } from "@/types/archive";

/**
 * Contested Historical Records & Competing Accounts (Section 4.4 & Module 03)
 *
 * Preserves institutional, legal, political, and evidentiary disagreements
 * transparently rather than silently selecting a preferred narrative.
 */
export const CONTESTED_RECORDS: ContestedRecord[] = [
  {
    id: "cnt-sharia-2000",
    catalogId: "RMK-CNT-001",
    title: "Introduction and Implementation of Sharia Legal Code in Kano State (2000)",
    titleHa: "Aiwatar da Tsarin Shari'a a Jihar Kano (2000)",
    eraIds: ["era-04-first-governorship"],
    relatedProjectIds: [],
    relatedEventIds: ["tml-2000-sharia-enactment"],
    disputedDetail:
      "Motivation, degree of executive enthusiasm, constitutional implications, and social impact of adopting the 2000 Sharia Penal Code Law in Kano State.",
    eventSummary:
      "On 21 June 2000 Governor Rabiu Kwankwaso publicly declared the adoption of Sharia in Kano State, and on 28 November 2000 signed the Sharia Penal Code Bill into law alongside the Sharia Courts Law 2000, joining twelve northern Nigerian states that expanded Sharia jurisdiction in 1999–2000.",
    eventSummaryHa:
      "A ranar 21 ga Yuni 2000 Gwamna Kwankwaso ya sanar da aiwatar da Shari'a a Jihar Kano, kuma ya rattaba hannu kan dokar a ranar 28 ga Nuwamba 2000.",
    officialOrLegalRecord:
      "Kano State enacted the Sharia Penal Code Law 2000, Sharia Courts Law 2000, and Criminal Procedure Code (Amendment) Law 2000, stipulating that Sharia Court criminal jurisdiction applied to persons professing Islam or voluntarily consenting (s. 3). At the June 2000 declaration, Kwankwaso publicly cautioned against vigilante enforcement or intimidation of non-Muslims. Official Kano State Gazette copies remain queued for direct ingestion.",
    independentEvidence:
      "Academic research in the EISA Journal of African Elections (2012) notes that 1999–2000 Sharia expansion across twelve northern states intensified federal-state constitutional debate and communal tensions in cities including Kano, Kaduna, and Jos. Contemporary 2000 reporting (Weekly Trust, BBC News) documented intense grassroots and clerical pressure preceding the declaration.",
    alternativeAccounts:
      "Two sharply diverging criticisms exist in the public record: (1) Segments of the Kano religious establishment and political rivals criticized Kwankwaso's administration between 2000 and 2003 as reluctant and lukewarm in Sharia enforcement, a factor cited in his 2003 defeat to Ibrahim Shekarau; (2) Human-rights critics and international commentators (including 2025 U.S. congressional criticism) have criticized Kwankwaso's formal assent to Sharia criminal statutes over religious-freedom and blasphemy-penalty concerns.",
    editorialAssessment:
      "Preserved as Contested. The statutory sequence (June 2000 declaration; November 2000 assent) is documented in secondary legal and press records, while primary Kano State Gazette texts and House of Assembly Hansard debates are required for full primary-source verification.",
    archivalStatus: "Contested",
    workflowState: "Published",
    lastReviewedDate: "2026-11-28",
    citations: [
      {
        sourceId: "src-eisa-2012",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Academic context on 1999–2000 northern Sharia adoption and communal/constitutional debate",
      },
      {
        sourceId: "src-gamji-sharia-kano",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Statutory provisions and June/November 2000 enactment chronology",
      },
    ],
  },
  {
    id: "cnt-badamasi-white-paper",
    catalogId: "RMK-CNT-002",
    title: "2004 Justice Ahmed Badamasi Commission of Inquiry & Government White Paper",
    titleHa: "Kwamitin Bincike na Mai Shari'a Ahmed Badamasi na 2004",
    eraIds: ["era-04-first-governorship", "era-05-minister-of-defence"],
    relatedProjectIds: [],
    relatedEventIds: ["tml-2004-badamasi-commission"],
    disputedDetail:
      "Evidentiary basis, administrative findings, and political vs. legal validity of the 2004 Kano State Government White Paper indictment that barred Kwankwaso's 2007 gubernatorial bid.",
    eventSummary:
      "In March 2004, the succeeding Kano State administration inaugurated a six-member Judicial Commission of Inquiry chaired by Hon. Justice Ahmed Badamasi to investigate the 1999–2003 Kwankwaso administration, culminating in a November 2004 Government White Paper indictment.",
    officialOrLegalRecord:
      "Secondary records confirm the commission was sworn in on 9 March 2004 and issued findings accepted in a November 2004 Kano State Government White Paper, which was subsequently invoked in 2007 to disqualify/substitute Kwankwaso as PDP gubernatorial candidate. Certified copies of the Commission Report, White Paper, and any subsequent judicial orders setting aside or reviewing the White Paper prior to Kwankwaso's 2011 clearance have NOT yet been ingested.",
    independentEvidence:
      "Independent election coverage confirms Kwankwaso did not appear on the 2007 Kano governorship ballot due to the White Paper restriction, yet was legally cleared to contest and win the 2011 Kano State gubernatorial election.",
    alternativeAccounts:
      "Supporters of the succeeding Shekarau administration portrayed the commission as a necessary financial accountability mechanism; Kwankwaso's political camp characterized the White Paper as a partisan instrument deployed to neutralize an electoral rival ahead of 2007.",
    editorialAssessment:
      "Preserved as Contested and marked high-priority on the Research Backlog. Neither the merits of the underlying 1999–2003 contract allegations nor the judicial status of the White Paper can be adjudicated by the archive without primary certified commission and court records.",
    archivalStatus: "Contested",
    workflowState: "Published",
    lastReviewedDate: "2026-11-28",
    citations: [
      {
        sourceId: "src-wikipedia-rmk",
        directlySupportsClaim: true,
        isIndependent: false,
        claimScope: "9 March 2004 swearing-in of Badamasi Commission and 2007 candidacy bar",
      },
    ],
  },
  {
    id: "cnt-foreign-scholarships",
    catalogId: "RMK-CNT-003",
    title: "Kano State Foreign Scholarship Programme: Expenditure, Arrears, and Post-2015 Continuity",
    titleHa: "Shirin Tallafin Karatu na Kasashen Waje: Kudade, Basussuka da Ci Gaba",
    eraIds: ["era-07-second-governorship", "era-09-post-office"],
    relatedProjectIds: ["prj-foreign-scholarships"],
    relatedEventIds: ["tml-2011-second-inauguration"],
    disputedDetail:
      "Total beneficiary counts, unpaid tuition liabilities inherited in May 2015, alleged misappropriation ($650,000 PCACC inquiry), and whether the programme was halted or continued during 2015–2023.",
    eventSummary:
      "Between 2011 and 2015, the Kano State Government sponsored thousands of Kano indigenes for undergraduate and postgraduate studies abroad across multiple countries. After May 2015, competing administrations disputed liabilities left behind, continuity of funding, and management integrity.",
    officialOrLegalRecord:
      "In March 2017, the Kano State Public Complaints and Anti-Corruption Commission (PCACC) detained former Health Commissioner Dr. Abubakar Yusuf over an alleged $650,000 health-scholarship discrepancy; Yusuf and his counsel denied the allegation and described it as politically motivated. No final court judgment is currently in the archive.",
    independentEvidence:
      "Independent reporting by Premium Times (June 2023), TheCable (June 2023), and Punch (March 2017) documents both sides' competing figures without audited Accountant-General verification. Dubawa (Nov 2022) separately rated a claim that Kwankwaso sold personal property to sponsor 3,000 students as 'Insufficient evidence' due to lack of public records.",
    alternativeAccounts:
      "NNPP / Governor Abba Kabir Yusuf's administration stated in June 2023 that overseas postgraduate scholarships were last awarded in 2015 under Kwankwaso and were discontinued under Ganduje. Former Ganduje Information Commissioner Muhammad Garba countered that Ganduje's government inherited roughly $28 million and over ₦6 billion in unpaid scholarship liabilities from Kwankwaso, settled over 80% of those arrears, spent over ₦20 billion across 111,687 local and foreign beneficiaries (2015–2023), and restored domestic university allowances allegedly paused during 2011–2015.",
    editorialAssessment:
      "Preserved as Contested. All stated financial totals ($28m/₦6bn arrears, ₦20bn subsequent spending, and exact 2011–2015 beneficiary totals) represent unverified political/administrative claims pending independent Kano State Auditor-General and Scholarship Board primary ledgers.",
    archivalStatus: "Contested",
    workflowState: "Published",
    lastReviewedDate: "2026-11-28",
    citations: [
      {
        sourceId: "src-pt-scholarships-2023",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "June 2023 competing official statements from NNPP and former Ganduje administration",
      },
      {
        sourceId: "src-punch-scholarship-2017",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "March 2017 PCACC detention of former commissioner and defense denial",
      },
      {
        sourceId: "src-dubawa-townhall-2022",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Dubawa assessment of uncorroborated personal-funding scholarship claim",
      },
    ],
  },
  {
    id: "cnt-satellite-cities",
    catalogId: "RMK-CNT-004",
    title: "Kwankwasiyya, Amana, and Bandirawo Satellite Cities: Pricing, Occupancy, and Pension Petition",
    titleHa: "Sabbin Birane na Kwankwasiyya, Amana da Bandirawo: Farashi, Zama da Korafin Fansho",
    eraIds: ["era-07-second-governorship", "era-09-post-office"],
    relatedProjectIds: ["prj-satellite-cities"],
    relatedEventIds: ["tml-2021-efcc-inquiry"],
    disputedDetail:
      "Total construction cost, unpaid contractor debt, housing affordability and long-term vacancy rates, and alleged misuse of ₦10 billion in Kano State pension remittances.",
    eventSummary:
      "Constructed on 191 hectares during the 2011–2015 governorship at a media-reported cost of ₦45 billion to address metropolitan congestion, the three satellite cities experienced persistent low occupancy across successive administrations and became the subject of a 2015 pensioners' petition examined by the EFCC in 2021.",
    officialOrLegalRecord:
      "Premium Times (16 Oct 2021) reported that the EFCC questioned Kwankwaso over a 2015 petition by Concerned Kano State Workers and Pensioners alleging breach of the Kano State Pension and Gratuity Law of 2007 involving roughly ₦10 billion in pension funds linked to contracts for 1,579 housing units. In March 2025, Governor Abba Kabir Yusuf issued a three-month ultimatum threatening revocation of unoccupied houses to curb deterioration and insecurity.",
    independentEvidence:
      "Field inspections by Daily Trust confirmed widespread vacancy, public complaints over pricing even after a 15% discount, and unauthorized informal sub-letting. Punch (March 2025) corroborated that significant numbers of purchased units remained unoccupied a decade after construction.",
    alternativeAccounts:
      "Kwankwaso administration officials (including former Commissioner Aminu Abdussalam Gwarzo) defended the estates as transparent urban-renewal investments partly financed through State Executive Council-approved GRA property sales. In March 2017, Governor Abdullahi Ganduje labeled the estates a 'liability' and 'scam', citing low buyer demand and claiming ₦3.6 billion in unpaid contractor debt left by his predecessor.",
    editorialAssessment:
      "Preserved as Contested. Physical construction and long-term low occupancy are well-corroborated by independent field reporting across three administrations (2015–2025). The ₦45 billion cost figure, ₦3.6 billion unpaid contractor claim, and ₦10 billion pension-fund allegation all await primary audited contracts and official EFCC/judicial disposition records.",
    archivalStatus: "Contested",
    workflowState: "Published",
    lastReviewedDate: "2026-11-28",
    citations: [
      {
        sourceId: "src-dailytrust-housing-unoccupied",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "191-hectare scale, ₦45bn reported cost, field inspection of vacancy",
      },
      {
        sourceId: "src-vanguard-estates-2017",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "March 2017 Ganduje critique and ₦3.6bn unpaid contractor claim",
      },
      {
        sourceId: "src-pt-efcc-2021",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "October 2021 EFCC questioning over 2015 pension remittance petition",
      },
      {
        sourceId: "src-punch-housing-2025",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "March 2025 revocation ultimatum over unoccupied units under Abba Kabir Yusuf",
      },
    ],
  },
  {
    id: "cnt-free-education-debt",
    catalogId: "RMK-CNT-005",
    title: "Duration of Free Education Policy and Public Debt Position at Handover (2015)",
    titleHa: "Tsawon Lokacin Ilimi Kyauta da Matsayin Bashin Jihar Kano a 2015",
    eraIds: ["era-04-first-governorship", "era-07-second-governorship", "era-09-post-office"],
    relatedProjectIds: ["prj-free-education"],
    relatedEventIds: ["tml-2013-free-education-apc", "tml-2023-chatham-and-election"],
    disputedDetail:
      "Accuracy of retrospective public statements claiming eight years of 100% free education from primary to university and zero public debt left behind upon leaving office in May 2015.",
    eventSummary:
      "During 2022–2026 media appearances and presidential town halls, Senator Kwankwaso stated that Kano State offered free education from primary school to university across his eight years as governor and that his administrations never borrowed or left debt behind. Independent fact-checking organizations tested these claims against official budget and Debt Management Office (DMO) datasets.",
    officialOrLegalRecord:
      "Debt Management Office (DMO) sub-national external debt data cited by Dubawa recorded Kano State's external debt at $59,796,931.03 as of 30 June 2015 (one month after Kwankwaso left office). Kano State budget records cited by Dubawa indicate the free and compulsory education policy was declared in December 2013 and funded in the 2014 budget session through May 2015.",
    independentEvidence:
      "Dubawa rated the 'zero debt left behind' and 'never borrowed' claims as 'Incorrect' (Nov 2022) and rated the '8 years of 100% free education from primary to university' claim as 'Misleading' (Oct 2026). Separately, CDD Election War Room (April 2023) independently verified Kwankwaso's claim of registering 37 microfinance banks as 'True' and debunked viral claims attacking his 2022 PhD.",
    alternativeAccounts:
      "Supporters emphasize that Kwankwaso's administrations substantially reduced tuition burdens, expanded university access, and maintained relatively moderate external borrowing compared with subsequent periods, even if strict 'zero debt' and 'full eight-year free education' formulations were imprecise.",
    editorialAssessment:
      "Preserved as Contested / Independently Fact-Checked. Demonstrates the archive's core standard: separating retrospective political statements from verifiable fiscal and budgetary chronologies. Primary DMO 2011–2015 certified tables and Kano State 1999–2015 tuition schedules remain queued for direct repository archiving.",
    archivalStatus: "Contested",
    workflowState: "Published",
    lastReviewedDate: "2026-11-28",
    citations: [
      {
        sourceId: "src-dubawa-townhall-2022",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "DMO $59,796,931.03 external debt figure as of June 30, 2015",
      },
      {
        sourceId: "src-dubawa-education-2026",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "December 2013 declaration and 2014–May 2015 scope of free education policy",
      },
      {
        sourceId: "src-cdd-factcheck-2023",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Independent confirmation of 37 MFBs and Sharda University PhD",
      },
    ],
  },
  {
    id: "cnt-26-institutes",
    catalogId: "RMK-CNT-006",
    title: "Operational Sustainability of the 26 Specialized Post-Secondary Institutes",
    titleHa: "Dorewar Aikin Cibiyoyin Koyon Sana'o'i da Kwarewa 26",
    eraIds: ["era-07-second-governorship"],
    relatedProjectIds: ["prj-26-institutes", "prj-kiru-reformatory"],
    relatedEventIds: ["tml-2011-second-inauguration"],
    disputedDetail:
      "Whether non-operation of numerous specialized institutes stemmed from inadequate staffing/equipment prior to May 2015 or deliberate neglect by the succeeding 2015–2023 administration.",
    eventSummary:
      "Within roughly three and a half years of his second tenure, the Kwankwaso administration established 26 specialized post-secondary and vocational institutes across Kano LGAs (including Informatics Institute Kura, Reformatory Institute Kiru, Driving Institute Kumbotso, College of Nursing Madobi, and agricultural/horticulture/film academies).",
    officialOrLegalRecord:
      "No comprehensive, audited state government baseline handover register specifying staffing, accreditation, and equipment completion for all 26 institutes as of 29 May 2015 has been published in this archive yet.",
    independentEvidence:
      "An on-site Daily Trust investigation confirmed that while several institutions remained functional (Northwest University, School of Basic Studies Tudun-Wada, College of Nursing Madobi, Corporate Security Training Institute Gabasawa, Driving Institute Kumbotso, Informatics Institute Kura), numerous others stood empty with neither equipment nor manpower, including facilities that had not commenced full operations even before May 2015.",
    alternativeAccounts:
      "Kwankwaso-aligned commentators (and Governor Abba Kabir Yusuf's 2023–2024 administration, which initiated renovation of Kiru Reformatory Institute and other centers) attributed the decay to deliberate abandonment during the 2015–2023 Ganduje tenure. Critics argued that launching 26 new institutions in 3.5 years outpaced sustainable recurrent funding, accreditation, and staffing capacity.",
    editorialAssessment:
      "Preserved as Contested. Independent field journalism confirms wide variation in operational outcomes across the 26 institutions, underscoring the archive's separation between 'Completed/Commissioned' and 'Operational' lifecycle stages.",
    archivalStatus: "Contested",
    workflowState: "Published",
    lastReviewedDate: "2026-11-28",
    citations: [
      {
        sourceId: "src-dailytrust-institutes",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Facility-by-facility field check distinguishing functioning vs. empty institutes",
      },
    ],
  },
];
