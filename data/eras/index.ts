import type { EraChapter } from "@/types/archive";

/**
 * Chronological Era Chapters (Section 3)
 *
 * Includes the 8 proposed public-service eras (RMK-ERA-001 through RMK-ERA-008)
 * plus a separately distinguished Post-Office Public Activities chapter (RMK-ERA-009)
 * explicitly marked isFormalPublicOffice = false.
 *
 * Adheres strictly to the Critical Date-Validation Rule: secondary-corroborated
 * dates whose primary official gazettes or personnel instruments have not yet
 * been archived are transparently labeled "Pending Primary Source Verification"
 * or "Partially Verified", with explicit conflict notes where sources disagree.
 */
export const ARCHIVE_ERAS: EraChapter[] = [
  {
    id: "era-01-wreca",
    slug: "wreca-civil-service",
    catalogId: "RMK-ERA-001",
    eraNumber: "01",
    title: "Engineering and Civil Service Foundation — WRECA",
    titleHa: "Tushen Aikin Injiniya da Aikin Gwamnati — WRECA",
    isFormalPublicOffice: true,
    startDate: {
      isoStart: "1975",
      displayEn: "1975",
      displayHa: "1975",
      precision: "year",
      uncertaintyNote:
        "Exact month and day of initial employment appointment at WRECA not yet established from primary personnel files.",
    },
    endDate: {
      isoStart: "1992",
      displayEn: "1992",
      displayHa: "1992",
      precision: "year",
      uncertaintyNote:
        "Exact resignation/release date prior to entering Third Republic electoral politics in 1992 awaits Kano State Civil Service Commission records.",
    },
    dateValidationNote:
      "Initial 17-year career span (1975–1992) is widely reported across secondary civic directories and journalistic profiles; official Kano State WRECA personnel gazettes and promotion letters remain queued for primary archival verification.",
    officialPosition: "Water Resources Engineer (rising to Principal Engineer)",
    officialPositionHa: "Injiniyan Albarkatun Ruwa (har zuwa Babban Injiniya)",
    institution: "Kano State Water Resources and Engineering Construction Agency (WRECA)",
    scope: "Kano State",
    shortDescription:
      "Seventeen-year civil service engineering career at Kano State's water agency, concurrent with civil and water-resources engineering training in Kaduna and the United Kingdom.",
    shortDescriptionHa:
      "Shekaru goma sha bakwai na aikin injiniyan ruwa a hukumar WRECA ta Jihar Kano, tare da karatun aikin injiniya a Kaduna da Burtaniya.",
    historicalBackground:
      "Following primary and craft schooling in Kwankwaso, Gwarzo, Wudil, and Kano Technical College, Rabiu Musa Kwankwaso joined Kano State's Water Resources and Engineering Construction Agency (WRECA) in 1975. WRECA was the primary public engineering agency responsible for water supply, dam engineering, and civil works across Kano State during the late military and Second Republic periods.",
    politicalAndInstitutionalContext:
      "During his WRECA tenure, secondary biographical records indicate Kwankwaso completed National and Higher National Diplomas in Civil Engineering (Water Resources) at Kaduna Polytechnic, followed by postgraduate studies in the United Kingdom at Middlesex Polytechnic and an MSc in Water Engineering at Loughborough University of Technology (1985). Secondary profiles also note technical officer and project-level responsibilities, including city water supply and dam works, though exact project assignments require primary WRECA engineering logs.",
    legislativeOrPolicyHighlights: [
      "Career progression within Kano State civil engineering service from technical entrant to Principal Engineer (rank details subject to primary personnel-file verification).",
      "Technical specialization in water resources engineering at Kaduna Polytechnic, Middlesex Polytechnic, and Loughborough University of Technology.",
    ],
    researchGaps: [
      "Original WRECA appointment letter (1975), grade-level promotion gazettes, and 1992 separation notice.",
      "Official engineering project logs confirming specific technical roles on Challawa Gorge Dam and Kano urban water supply projects.",
      "Authenticated university degree verification correspondence from Kaduna Polytechnic and Loughborough University.",
    ],
    verificationStatus: "Pending Primary Source Verification",
    workflowState: "Published",
    mediaPlaceholderCaption:
      "Archival visual record pending: Authenticated WRECA-era engineering photographs or personnel files have not yet been cleared for publication.",
    citations: [
      {
        sourceId: "src-ournigeria-profile",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "1975–1992 WRECA career span, engineering training in Kaduna and Loughborough",
      },
      {
        sourceId: "src-wikipedia-rmk",
        directlySupportsClaim: true,
        isIndependent: false,
        repeatsPrimaryStatement: true,
        claimScope: "Contextual biographical overview requiring Tier 1 corroboration",
      },
    ],
  },
  {
    id: "era-02-house-of-reps",
    slug: "deputy-speaker-house-of-representatives",
    catalogId: "RMK-ERA-002",
    eraNumber: "02",
    title: "Deputy Speaker, House of Representatives — Third Republic",
    titleHa: "Mataimakin Kakakin Majalisar Wakilai — Jamhuriya ta Uku",
    isFormalPublicOffice: true,
    startDate: {
      isoStart: "1992-12",
      displayEn: "December 1992",
      displayHa: "Disamba 1992",
      precision: "month_year",
      uncertaintyNote:
        "Exact swearing-in date and House election ballot date for Deputy Speaker require Third Republic National Assembly Votes and Proceedings.",
    },
    endDate: {
      isoStart: "1993-11",
      displayEn: "November 1993",
      displayHa: "Nuwamba 1993",
      precision: "month_year",
      uncertaintyNote:
        "Term terminated by the dissolution of Third Republic democratic institutions following the November 1993 military takeover (17 November 1993).",
    },
    dateValidationNote:
      "Election for Madobi Federal Constituency under the Social Democratic Party (SDP) and tenure as Deputy Speaker (December 1992 – November 1993) are consistently reported in secondary directories; primary Third Republic National Assembly Hansard and INEC/NEC returns remain queued.",
    officialPosition: "Member (Madobi Federal Constituency) & Deputy Speaker",
    officialPositionHa: "Wakilin Mazabar Madobi kuma Mataimakin Kakakin Majalisa",
    institution: "House of Representatives, National Assembly (Nigerian Third Republic)",
    scope: "Federal / National",
    shortDescription:
      "Entry into federal legislative politics representing Madobi Federal Constituency under the Social Democratic Party (SDP) and service as Deputy Speaker until the dissolution of the Third Republic.",
    shortDescriptionHa:
      "Shiga siyasa ta tarayya a matsayin wakilin Madobi karkashin jam'iyyar SDP da mukamin Mataimakin Kakakin Majalisar Wakilai har zuwa rushewar Jamhuriya ta Uku.",
    historicalBackground:
      "Entering partisan politics in 1992 during General Ibrahim Babangida's transition programme, Kwankwaso won election to the House of Representatives representing Madobi Federal Constituency in Kano State on the platform of the Social Democratic Party (SDP), aligned with the Peoples Front political tendency associated with Major General Shehu Musa Yar'Adua.",
    politicalAndInstitutionalContext:
      "The Third Republic National Assembly operated under constrained military-transition decrees with limited sovereign legislative powers prior to the annulment of the 12 June 1993 presidential election. Kwankwaso's election as Deputy Speaker brought him into national legislative leadership before the assembly was dissolved in November 1993 following General Sani Abacha's military takeover.",
    legislativeOrPolicyHighlights: [
      "Elected Member representing Madobi Federal Constituency (SDP) in the 1992 National Assembly elections.",
      "Served as Deputy Speaker of the House of Representatives from December 1992 until the assembly's dissolution in November 1993.",
    ],
    researchGaps: [
      "National Electoral Commission (NEC) 1992 official constituency return for Madobi Federal Constituency.",
      "Third Republic House of Representatives Votes and Proceedings / Hansard transcripts recording plenary sessions chaired by Kwankwaso.",
      "Committee records and official institutional statements regarding the June 1993 political crisis.",
    ],
    verificationStatus: "Pending Primary Source Verification",
    workflowState: "Published",
    mediaPlaceholderCaption:
      "Archival visual record pending: Authenticated Third Republic National Assembly chamber photographs are not yet ingested.",
    citations: [
      {
        sourceId: "src-ournigeria-profile",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Madobi Federal Constituency election, SDP affiliation, Dec 1992 – Nov 1993 Deputy Speakership",
      },
      {
        sourceId: "src-wikipedia-rmk",
        directlySupportsClaim: true,
        isIndependent: false,
        claimScope: "Contextual reference to Third Republic legislative service",
      },
    ],
  },
  {
    id: "era-03-constitutional-conference",
    slug: "national-constitutional-conference",
    catalogId: "RMK-ERA-003",
    eraNumber: "03",
    title: "Member, National Constitutional Conference",
    titleHa: "Wakili a Babban Taron Tsarin Mulki na Kasa",
    isFormalPublicOffice: true,
    startDate: {
      isoStart: "1994-06-27",
      displayEn: "27 June 1994",
      displayHa: "27 Yuni 1994",
      precision: "exact",
      uncertaintyNote:
        "Conference sitting dates (27 June 1994 – 27 June 1995) reflect institutional convening dates; individual delegate accreditation instrument and exact Kano delegate district remain unverified.",
    },
    endDate: {
      isoStart: "1995-06-27",
      displayEn: "27 June 1995",
      displayHa: "27 Yuni 1995",
      precision: "exact",
    },
    dateValidationNote:
      "Participation as an elected delegate from Kano affiliated with the People's Democratic Movement (PDM) is noted in secondary profiles; specific delegate district, committee assignments, and verbatim floor interventions require National Constitutional Conference Report (1995) inspection.",
    officialPosition: "Elected Delegate from Kano State",
    officialPositionHa: "Zababbun Wakilai daga Jihar Kano",
    institution: "National Constitutional Conference (1994–1995), Abuja",
    scope: "Federal / National",
    shortDescription:
      "Service as an elected delegate from Kano State to the 1994–1995 National Constitutional Conference that deliberated Nigeria's post-military constitutional framework.",
    shortDescriptionHa:
      "Aiki a matsayin zababben wakili daga Jihar Kano a Babban Taron Tsarin Mulki na Kasa na 1994–1995.",
    historicalBackground:
      "Following the dissolution of Third Republic institutions, the federal military government convened the National Constitutional Conference in Abuja (June 1994 – June 1995) composed of elected and nominated delegates tasked with drafting recommendations for a return to civilian constitutional rule.",
    politicalAndInstitutionalContext:
      "Kwankwaso participated as a delegate from Kano State aligned with the People's Democratic Movement (PDM), a political network that later became a major pillar in the formation of the Peoples Democratic Party (PDP) in 1998. The conference produced the 1995 Draft Constitution, parts of which influenced the eventual 1999 Constitution.",
    legislativeOrPolicyHighlights: [
      "Elected Kano delegate participating in national constitutional deliberations (1994–1995).",
      "Political alignment with the People's Democratic Movement (PDM) network during the pre-Fourth Republic transition.",
    ],
    researchGaps: [
      "Official Gazette list of elected delegates to the 1994–1995 National Constitutional Conference confirming exact Kano delegate district.",
      "Verbatim Conference Proceedings documenting motions, committee memberships, or votes recorded by Kwankwaso.",
    ],
    verificationStatus: "Pending Primary Source Verification",
    workflowState: "Published",
    mediaPlaceholderCaption:
      "Archival visual record pending: Verified 1994–1995 Conference delegate credentials or plenary photographs awaiting archival acquisition.",
    citations: [
      {
        sourceId: "src-ournigeria-profile",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Delegate participation and 27 June 1994 – 27 June 1995 sitting span (noting delegate constituency not established)",
      },
    ],
  },
  {
    id: "era-04-first-governorship",
    slug: "first-tenure-governor-of-kano-state",
    catalogId: "RMK-ERA-004",
    eraNumber: "04",
    title: "First Tenure, Governor of Kano State",
    titleHa: "Zango na Farko, Gwamnan Jihar Kano",
    isFormalPublicOffice: true,
    startDate: {
      isoStart: "1999-05-29",
      displayEn: "29 May 1999",
      displayHa: "29 Mayu 1999",
      precision: "exact",
    },
    endDate: {
      isoStart: "2003-05-29",
      displayEn: "29 May 2003",
      displayHa: "29 Mayu 2003",
      precision: "exact",
    },
    dateValidationNote:
      "Constitutional Fourth Republic gubernatorial term (29 May 1999 – 29 May 2003) is corroborated across institutional university records, academic literature, and multiple independent news archives. Original Kano State Government Gazettes (1999–2003) remain on the archival acquisition list.",
    officialPosition: "Executive Governor of Kano State",
    officialPositionHa: "Gwamnan Jihar Kano",
    institution: "Government of Kano State (Fourth Republic)",
    scope: "Kano State",
    shortDescription:
      "First civilian governorship of Kano State in Nigeria's Fourth Republic (PDP), marked by the founding of Kano's first state university in Wudil, Sharia legal reform in 2000, and defeat in the 2003 re-election poll.",
    shortDescriptionHa:
      "Zangon farko na mulkin farar hula a Jihar Kano a Jamhuriya ta Hudu (PDP), wanda ya hada da kafa Jami'ar Kimiyya da Fasaha ta Wudil da tsarin Shari'a a shekarar 2000.",
    historicalBackground:
      "With Nigeria's transition to the Fourth Republic in 1999, Kwankwaso won the Peoples Democratic Party (PDP) gubernatorial ticket and the general election to succeed Military Administrator Col. Aminu Isa Kontagora, taking office on 29 May 1999 with Abdullahi Umar Ganduje as Deputy Governor.",
    politicalAndInstitutionalContext:
      "The 1999–2003 administration navigated post-military fiscal rebuilding, major socio-religious pressures culminating in the formal declaration of Sharia implementation (June 2000) and signing of the Sharia Penal Code Bill (November 2000), and deepening factional splits within Kano PDP alongside opposition over his political alignment with President Olusegun Obasanjo. Institutional milestones included founding Kano University of Technology (later KUST, now ADUSTECH) at Wudil in 2001 and providing state facilities supporting the establishment of the Nigerian Law School's Kano Campus at Bagauda. Kwankwaso lost the April 2003 governorship election to Ibrahim Shekarau (ANPP).",
    legislativeOrPolicyHighlights: [
      "Establishment of Kano University of Science and Technology (initially Kano University of Technology), Wudil in 2001 — Kano State's first state-owned university.",
      "Public declaration of Sharia implementation (21 June 2000) and signing of the Kano State Sharia Penal Code Bill (28 November 2000) amid intense civic and clerical debate.",
      "Support and property allocation facilitating the establishment of the Nigerian Law School Kano Campus at Bagauda (2001; exact handover deed pending primary verification).",
      "Post-tenure scrutiny: Succeeding Shekarau administration constituted the Justice Ahmed Badamasi Commission of Inquiry (March 2004), resulting in a November 2004 Government White Paper indictment.",
    ],
    researchGaps: [
      "Official Kano State Gazettes for the 2000 Sharia Penal Code Law, Sharia Courts Law, and KUST Wudil enabling statute.",
      "Kano State Approved Budgets and Auditor-General reports for fiscal years 1999–2003.",
      "Primary INEC official returns for the 1999 and 2003 Kano State gubernatorial elections.",
      "Full certified text of the November 2004 Justice Ahmed Badamasi Commission Report and subsequent judicial review proceedings.",
    ],
    verificationStatus: "Partially Verified",
    workflowState: "Published",
    mediaPlaceholderCaption:
      "Archival visual record pending: Authenticated 1999–2003 Kano Government House and KUST Wudil founding photographs awaiting rights clearance.",
    citations: [
      {
        sourceId: "src-kust-official",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Founding of Kano University of Science and Technology, Wudil in 2001 during first governorship",
      },
      {
        sourceId: "src-eisa-2012",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Academic context on 1999–2000 northern Sharia adoption in Kano and electoral dynamics",
      },
      {
        sourceId: "src-gamji-sharia-kano",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Statutory chronology of Kano Sharia declaration (21 June 2000) and Penal Code Bill assent (28 Nov 2000)",
      },
      {
        sourceId: "src-wikipedia-rmk",
        directlySupportsClaim: true,
        isIndependent: false,
        claimScope: "Contextual corroboration of 29 May 1999 – 29 May 2003 dates and 2004 Badamasi Commission",
      },
    ],
  },
  {
    id: "era-05-minister-of-defence",
    slug: "minister-of-defence",
    catalogId: "RMK-ERA-005",
    eraNumber: "05",
    title: "Minister of Defence, Federal Republic of Nigeria",
    titleHa: "Ministan Tsaro na Tarayyar Najeriya",
    isFormalPublicOffice: true,
    startDate: {
      isoStart: "2003-07",
      displayEn: "July 2003",
      displayHa: "Yuli 2003",
      precision: "month_year",
      uncertaintyNote:
        "Exact Senate confirmation date and Federal Executive Council swearing-in day in July 2003 require Federal Gazette verification.",
    },
    endDate: {
      isoStart: "2007-05",
      displayEn: "Early–May 2007 (Date Discrepancy Under Review)",
      displayHa: "2007 (Ranar sauka tana karkashin bincike)",
      precision: "month_year",
      uncertaintyNote:
        "Multiple sources report service through May 2007 while also noting Kwankwaso resigned his ministerial post earlier in 2007 to contest the Kano PDP governorship primary before being barred by the 2004 Kano White Paper. Exact resignation effective date awaits Federal Gazette confirmation.",
    },
    dateValidationNote:
      "Service as Federal Minister of Defence in President Olusegun Obasanjo's second cabinet succeeding Gen. Theophilus Danjuma is corroborated across independent profiles; exact swearing-in and resignation dates and primary defence ministry records remain pending primary archival verification.",
    officialPosition: "Honourable Minister of Defence",
    officialPositionHa: "Ministan Tsaro na Tarayya",
    institution: "Federal Ministry of Defence, Federal Republic of Nigeria",
    scope: "Federal / National",
    shortDescription:
      "Tenure as the first civilian Minister of Defence without prior military background in Nigeria's Fourth Republic, serving in President Olusegun Obasanjo's second cabinet.",
    shortDescriptionHa:
      "Ministan Tsaro na farko a Jamhuriya ta Hudu wanda bai taba aikin soja ba, a karkashin gwamnatin Shugaba Olusegun Obasanjo.",
    historicalBackground:
      "Following his 2003 gubernatorial defeat in Kano, President Olusegun Obasanjo appointed Kwankwaso Minister of Defence in July 2003, succeeding retired General Theophilus Danjuma. As a civilian engineer without military service, his appointment marked a notable step in Fourth Republic civilian oversight of the Nigerian Armed Forces.",
    politicalAndInstitutionalContext:
      "Kwankwaso's tenure coincided with complex national security challenges including escalating Niger Delta militancy, regional peacekeeping commitments, and ongoing civil-military institutional restructuring. His attempted return to Kano State politics in 2007 was blocked after the 2004 Kano State Government White Paper indictment led to his substitution as PDP gubernatorial candidate.",
    legislativeOrPolicyHighlights: [
      "Civilian leadership of the Federal Ministry of Defence (2003–2007), working alongside Ministers of State Roland Oritsejafor and later Thomas Aguiyi-Ironsi.",
      "Oversight of armed forces administrative structures during Obasanjo's second term (specific procurement, welfare, and operational directives require primary Ministry of Defence archival files).",
    ],
    researchGaps: [
      "Federal Republic of Nigeria Official Gazette documenting Senate screening, ministerial appointment (July 2003), and exact resignation/exit date in 2007.",
      "Federal Ministry of Defence Annual Reports, defence budget appropriation acts (2003–2007), and National Defence Council public policy documents.",
      "Independent contemporary evaluations of military procurement, welfare reforms, and Niger Delta security policy during 2003–2007.",
    ],
    verificationStatus: "Pending Primary Source Verification",
    workflowState: "Published",
    mediaPlaceholderCaption:
      "Archival visual record pending: Authenticated Federal Ministry of Defence official photographs (2003–2007) awaiting clearance.",
    citations: [
      {
        sourceId: "src-sun-2018-senate",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "July 2003 appointment as Minister of Defence under President Olusegun Obasanjo",
      },
      {
        sourceId: "src-wikipedia-rmk",
        directlySupportsClaim: true,
        isIndependent: false,
        claimScope: "Contextual corroboration of 2003–2007 ministerial tenure and 2007 governorship bid bar",
      },
    ],
  },
  {
    id: "era-06-special-envoy-nddc",
    slug: "special-envoy-and-nddc-board",
    catalogId: "RMK-ERA-006",
    eraNumber: "06",
    title: "Special Envoy and NDDC Board Membership",
    titleHa: "Wakili na Musamman da Mamba a Hukumar NDDC",
    isFormalPublicOffice: true,
    startDate: {
      isoStart: "2007",
      displayEn: "2007 (Conflicting Start Dates: 2006 vs. 2007)",
      displayHa: "2007 (Sabanin kwanan wata tsakanin 2006 da 2007)",
      precision: "year",
      uncertaintyNote:
        "Most profiles place the Special Envoy to Somalia and Darfur appointment in 2007 after the 2007 Kano candidacy block, whereas one Daily Trust profile (Feb 2023) cites 2006–2007. Primary Presidential appointment letters are required to resolve exact dates.",
    },
    endDate: {
      isoStart: "2010",
      displayEn: "2010 (Resignation reported January 2010)",
      displayHa: "2010 (An bayar da rahoton murabus a Janairu 2010)",
      precision: "year",
      uncertaintyNote:
        "Resignation from the NDDC Board occurred in 2010; secondary biographical sources specify January 2010, while Kwankwaso's 2020 BBC Hausa interview cites 2010 without a specific day.",
    },
    dateValidationNote:
      "Both federal appointments (Presidential Special Envoy to Somalia and Darfur under President Obasanjo, and North-West representative on the NDDC Board under President Umaru Musa Yar'Adua) are documented across independent news sources, but primary appointment letters and the 2010 resignation instrument remain unarchived.",
    officialPosition: "Presidential Special Envoy (Somalia & Darfur); Board Member, NDDC",
    officialPositionHa: "Wakilin Shugaban Kasa na Musamman (Somaliya da Darfur); Mamba a Hukumar NDDC",
    institution: "The Presidency & Niger Delta Development Commission (NDDC)",
    scope: "International",
    shortDescription:
      "Federal diplomatic assignment as Special Envoy to Somalia and Darfur followed by representation of the North-West zone on the Niger Delta Development Commission (NDDC) board until his 2010 resignation.",
    shortDescriptionHa:
      "Aikin diflomasiyya a matsayin Wakilin Musamman zuwa Somaliya da Darfur, sannan wakilin Arewa maso Yamma a hukumar NDDC har zuwa murabus dinsa a 2010.",
    historicalBackground:
      "After his exclusion from the 2007 Kano State gubernatorial race, Kwankwaso held two successive federal assignments: Presidential Special Envoy to Somalia and Darfur, and subsequently a statutory non-executive seat representing the North-West geopolitical zone on the Board of the Niger Delta Development Commission (NDDC) under President Umaru Musa Yar'Adua (2009–2010).",
    politicalAndInstitutionalContext:
      "In a July 2020 interview with BBC Hausa reported by Premium Times, Kwankwaso stated retrospectively that he voluntarily resigned from the NDDC Board in 2010 due to what he described as entrenched corruption within the agency that he refused to participate in. The archive preserves this statement explicitly as an attributed retrospective self-account (Tier 5) pending inspection of contemporary 2010 NDDC board minutes and resignation correspondence.",
    legislativeOrPolicyHighlights: [
      "Diplomatic representation as Presidential Special Envoy to Somalia and Darfur (exact mission reports pending Ministry of Foreign Affairs archival retrieval).",
      "Service as North-West Zone representative on the NDDC Board (2009–2010) and documented 2010 voluntary resignation.",
    ],
    researchGaps: [
      "Official Presidency letters of appointment and terms of reference for the Special Envoy to Somalia and Darfur role.",
      "NDDC Board appointment gazette (2009), board attendance records, and original 2010 letter of resignation.",
      "Independent 2010 contemporary press reports corroborating circumstances of the NDDC resignation.",
    ],
    verificationStatus: "Under Review",
    workflowState: "Published",
    mediaPlaceholderCaption:
      "Archival visual record pending: Authenticated diplomatic or NDDC board photographs (2007–2010) awaiting clearance.",
    citations: [
      {
        sourceId: "src-pt-nddc-2020",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "2010 resignation from NDDC Board and Kwankwaso's 2020 BBC Hausa retrospective explanation",
      },
      {
        sourceId: "src-wikipedia-rmk",
        directlySupportsClaim: true,
        isIndependent: false,
        claimScope: "Contextual sequence of Special Envoy and NDDC Board appointments",
      },
    ],
  },
  {
    id: "era-07-second-governorship",
    slug: "second-tenure-governor-of-kano-state",
    catalogId: "RMK-ERA-007",
    eraNumber: "07",
    title: "Second Tenure, Governor of Kano State",
    titleHa: "Zango na Biyu, Gwamnan Jihar Kano",
    isFormalPublicOffice: true,
    startDate: {
      isoStart: "2011-05-29",
      displayEn: "29 May 2011",
      displayHa: "29 Mayu 2011",
      precision: "exact",
    },
    endDate: {
      isoStart: "2015-05-29",
      displayEn: "29 May 2015",
      displayHa: "29 Mayu 2015",
      precision: "exact",
    },
    dateValidationNote:
      "Constitutional gubernatorial term (29 May 2011 – 29 May 2015) is solidly verified across independent national reporting, university records, and fact-checking archives. Individual project contract awards, audited expenditures, and beneficiary registers require Kano State Treasury and Auditor-General primary documents.",
    officialPosition: "Executive Governor of Kano State",
    officialPositionHa: "Gwamnan Jihar Kano",
    institution: "Government of Kano State",
    scope: "Kano State",
    shortDescription:
      "Return to the Kano State governorship (2011–2015) featuring major urban flyover construction, Northwest University, foreign postgraduate scholarships, 26 specialized institutes, three satellite housing cities, and 2013 realignment to the APC — alongside substantial post-tenure financial and continuity disputes.",
    shortDescriptionHa:
      "Komawa kan karagar Gwamnan Jihar Kano (2011–2015), wanda ya hada da gina gadojin sama, Jami'ar Northwest, tallafin karatu a kasashen waje, cibiyoyin koyon sana'o'i 26, da sabbin birane uku.",
    historicalBackground:
      "Returning to elective office eight years after his 2003 loss, Kwankwaso won the April 2011 Kano State gubernatorial election on the PDP platform, succeeding Ibrahim Shekarau on 29 May 2011 with Abdullahi Umar Ganduje again serving as Deputy Governor. In November 2013, Kwankwaso was among five PDP governors (G-5 / G-7 bloc) who defected to the newly formed All Progressives Congress (APC).",
    politicalAndInstitutionalContext:
      "The 2011–2015 administration pursued highly visible capital infrastructure, higher-education expansion, and human-capital programmes across Kano State, including the Silver Jubilee–Kofar Nassarawa flyover, Northwest University Kano (2012), overseas postgraduate scholarships, 26 specialized post-secondary and vocational institutes, and the Kwankwasiyya, Amana, and Bandirawo satellite cities. Following the May 2015 handover to his former deputy Abdullahi Umar Ganduje, many flagship programmes became subjects of intense political, financial, and investigative scrutiny regarding unpaid arrears, contract liabilities, housing affordability/occupancy, facility abandonment, and pension-remittance petitions.",
    legislativeOrPolicyHighlights: [
      "Establishment of Northwest University, Kano (2012; later renamed Yusuf Maitama Sule University in July 2017, with Kano State Executive Council approving reversion in November 2024).",
      "Construction of metropolitan overhead bridges including the 780-metre Silver Jubilee–Kofar Nassarawa flyover (commissioned early 2015).",
      "Launch of the Kano State Postgraduate Foreign Scholarship Programme and 26 specialized post-secondary/vocational institutes across LGAs.",
      "Development of Kwankwasiyya, Amana, and Bandirawo satellite housing estates across 191 hectares.",
      "Declaration of free and compulsory education in state-owned schools (December 2013, taking effect in the 2014 budget session through May 2015 per Dubawa fact-check).",
      "November 2013 defection with four other PDP governors to the All Progressives Congress (APC).",
    ],
    researchGaps: [
      "Kano State Approved Budgets, Supplementary Budgets, and Audited Financial Statements (2011–2015).",
      "Signed contract awards, contractor lists, and Ministry of Works completion certificates for flyovers and satellite cities.",
      "Official Kano State Scholarship Board nominal rolls and audited disbursement schedules (2011–2015).",
      "Debt Management Office (DMO) primary certified sub-national domestic and external debt statements as of May 2011 and May 2015.",
    ],
    verificationStatus: "Partially Verified",
    workflowState: "Published",
    mediaPlaceholderCaption:
      "Archival visual record pending: Authenticated 2011–2015 Kano State infrastructure and institutional photographs awaiting copyright clearance.",
    citations: [
      {
        sourceId: "src-dailytrust-flyover-2015",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Silver Jubilee–Kofar Nassarawa flyover completion and commissioning",
      },
      {
        sourceId: "src-solacebase-yumsuk-2019",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "2012 founding of Northwest University Kano and 2017 renaming",
      },
      {
        sourceId: "src-dailytrust-housing-unoccupied",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Kwankwasiyya, Amana, and Bandirawo housing estates scale and occupancy challenges",
      },
      {
        sourceId: "src-dailytrust-institutes",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Establishment and operational audit of 26 specialized institutes",
      },
      {
        sourceId: "src-dubawa-education-2026",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Timeline of free and compulsory education policy (Dec 2013 – May 2015)",
      },
    ],
  },
  {
    id: "era-08-senate",
    slug: "senator-kano-central-8th-assembly",
    catalogId: "RMK-ERA-008",
    eraNumber: "08",
    title: "Senator, Kano Central — 8th National Assembly",
    titleHa: "Sanata mai Wakiltar Kano ta Tsakiya — Majalisar Dattawa ta 8",
    isFormalPublicOffice: true,
    startDate: {
      isoStart: "2015-06",
      displayEn: "June 2015 (Inauguration / Swearing-in Date Discrepancy Noted)",
      displayHa: "Yuni 2015 (Akwai sabani kan ainihin ranar rantsuwa)",
      precision: "month_year",
      uncertaintyNote:
        "The 8th Nigerian Senate was inaugurated on 9 June 2015, while some secondary accounts cite May 2015, 11 June 2015, or 23 June 2015 for Kwankwaso's formal swearing-in. Official 8th Senate Votes and Proceedings are required to establish the exact oath-taking day.",
    },
    endDate: {
      isoStart: "2019-06-09",
      displayEn: "June 2019 (End of 8th National Assembly)",
      displayHa: "Yuni 2019 (Karshen Majalisar ta 8)",
      precision: "month_year",
      uncertaintyNote:
        "8th National Assembly tenure formally concluded in June 2019; some secondary entries list May 2019.",
    },
    dateValidationNote:
      "March 2015 electoral victory (758,383 votes) and service in the 8th Senate representing Kano Central are verified by contemporary independent reporting; exact oath date, committee rosters, and sponsored bill texts await primary National Assembly Hansard records.",
    officialPosition: "Senator of the Federal Republic of Nigeria (Kano Central)",
    officialPositionHa: "Sanatan Tarayyar Najeriya (Kano ta Tsakiya)",
    institution: "Senate of the Federal Republic of Nigeria (8th National Assembly)",
    scope: "Federal / National",
    shortDescription:
      "Single-term representation of Kano Central Senatorial District in the 8th National Assembly, encompassing an escalating political rift in Kano, July 2018 defection from APC to PDP, and the 2018 PDP presidential primary.",
    shortDescriptionHa:
      "Wakiltar mazabar Kano ta Tsakiya a Majalisar Dattawa ta 8, wanda ya kunshi sauya sheka daga APC zuwa PDP a Yuli 2018 da takarar fidda gwani ta shugaban kasa.",
    historicalBackground:
      "After placing second to Muhammadu Buhari in the December 2014 APC presidential primary, Kwankwaso won the Kano Central Senatorial District election in March 2015 with 758,383 votes, defeating incumbent Senator Basheer Garba Lado (PDP).",
    politicalAndInstitutionalContext:
      "During the 8th Senate (2015–2019), Kwankwaso's political alliance with Kano State Governor Abdullahi Umar Ganduje broke down completely, creating rival APC factions in Kano. In July 2018, Kwankwaso was among a group of serving APC senators who defected back to the Peoples Democratic Party (PDP). He subsequently contested the October 2018 PDP presidential primary in Port Harcourt (finishing fourth) and did not seek Senate re-election in 2019, when former Governor Ibrahim Shekarau won the Kano Central seat.",
    legislativeOrPolicyHighlights: [
      "Elected Senator for Kano Central (APC) in March 2015 with 758,383 votes per contemporary election reporting.",
      "July 2018 legislative floor defection from APC to PDP alongside fourteen other senators.",
      "Sponsored bills, committee chairmanships, and plenary roll-call voting records remain queued for primary NASS Hansard verification before publication.",
    ],
    researchGaps: [
      "Official 8th Senate Votes and Proceedings confirming exact date of oath of office in June 2015.",
      "Complete National Assembly Bill Tracker dossier of bills, motions, and petitions sponsored or co-sponsored by Senator Kwankwaso (2015–2019).",
      "Official 8th Senate Standing Committee membership lists and attendance records.",
      "Certified INEC Form EC8E senatorial return for Kano Central (March 2015).",
    ],
    verificationStatus: "Partially Verified",
    workflowState: "Published",
    mediaPlaceholderCaption:
      "Archival visual record pending: Authenticated 8th Senate chamber photographs awaiting institutional clearance.",
    citations: [
      {
        sourceId: "src-pt-senate-2015",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "March 2015 Kano Central senatorial election victory (758,383 votes)",
      },
      {
        sourceId: "src-sun-2018-senate",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "8th Senate political conflict with Kano Governor Abdullahi Ganduje",
      },
      {
        sourceId: "src-wikipedia-rmk",
        directlySupportsClaim: true,
        isIndependent: false,
        claimScope: "Contextual chronology of July 2018 defection and 2019 departure from Senate",
      },
    ],
  },
  {
    id: "era-09-post-office",
    slug: "post-office-public-activities",
    catalogId: "RMK-ERA-009",
    eraNumber: "09",
    title: "2019–Present: Post-Office Public Activities and Historical Developments",
    titleHa: "2019–Yau: Ayyukan Jama'a Bayan Barin Mukamin Gwamnati da Ci Gaban Tarihi",
    isFormalPublicOffice: false,
    startDate: {
      isoStart: "2019-06",
      displayEn: "June 2019",
      displayHa: "Yuni 2019",
      precision: "month_year",
    },
    endDate: {
      isoStart: null,
      displayEn: "Present (Ongoing Research Scope)",
      displayHa: "Har Yau (Bincike na Ci Gaba)",
      precision: "unknown",
    },
    dateValidationNote:
      "INSTITUTIONAL CLASSIFICATION NOTICE: This section documents non-office public, political, civic, and legal developments following the conclusion of Senator Kwankwaso's 8th National Assembly term in June 2019. It is explicitly NOT classified as a formal constitutional or appointed public office.",
    officialPosition: "Non-Office Public & Political Leadership (Not a Formal Public Office)",
    officialPositionHa: "Jagorancin Siyasa da Al'umma (Ba Mukamin Gwamnati Ba Ne)",
    institution: "New Nigeria Peoples Party (NNPP) / Kwankwasiyya Movement / Civic Engagement",
    scope: "Federal / National",
    shortDescription:
      "Separately classified record of post-office public developments: 2021 EFCC questioning, 2022 PhD completion, 2023 NNPP presidential candidacy (1,496,687 votes; Kano State win), independent fact-checks, and ongoing Kano political realignments.",
    shortDescriptionHa:
      "Bayanin ayyukan jama'a bayan barin mulki: takarar shugaban kasa ta NNPP a 2023 (kuri'u 1,496,687; nasara a Kano), binciken EFCC na 2021, da ci gaban siyasar Kano.",
    historicalBackground:
      "Following the end of his Senate term in June 2019, Kwankwaso remained a central political figure in Kano State and northern Nigeria through the Kwankwasiyya movement and subsequently as national leader and 2023 presidential candidate of the New Nigeria Peoples Party (NNPP).",
    politicalAndInstitutionalContext:
      "Key documented events include: his July 2020 BBC Hausa account of his 2010 NDDC resignation; October 2021 EFCC questioning regarding a 2015 Kano pensioners' petition; completion of a PhD in civil/water engineering at Sharda University, India (2022, verified by CDD fact-checkers); his 18 January 2023 policy address at Chatham House, London; and the 25 February 2023 Nigerian presidential election, in which INEC declared Kwankwaso fourth nationally with 1,496,687 votes (6.23%), carrying Kano State where his political ally Abba Kabir Yusuf subsequently won the governorship. Claims made in public interviews and town halls during 2022–2026 have been independently evaluated by fact-checking bodies including Dubawa and CDD.",
    legislativeOrPolicyHighlights: [
      "18 January 2023 policy address at Chatham House, London ('Nigeria's 2023 elections: Service delivery and policy alternatives').",
      "2023 Nigerian Presidential Election (NNPP): 1,496,687 votes nationally (6.23%), winning Kano State per INEC declaration reported by BBC News.",
      "Independent public-accountability record: Dubawa (2022, 2026) and CDD (2023) fact-checking assessments archived alongside primary statements.",
      "16 October 2021 EFCC interrogation over 2015 pension remittance petition (documented as an investigation without judicial conviction).",
    ],
    researchGaps: [
      "Certified INEC Form EC8E national and Kano State polling-unit summary sheets for the 25 February 2023 presidential election.",
      "Official Chatham House verbatim audio/text transcript under lawful reproduction license.",
      "Official status/disposition notice from the EFCC regarding the 2015/2021 Kano pension-remittance inquiry.",
      "Primary audited registry of Kwankwasiyya Development Foundation philanthropic disbursements.",
    ],
    verificationStatus: "Partially Verified",
    workflowState: "Published",
    mediaPlaceholderCaption:
      "Archival visual record pending: Authenticated public-event photographs (2019–Present) awaiting rights clearance.",
    citations: [
      {
        sourceId: "src-bbc-2023-results",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "INEC 2023 presidential election result (1,496,687 votes; 6.23%; Kano State win)",
      },
      {
        sourceId: "src-channels-chatham-2023",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "18 January 2023 Chatham House address in London",
      },
      {
        sourceId: "src-pt-efcc-2021",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "16 October 2021 EFCC questioning over 2015 pension remittance petition",
      },
      {
        sourceId: "src-cdd-factcheck-2023",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "Independent verification of 2022 Sharda University PhD and 37 MFBs claim",
      },
      {
        sourceId: "src-dubawa-education-2026",
        directlySupportsClaim: true,
        isIndependent: true,
        claimScope: "2026 independent fact-check on FAAC allocations and free-education timeline",
      },
    ],
  },
];
