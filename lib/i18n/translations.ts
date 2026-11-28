import type { ArchiveLocale } from "@/types/archive";

export interface TranslationDictionary {
  siteTitle: string;
  siteShortTitle: string;
  siteSubtitle: string;
  sitePhilosophy: string;
  nav: {
    home: string;
    timeline: string;
    eras: string;
    legacy: string;
    library: string;
    methodology: string;
    search: string;
    admin: string;
  };
  common: {
    searchPlaceholder: string;
    searchButton: string;
    clearFilters: string;
    all: string;
    catalogId: string;
    verificationStatus: string;
    sourceTier: string;
    date: string;
    institution: string;
    location: string;
    lga: string;
    sector: string;
    administration: string;
    viewRecord: string;
    openDossier: string;
    copyCitation: string;
    copied: string;
    externalSource: string;
    noResultsTitle: string;
    noResultsBody: string;
    translationPendingNotice: string;
    editorialHausaNotice: string;
    languageLabel: string;
    skipToContent: string;
    records: string;
    sources: string;
    page: string;
    of: string;
    previous: string;
    next: string;
  };
  home: {
    eyebrow: string;
    heroIntro: string;
    exploreTimeline: string;
    browseLegacy: string;
    readMethodology: string;
    metricsHeading: string;
    metricsNote: string;
    metricSpan: string;
    metricCataloged: string;
    metricProjects: string;
    metricSources: string;
    metricEras: string;
    erasHeading: string;
    erasIntro: string;
    postOfficeBadge: string;
    featuredDocsHeading: string;
    featuredDocsIntro: string;
    viewAllDocuments: string;
    methodologyHeading: string;
    methodologyBody: string;
    methodologyCta: string;
  };
  timeline: {
    heading: string;
    intro: string;
    filterEra: string;
    filterScope: string;
    filterType: string;
    filterStatus: string;
    yearFrom: string;
    yearTo: string;
    desktopScrubberLabel: string;
    viewVertical: string;
    viewHorizontal: string;
    closeDossier: string;
    relatedProjects: string;
    relatedDocuments: string;
    sourceCitations: string;
    datePrecisionLabel: string;
  };
  legacy: {
    heading: string;
    intro: string;
    cardsView: string;
    ledgerView: string;
    sortLabel: string;
    filterEra: string;
    filterSector: string;
    filterLga: string;
    filterLifecycle: string;
    filterStatus: string;
    lifecycleHeading: string;
    financialHeading: string;
    financialEmptyNote: string;
    attributionHeading: string;
    narrativeHeading: string;
    presentStatusBanner: string;
    evidenceHeading: string;
  };
  library: {
    heading: string;
    intro: string;
    filterCategory: string;
    filterTier: string;
    filterLanguage: string;
    filterStatus: string;
    openReader: string;
    englishTab: string;
    hausaTab: string;
    citationExportHeading: string;
    copyrightNoticeHeading: string;
    metadataHeading: string;
  };
  methodology: {
    heading: string;
    intro: string;
    submitHeading: string;
    submitPrototypeNotice: string;
  };
  admin: {
    heading: string;
    prototypeBannerTitle: string;
    prototypeBannerBody: string;
    activeRoleLabel: string;
  };
  footer: {
    mission: string;
    neutralityNote: string;
    repositoryMode: string;
  };
}

export const TRANSLATIONS: Record<ArchiveLocale, TranslationDictionary> = {
  en: {
    siteTitle: "THE RABIU MUSA KWANKWASO DIGITAL ARCHIVE",
    siteShortTitle: "RMK Digital Archive",
    siteSubtitle: "A Record of Public Service. An Evidence-Based History of Kano and Nigeria.",
    sitePhilosophy: "Preserve the Record. Organize the Evidence. Make History Searchable.",
    nav: {
      home: "Archive Home",
      timeline: "Timeline",
      eras: "Eras",
      legacy: "Legacy Database",
      library: "Document Library",
      methodology: "Methodology",
      search: "Search",
      admin: "Editorial Workbench",
    },
    common: {
      searchPlaceholder:
        "Search catalog IDs, projects, LGAs (e.g., Wudil, Kiru), institutions, years, or documents…",
      searchButton: "Search Archive",
      clearFilters: "Reset Filters",
      all: "All",
      catalogId: "Catalog ID",
      verificationStatus: "Verification Status",
      sourceTier: "Source Tier",
      date: "Date",
      institution: "Institution",
      location: "Location",
      lga: "Local Government Area (LGA)",
      sector: "Sector",
      administration: "Administration",
      viewRecord: "Examine Record",
      openDossier: "Open Archival Dossier",
      copyCitation: "Copy Citation",
      copied: "Copied",
      externalSource: "Inspect Original External Source",
      noResultsTitle: "No Matching Archival Records",
      noResultsBody:
        "No published records match the selected combination of search terms and filters. Try broadening your query or inspecting the Research Backlog for pending topics.",
      translationPendingNotice:
        "Hausa translation is not yet available for this record. In accordance with our Translation Integrity Policy, the original English text is preserved without automated substitution.",
      editorialHausaNotice:
        "Editorial Hausa summary prepared by the Archive Desk (not an official government translation).",
      languageLabel: "Language",
      skipToContent: "Skip to archival content",
      records: "records",
      sources: "sources",
      page: "Page",
      of: "of",
      previous: "Previous",
      next: "Next",
    },
    home: {
      eyebrow: "Digital Public-History Institution · Evidence-Based Repository",
      heroIntro:
        "An independent, structured digital repository documenting the public-service career, institutional decisions, legislative record, public projects, and historical controversies associated with Senator Rabiu Musa Kwankwaso — distinguishing verifiable evidence from political claims.",
      exploreTimeline: "Explore the Timeline",
      browseLegacy: "Browse the Legacy Database",
      readMethodology: "Read Archival Methodology",
      metricsHeading: "Public Service & Repository Coverage at a Glance",
      metricsNote:
        "All metrics below are computed directly from active published records in the repository. Unverified primary gazettes, budgets, and Hansard records remain transparently logged in the Research Backlog.",
      metricSpan: "Documented Chronology",
      metricCataloged: "Cataloged Historical Records",
      metricProjects: "Published Project Dossiers",
      metricSources: "Traceable Source Records",
      metricEras: "Documented Public-Service Eras",
      erasHeading: "Chronological Era Directory",
      erasIntro:
        "Eight formal public-service eras (1975–2019) plus a separately classified section for Post-Office Public Activities (2019–Present). Every date span reflects its actual primary-source verification status.",
      postOfficeBadge: "Separately Classified · Not a Formal Public Office",
      featuredDocsHeading: "Featured Archival Documents & Reference Dossiers",
      featuredDocsIntro:
        "Institutional records, independent contemporary reporting dossiers, oral-history references, and fact-checking records traceable to their original publishers.",
      viewAllDocuments: "Browse Complete Document Library",
      methodologyHeading: "Evidence Before Narrative: Our Editorial Standards",
      methodologyBody:
        "The archive separates historical fact, official statements, budgetary allocations, contract awards, physical completion, operational continuity, and contested interpretations. Records lacking primary documents remain visibly labeled as pending verification rather than silently assumed.",
      methodologyCta: "Inspect Full Methodology & Six-Tier Source Rubric",
    },
    timeline: {
      heading: "Interactive Historical Timeline",
      intro:
        "Examine chronological milestones across Kano State, Federal, and International scopes. Uncertain dates and source discrepancies are preserved explicitly rather than manufactured.",
      filterEra: "Era",
      filterScope: "Geographic Scope",
      filterType: "Record Type",
      filterStatus: "Verification Status",
      yearFrom: "From Year",
      yearTo: "To Year",
      desktopScrubberLabel: "Chronological Era Scrubber",
      viewVertical: "Vertical Reading View",
      viewHorizontal: "Horizontal Scrubber View",
      closeDossier: "Close Dossier",
      relatedProjects: "Related Project Records",
      relatedDocuments: "Related Archival Documents",
      sourceCitations: "Traceable Source Citations",
      datePrecisionLabel: "Date Precision",
    },
    legacy: {
      heading: "Legacy & Impact Database",
      intro:
        "Structured repository of documented projects, institutions, and public programmes. Distinguishes sponsoring government, implementing agency, seven distinct lifecycle stages, categorized financial records, and present-day operational condition.",
      cardsView: "Cards View",
      ledgerView: "Ledger Table View",
      sortLabel: "Sort By",
      filterEra: "Administration / Era",
      filterSector: "Sector",
      filterLga: "Kano LGA / Scope",
      filterLifecycle: "Lifecycle Milestone",
      filterStatus: "Verification Status",
      lifecycleHeading: "Seven-Stage Project Lifecycle History",
      financialHeading: "Categorized Financial Records",
      financialEmptyNote:
        "No audited budget, contract value, or actual expenditure record has been verified for this entry yet. Financial figures are never fabricated to fill empty tables.",
      attributionHeading: "Institutional & Administrative Attribution",
      narrativeHeading: "Structured Historical Narrative",
      presentStatusBanner: "Present-Day Operational Condition (Separate from Historical Tenure)",
      evidenceHeading: "Supporting Evidence & Linked Records",
    },
    library: {
      heading: "Digital Document, Speech & Media Library",
      intro:
        "Unified archival catalog of institutional documents, speech records, independent reporting bibliographic dossiers, academic sources, and fact-checking reports with APA, Chicago, and MLA citations.",
      filterCategory: "Document Category",
      filterTier: "Source Tier",
      filterLanguage: "Language",
      filterStatus: "Verification Status",
      openReader: "Open in Document Reader",
      englishTab: "English Record / Transcript",
      hausaTab: "Hausa Transcript / Summary",
      citationExportHeading: "Export Scholarly Citation",
      copyrightNoticeHeading: "Copyright, Provenance & Reuse Notice",
      metadataHeading: "Archival Metadata Placard",
    },
    methodology: {
      heading: "Research Methodology & Editorial Standards",
      intro:
        "This archive operates as a non-partisan digital historical repository. These twelve governance standards define how sources are tiered, dates validated, financial categories separated, and disagreements preserved.",
      submitHeading: "Submit Historical Evidence or Request a Correction",
      submitPrototypeNotice:
        "Prototype Intake Form: Validates submissions against archival metadata standards in the browser. Live persistence awaits approved Supabase backend activation.",
    },
    admin: {
      heading: "Administration & Research Workbench",
      prototypeBannerTitle: "UI Prototype Notice — Not Production Authorization",
      prototypeBannerBody:
        "This workbench demonstrates the target Researcher, Editor, and Chief Archivist workflow and citation-gating rules. Client-side role switching does NOT provide security or modify production databases. Production deployment requires Supabase Authentication, server-side authorization, and PostgreSQL Row Level Security (RLS).",
      activeRoleLabel: "Simulated Editorial Role (UI Preview)",
    },
    footer: {
      mission:
        "An independent digital public-history institution dedicated to organizing verifiable primary, institutional, and contemporary records of Kano State and Nigerian public service.",
      neutralityNote:
        "Institutional Neutrality Notice: This archive is not a political campaign site, party platform, or personal promotional portfolio. Both documented achievements and documented controversies are preserved with transparent source attribution.",
      repositoryMode: "Active Data Layer: Verified Local Development Repository (Supabase PostgreSQL + Cloudflare R2 migration prepared & awaiting authorization).",
    },
  },
  ha: {
    siteTitle: "MA'AJIYAR TARIHI TA ZAMANI TA RABIU MUSA KWANKWASO",
    siteShortTitle: "Ma'ajiyar Tarihin RMK",
    siteSubtitle: "Tarihin Aikin Al'umma. Tarihin Kano da Najeriya Bisa Sahihan Hujjoji.",
    sitePhilosophy: "Adana Tarihi. Tsara Hujjoji. Sanya Tarihi Mai Saukin Bincike.",
    nav: {
      home: "Shafin Gida",
      timeline: "Jerin Lokuta",
      eras: "Zamanoni",
      legacy: "Ma'ajiyar Ayyuka",
      library: "Dakin Takardu",
      methodology: "Ka'idojin Bincike",
      search: "Bincike",
      admin: "Teburin Edita",
    },
    common: {
      searchPlaceholder:
        "Nemi lambar kataloji, ayyuka, kananan hukumomi (misali Wudil, Kiru), hukumomi, ko shekaru…",
      searchButton: "Bincika Ma'ajiya",
      clearFilters: "Share Tacewa",
      all: "Duka",
      catalogId: "Lambar Kataloji",
      verificationStatus: "Matsayin Tabbaci",
      sourceTier: "Darajar Tushe",
      date: "Kwanan Wata",
      institution: "Hukuma / Ma'aikata",
      location: "Wuri",
      lga: "Karamar Hukuma (LGA)",
      sector: "Bangare",
      administration: "Gwamnati / Zango",
      viewRecord: "Duba Bayani",
      openDossier: "Bude Fayil din Tarihi",
      copyCitation: "Kwafi Tushen Bayani",
      copied: "An Kwafi",
      externalSource: "Duba Ainihin Shafin Tushe",
      noResultsTitle: "Babu Bayanin da Ya Dace",
      noResultsBody:
        "Babu wani bayani da aka buga da ya dace da kalmomin bincike ko tacewar da ka zaba. Gwada fadada bincikenka ko duba jerin ayyukan bincike da ke jira.",
      translationPendingNotice:
        "Ba a gama fassara cikakken wannan bayani zuwa Hausa ba tukuna. Bisa ka'idar gaskiyar fassara ta ma'ajiyar, an bar rubutun a harshen Ingilishi na asali ba tare da kirkirar fassarar karya ba.",
      editorialHausaNotice:
        "Takaikacen bayanin Hausa wanda masu tace bayanai na Ma'ajiyar suka shirya (ba fassarar gwamnati ta hukuma ba ce).",
      languageLabel: "Harshe",
      skipToContent: "Tsallake zuwa ainihin abun ciki",
      records: "bayanai",
      sources: "tushe",
      page: "Shafi",
      of: "cikin",
      previous: "Baya",
      next: "Gaba",
    },
    home: {
      eyebrow: "Cibiyar Tarihin Jama'a ta Zamani · Ma'ajiya Bisa Hujja",
      heroIntro:
        "Ma'ajiyar tarihi mai zaman kanta da ke adana tarihin aikin gwamnati, hukunce-hukuncen hukumomi, ayyukan raya kasa, da muhawarorin tarihi da suka shafi Sanata Rabiu Musa Kwankwaso — tare da rarrabe tsakanin hujja da ikirarin siyasa.",
      exploreTimeline: "Binciki Jerin Lokuta",
      browseLegacy: "Duba Ma'ajiyar Ayyuka",
      readMethodology: "Karanta Ka'idojin Bincike",
      metricsHeading: "Takaitaccen Alkaluman Ma'ajiya",
      metricsNote:
        "Dukkan alkaluman da ke kasa an lissafa su ne kai tsaye daga bayanan da aka wallafa. Ainihin takardun gwamnati da ba a samu ba suna kan jerin jiran bincike.",
      metricSpan: "Tsawon Lokacin Tarihi",
      metricCataloged: "Bayanai da Aka Adana",
      metricProjects: "Fayilolin Ayyuka",
      metricSources: "Sahihan Tushen Bayani",
      metricEras: "Zamanonin Aikin Al'umma",
      erasHeading: "Jerin Zamanonin Aikin Al'umma",
      erasIntro:
        "Zamanoni takwas na rike mukaman gwamnati (1975–2019) tare da wani bangare daban na Ayyukan Jama'a Bayan Barin Mulki (2019–Yau).",
      postOfficeBadge: "Bangare Daban · Ba Mukamin Gwamnati Ba Ne",
      featuredDocsHeading: "Muhimman Takardu da Rahotannin Tarihi",
      featuredDocsIntro:
        "Takardun hukumomi, rahotannin jaridu masu zaman kansu, tarihin baka, da rahotannin tantance gaskiya masu sahihin tushe.",
      viewAllDocuments: "Duba Dukkan Dakin Takardu",
      methodologyHeading: "Hujja Kafin Labari: Ka'idojin Ma'ajiyarmu",
      methodologyBody:
        "Ma'ajiyar tana rarrabe tsakanin hakikanin tarihi, sanarwar gwamnati, kasafin kudi, kwangila, kammala aiki, dorewar aiki, da mabambantan ra'ayoyi. Bayanan da ba su da ainihin takardar tushe ana bayyana matsayinsu karara.",
      methodologyCta: "Karanta Cikakkun Ka'idoji da Darajoji Shida na Tushe",
    },
    timeline: {
      heading: "Jerin Lokutan Tarihi",
      intro:
        "Bi diddigin muhimman abubuwan tarihi a matakin Jihar Kano, Tarayya, da Kasashen Duniya. Ana adana kwanakin wata marasa tabbas ko masu sabani karara ba tare da kirkirar rana ba.",
      filterEra: "Zamani",
      filterScope: "Yankin Kasa",
      filterType: "Nau'in Bayani",
      filterStatus: "Matsayin Tabbaci",
      yearFrom: "Daga Shekara",
      yearTo: "Zuwa Shekara",
      desktopScrubberLabel: "Matakin Zaɓin Zamani",
      viewVertical: "Tsarin Karatu a Tsaye",
      viewHorizontal: "Tsarin Kwance",
      closeDossier: "Rufe Fayil",
      relatedProjects: "Ayyuka Masu Alaka",
      relatedDocuments: "Takardu Masu Alaka",
      sourceCitations: "Tushen Bayani",
      datePrecisionLabel: "Daidaiton Kwanan Wata",
    },
    legacy: {
      heading: "Ma'ajiyar Ayyuka da Tasiri",
      intro:
        "Tsararriyar ma'ajiyar ayyukan gwamnati, jami'o'i, da tsare-tsaren jama'a. Tana rarrabe gwamnati mai daukar nauyi, hukumar aiwatarwa, matakan aiki bakwai, bayanan kudi, da halin da aikin ke ciki a yau.",
      cardsView: "Tsarin Kati",
      ledgerView: "Tsarin Teburi",
      sortLabel: "Jera Bisa",
      filterEra: "Gwamnati / Zamani",
      filterSector: "Bangare",
      filterLga: "Karamar Hukuma / Yanki",
      filterLifecycle: "Matakin Aiki",
      filterStatus: "Matsayin Tabbaci",
      lifecycleHeading: "Matakan Rayuwar Aiki Guda Bakwai",
      financialHeading: "Bayanan Kudade Bisa Rabe-Rabe",
      financialEmptyNote:
        "Ba a tabbatar da ainihin kasafin kudi, kudin kwangila, ko ainihin kudin da aka kashe don wannan aikin ba tukuna. Ba a kirkirar alkaluman kudi.",
      attributionHeading: "Hukumomi da Nauyin Aiwatarwa",
      narrativeHeading: "Tsararren Bayanin Tarihi",
      presentStatusBanner: "Halin da Aikin Ke Ciki a Yau (Daban da Lokacin Mulki)",
      evidenceHeading: "Hujjoji da Bayanai Masu Alaka",
    },
    library: {
      heading: "Dakin Takardu, Jawabai da Kafafen Yada Labarai",
      intro:
        "Ma'ajiyar takardun hukumomi, jawabai, rahotannin jaridu, binciken masana, da rahotannin tantance gaskiya tare da tsarin ciro tushe na APA, Chicago, da MLA.",
      filterCategory: "Rukunin Takarda",
      filterTier: "Darajar Tushe",
      filterLanguage: "Harshe",
      filterStatus: "Matsayin Tabbaci",
      openReader: "Bude a Makarantar Takarda",
      englishTab: "Rubutun Ingilishi",
      hausaTab: "Fassarar / Bayanin Hausa",
      citationExportHeading: "Ciro Tushen Bayani na Bincike",
      copyrightNoticeHeading: "Haƙƙin Mallaka da Asalin Takarda",
      metadataHeading: "Allon Bayanan Takarda",
    },
    methodology: {
      heading: "Ka'idojin Bincike da Tace Bayanai",
      intro:
        "Wannan ma'ajiya tana aiki ne a matsayin cibiyar tarihi marar son kai. Wadannan ka'idoji goma sha biyu suna bayyana yadda ake rarrabe darajar tushe, tantance kwanakin wata, rarrabe bayanan kudi, da adana muhawarori.",
      submitHeading: "Aika Hujjar Tarihi ko Nemi Gyara",
      submitPrototypeNotice:
        "Fom din Gwaji: Yana tantance cikar bayani a na'urar mai amfani. Ajiyar bayanai ta ainihi tana jiran amincewar kunna Supabase.",
    },
    admin: {
      heading: "Teburin Gudanarwa da Binciken Edita",
      prototypeBannerTitle: "Sanarwar Samfurin Gwaji — Ba Tsaron Ainihi Ba Ne",
      prototypeBannerBody:
        "Wannan shafin yana nuna yadda tsarin Mai Bincike, Edita, da Babban Mai Adana Tarihi zai yi aiki. Sauya matsayi a nan ba tsaron ainihi ba ne. Aiki na hakika yana bukatar Supabase Auth da Row Level Security (RLS).",
      activeRoleLabel: "Matsayin Gwaji (Samfurin Dubawa)",
    },
    footer: {
      mission:
        "Cibiyar tarihin jama'a ta zamani mai zaman kanta don tsara sahihan takardu da hujjojin aikin gwamnati a Jihar Kano da Najeriya.",
      neutralityNote:
        "Sanarwar Rashin Son Kai: Wannan ba shafin yakin neman zabe ba ne ko dandalin jam'iyya. Ana adana nasarori da muhawarori baki daya tare da sahihan tushe.",
      repositoryMode:
        "Tushen Bayanai na Yanzu: Ma'ajiyar Ci Gaba ta Gida (An shirya tsarin Supabase PostgreSQL da Cloudflare R2 kuma ana jiran izini).",
    },
  },
};
