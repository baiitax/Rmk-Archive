import type {
  FinancialRegisterSection,
  HistoricalCareerRole,
  LgaRegisterSection,
  PresentDayDevelopmentValueAssessment,
  ProgrammeBeneficiaryItem,
  ProvisionalDisputedRecordsSection,
  QualityControlAuditSection,
} from "@/types/master-register";

export const LGA_REGISTER: LgaRegisterSection = {
  introNote:
    "Every Local Government Area in Kano State (01. Ajingi through 44. Wudil) is documented below, separating Administration A (1999–2003) and Administration B (2011–2015) interventions. Statewide 44-LGA capital rollouts (5-km dualised township roads, 44 technical/model schools, CRC works, school feeding, KASCO inputs, and immunisation) are recorded per LGA without double-counting statewide pools.",
  spatialDistributionSynthesis:
    "Tier 1 (8 Metropolitan LGAs) captured the highest density of standalone capital assets (3 flyovers, 2 underpasses, 2 specialist hospitals, NWU, First Lady's College, 3 satellite cities, Wuju-Wuju). Tier 2 (21 Non-Metro Institutional/Corridor LGAs) anchored ADUSTECH Wudil, 13 rural specialised institutes, Madobi Nursing School, Tiga/Challawa Hydro IPPs, and regional waterworks/hospitals. Tier 3 (15 Rural LGAs) are documented primarily via 44-LGA statewide programmes and represent the highest priority for physical LGA Secretariat archival retrieval.",
  lgas: [
    {
      lgaNumber: 1,
      lgaCode: "KN-LGA-01",
      lgaName: "Ajingi",
      senatorialZone: "Kano South",
      spatialTier: "Tier 3 (Rural Statewide-Coverage Priority)",
      adminAInterventions:
        "SPEB/UBE primary classroom works; KASCO fertiliser; NPI immunisation. (Site list: Not established)",
      adminBInterventionsAndStatus:
        "5-km dualised township road (status at May 2015 disputed); Model technical/secondary school; CRC works; statewide school feeding & Gates–Dangote immunisation.",
      sourcePage: 28,
    },
    {
      lgaNumber: 2,
      lgaCode: "KN-LGA-02",
      lgaName: "Albasu",
      senatorialZone: "Kano South",
      spatialTier: "Tier 3 (Rural Statewide-Coverage Priority)",
      adminAInterventions:
        "SPEB/UBE primary works; KASCO agricultural support; NPI immunisation.",
      adminBInterventionsAndStatus:
        "5-km dualised township road (status disputed); Model school; CRC works; statewide feeding, uniforms & immunisation.",
      sourcePage: 28,
    },
    {
      lgaNumber: 3,
      lgaCode: "KN-LGA-03",
      lgaName: "Bagwai",
      senatorialZone: "Kano North",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions:
        "Watari Regional Waterworks & Watari Irrigation Project rehabilitation/support.",
      adminBInterventionsAndStatus:
        "Watari 50 MLD Regional Waterworks restoration (2012–2013); 5-km township road; Model school & CRC works.",
      sourcePage: 28,
    },
    {
      lgaNumber: 4,
      lgaCode: "KN-LGA-04",
      lgaName: "Bebeji",
      senatorialZone: "Kano South",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions: "GTC Bagauda rehabilitation & workshop support.",
      adminBInterventionsAndStatus:
        "Tiga 10 MW Hydro IPP (with Rano axis); Film Institute Tiga; Fisheries, Livestock & Horticulture Institutes (Bagauda); 5-km road & Model school.",
      sourcePage: 28,
    },
    {
      lgaNumber: 5,
      lgaCode: "KN-LGA-05",
      lgaName: "Bichi",
      senatorialZone: "Kano North",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions:
        "Bichi General Hospital rehabilitation; Watari water/irrigation corridor support.",
      adminBInterventionsAndStatus:
        "Bichi General Hospital support; Bichi 5-km dualised road (completed under Gov. Yusuf by Jul 2026); Model school & CRC works. (Federal FCE Bichi excluded)",
      sourcePage: 28,
    },
    {
      lgaNumber: 6,
      lgaCode: "KN-LGA-06",
      lgaName: "Bunkure",
      senatorialZone: "Kano South",
      spatialTier: "Tier 3 (Rural Statewide-Coverage Priority)",
      adminAInterventions:
        "KASCO fertiliser; KNARDA extension; SPEB/UBE works. (Federal HJRBDA canals excluded)",
      adminBInterventionsAndStatus:
        "5-km dualised township road (status disputed); Model school; CRC works; statewide welfare rollout.",
      sourcePage: 28,
    },
    {
      lgaNumber: 7,
      lgaCode: "KN-LGA-07",
      lgaName: "Dala",
      senatorialZone: "Kano Central / Metro",
      spatialTier: "Tier 1 (Metropolitan)",
      adminAInterventions:
        "Goron Dutse reservoir maintenance; Central Abattoir (Kofar Mazugal) support; Jakara desilting & metro road maintenance.",
      adminBInterventionsAndStatus:
        "Jakara/Wuju-Wuju 6.67 km corridor (Dala section); Model Tsangaya School, Dandinshe; Watari 50 MLD northern water reticulation; 5-km urban road & CRC works.",
      sourcePage: 28,
    },
    {
      lgaNumber: 8,
      lgaCode: "KN-LGA-08",
      lgaName: "Dambatta",
      senatorialZone: "Kano North",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions:
        "Audu Bako College of Agriculture support; Tomas Irrigation maintenance; Dambatta General Hospital & shelterbelts.",
      adminBInterventionsAndStatus:
        "Audu Bako College & General Hospital support; 5-km dualised township road; Model school & CRC works.",
      sourcePage: 29,
    },
    {
      lgaNumber: 9,
      lgaCode: "KN-LGA-09",
      lgaName: "Dawakin Kudu",
      senatorialZone: "Kano Central",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions:
        "Science Secondary School Dawakin Kudu & General Hospital rehabilitations.",
      adminBInterventionsAndStatus:
        "Kwankwasiyya City (Zaria Rd axis) & Amana City (Maiduguri Rd axis) (part of >₦45bn 3-city pool); 5-km road; Hospital & Model school works.",
      sourcePage: 29,
    },
    {
      lgaNumber: 10,
      lgaCode: "KN-LGA-10",
      lgaName: "Dawakin Tofa",
      senatorialZone: "Kano North",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions:
        "Science Secondary School Dawakin Tofa & General Hospital rehabs; Dawanau Grain Market support.",
      adminBInterventionsAndStatus:
        "Watari water pipeline corridor; Dawanau support; Dawakin Tofa 5-km road (commissioned Jan 2025 under Gov. Yusuf); Entrepreneurship Inst. & Model school.",
      sourcePage: 29,
    },
    {
      lgaNumber: 11,
      lgaCode: "KN-LGA-11",
      lgaName: "Doguwa",
      senatorialZone: "Kano South",
      spatialTier: "Tier 3 (Rural Statewide-Coverage Priority)",
      adminAInterventions: "SPEB/UBE primary works; KASCO inputs; NPI immunisation.",
      adminBInterventionsAndStatus:
        "5-km dualised township road (Riruwai/Doguwa; status disputed); Model school; CRC works; statewide welfare rollout.",
      sourcePage: 29,
    },
    {
      lgaNumber: 12,
      lgaCode: "KN-LGA-12",
      lgaName: "Fagge",
      senatorialZone: "Kano Central / Metro",
      spatialTier: "Tier 1 (Metropolitan)",
      adminAInterventions:
        "Sabon Gari, Kantin Kwari & Singer markets support; metropolitan arterial road maintenance.",
      adminBInterventionsAndStatus:
        "Chief Olusegun Obasanjo Flyover; 2-km Murtala Mohammed Flyover (~20% built 2015; finished 2018); Kantin Kwari expansion; Wuju-Wuju (Fagge section); Zungeru Rd; NAFDAC ₦600m fake drugs destruction.",
      sourcePage: 29,
    },
    {
      lgaNumber: 13,
      lgaCode: "KN-LGA-13",
      lgaName: "Gabasawa",
      senatorialZone: "Kano North",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions:
        "Northern afforestation shelterbelts; SPEB works; KASCO inputs.",
      adminBInterventionsAndStatus:
        "Kano State Corporate Security Institute, Gabasawa (Phase III expansion 2026 under Gov. Yusuf); 5-km road; Model school & CRC works.",
      sourcePage: 29,
    },
    {
      lgaNumber: 14,
      lgaCode: "KN-LGA-14",
      lgaName: "Garko",
      senatorialZone: "Kano South",
      spatialTier: "Tier 3 (Rural Statewide-Coverage Priority)",
      adminAInterventions:
        "SPEB/UBE primary works; KASCO fertiliser; NPI immunisation.",
      adminBInterventionsAndStatus:
        "5-km dualised township road (status disputed); Model school; CRC works; statewide welfare rollout.",
      sourcePage: 29,
    },
    {
      lgaNumber: 15,
      lgaCode: "KN-LGA-15",
      lgaName: "Garun Mallam",
      senatorialZone: "Kano Central",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions:
        "KASCO fertiliser; KNARDA extension; SPEB/UBE works. (Federal HJRBDA canals excluded)",
      adminBInterventionsAndStatus:
        "Irrigation Institute, Kadawa (revived 2025); Farm Mechanisation Institute, Kadawa; 5-km road; Model school & CRC works.",
      sourcePage: 29,
    },
    {
      lgaNumber: 16,
      lgaCode: "KN-LGA-16",
      lgaName: "Gaya",
      senatorialZone: "Kano South",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions: "Gaya General Hospital rehabilitation & support.",
      adminBInterventionsAndStatus:
        "Gaya General Hospital upgrading; Gaya 5-km dualised road (commissioned Dec 2025 under Gov. Yusuf); Model school & CRC works.",
      sourcePage: 29,
    },
    {
      lgaNumber: 17,
      lgaCode: "KN-LGA-17",
      lgaName: "Gezawa",
      senatorialZone: "Kano Central",
      spatialTier: "Tier 3 (Rural Statewide-Coverage Priority)",
      adminAInterventions: "SPEB/UBE primary works; KASCO inputs; NPI immunisation.",
      adminBInterventionsAndStatus:
        "5-km dualised township road (status disputed); Model school; CRC works; statewide welfare rollout.",
      sourcePage: 29,
    },
    {
      lgaNumber: 18,
      lgaCode: "KN-LGA-18",
      lgaName: "Gwale",
      senatorialZone: "Kano Central / Metro",
      spatialTier: "Tier 1 (Metropolitan)",
      adminAInterventions:
        "AKCILS support; Dorayi Rehabilitation Centre & Ja'en/Kabuwaya housing estate management.",
      adminBInterventionsAndStatus:
        "Kofar Kabuga & Gadon Kaya Underpasses (awarded 2014; completed under Ganduje); Sheikh Ja'afar & Gwarzo Rd dualisations; Mahaha Sports Complex (Kofar Na'isa); AKCILS & CRC works.",
      sourcePage: 29,
    },
    {
      lgaNumber: 19,
      lgaCode: "KN-LGA-19",
      lgaName: "Gwarzo",
      senatorialZone: "Kano North",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions:
        "School of Environmental Studies (Kano Poly) & Gwarzo General Hospital support.",
      adminBInterventionsAndStatus:
        "Hospital & Polytechnic support; Gwarzo 5-km dualised road (commissioned 10 Jul 2024 under Gov. Yusuf); Model school & CRC works.",
      sourcePage: 29,
    },
    {
      lgaNumber: 20,
      lgaCode: "KN-LGA-20",
      lgaName: "Kabo",
      senatorialZone: "Kano North",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions: "SPEB/UBE primary works; KASCO inputs; NPI immunisation.",
      adminBInterventionsAndStatus:
        "Artisan Fisheries Institute, Magaga (revived 2025); Gwarzo Rd / NWU corridor linkages; 5-km road; Model school & CRC works.",
      sourcePage: 29,
    },
    {
      lgaNumber: 21,
      lgaCode: "KN-LGA-21",
      lgaName: "Kano Municipal",
      senatorialZone: "Kano Central / Metro",
      spatialTier: "Tier 1 (Metropolitan)",
      adminAInterventions:
        "Rumfa College & GGSS Shekara rehabs; Murtala Muhammed & Hasiya Bayero hospitals; Sani Abacha Stadium & Kano Pillars; Kurmi & Sharada support.",
      adminBInterventionsAndStatus:
        "Rabiu Musa Kwankwaso Flyover (Kofar Nasarawa); Northwest University City Campus; Wuju-Wuju (KMC section); Hospital & Stadium upgrades; Arterial dualisations; Emir Sanusi II appointment (Jun 2014).",
      sourcePage: 30,
    },
    {
      lgaNumber: 22,
      lgaCode: "KN-LGA-22",
      lgaName: "Karaye",
      senatorialZone: "Kano South",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions:
        "Kusalla Water Supply Scheme maintenance & support.",
      adminBInterventionsAndStatus:
        "Challawa Gorge Dam Hydro IPP (6 MW) (part of ₦14.2bn pledge; ~65% complete 2026); 5-km road; Model school & CRC works.",
      sourcePage: 30,
    },
    {
      lgaNumber: 23,
      lgaCode: "KN-LGA-23",
      lgaName: "Kibiya",
      senatorialZone: "Kano South",
      spatialTier: "Tier 3 (Rural Statewide-Coverage Priority)",
      adminAInterventions: "SPEB/UBE primary works; KASCO inputs; NPI immunisation.",
      adminBInterventionsAndStatus:
        "5-km dualised township road (status disputed); Model school; CRC works; statewide welfare rollout.",
      sourcePage: 30,
    },
    {
      lgaNumber: 24,
      lgaCode: "KN-LGA-24",
      lgaName: "Kiru",
      senatorialZone: "Kano South",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions:
        "Madobi–Yako–Kiru road rehabilitation (Admin A phase).",
      adminBInterventionsAndStatus:
        "Kano State Reformatory Institute, Kiru (revived 2025); 5-km township road; Model school & CRC works.",
      sourcePage: 30,
    },
    {
      lgaNumber: 25,
      lgaCode: "KN-LGA-25",
      lgaName: "Kumbotso",
      senatorialZone: "Kano Central / Metro",
      spatialTier: "Tier 1 (Metropolitan)",
      adminAInterventions:
        "Challawa Waterworks rehab; Kano State COE Kumbotso (Sa'adatu Rimi) support; Mariri Centre & Challawa Industrial Estate support.",
      adminBInterventionsAndStatus:
        "Challawa Waterworks rehab (₦270m) & 2 KVA gens (₦113m, 2014); Kwankwasiyya City; Kanawa Economic City planning; Zaria Rd & Panshekara–Madobi corridor works.",
      sourcePage: 30,
    },
    {
      lgaNumber: 26,
      lgaCode: "KN-LGA-26",
      lgaName: "Kunchi",
      senatorialZone: "Kano North",
      spatialTier: "Tier 3 (Rural Statewide-Coverage Priority)",
      adminAInterventions:
        "Northern afforestation shelterbelts; SPEB works; KASCO inputs.",
      adminBInterventionsAndStatus:
        "5-km dualised township road (status disputed); Model school; CRC works; statewide welfare rollout.",
      sourcePage: 30,
    },
    {
      lgaNumber: 27,
      lgaCode: "KN-LGA-27",
      lgaName: "Kura",
      senatorialZone: "Kano Central",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions:
        "Kura General Hospital rehab; KASCO agricultural support. (Federal HJRBDA excluded)",
      adminBInterventionsAndStatus:
        "Kano Informatics Institute, Kura; Kano State Sports Institute, Karfi; Kano State Driving Institute; 5-km road; Hospital & Model school works.",
      sourcePage: 30,
    },
    {
      lgaNumber: 28,
      lgaCode: "KN-LGA-28",
      lgaName: "Madobi",
      senatorialZone: "Kano Central",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions:
        "Madobi–Yako–Kiru road rehabilitation (Admin A phase).",
      adminBInterventionsAndStatus:
        "School of Nursing, Madobi (NMCN-accredited); Madobi General & Kwankwaso Cottage Hospital support; Madobi–Panshekara & Kwankwaso Township roads; 5-km road. (Private Nafisatu College excluded)",
      sourcePage: 30,
    },
    {
      lgaNumber: 29,
      lgaCode: "KN-LGA-29",
      lgaName: "Makoda",
      senatorialZone: "Kano North",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions:
        "Tomas Irrigation maintenance; northern shelterbelts.",
      adminBInterventionsAndStatus:
        "Kano State Poultry Institute, Tukui (revived 2025); 5-km road; Model school & CRC works.",
      sourcePage: 30,
    },
    {
      lgaNumber: 30,
      lgaCode: "KN-LGA-30",
      lgaName: "Minjibir",
      senatorialZone: "Kano Central",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions: "SPEB/UBE primary works; KASCO inputs; NPI immunisation.",
      adminBInterventionsAndStatus:
        "Bandirawo City northern approach corridor (Ungogo/Minjibir axis); 5-km road; Model school & CRC works.",
      sourcePage: 30,
    },
    {
      lgaNumber: 31,
      lgaCode: "KN-LGA-31",
      lgaName: "Nassarawa",
      senatorialZone: "Kano Central / Metro",
      spatialTier: "Tier 1 (Metropolitan)",
      adminAInterventions:
        "M.A. Wase & Sir Sunusi hospitals; Audu Bako Secretariat, Govt House, Kano Poly, Bompai Industrial & ARTV Hotoro support.",
      adminBInterventionsAndStatus:
        "Giginyu Specialist Hospital (completed under Ganduje); First Lady's College (Magwan); Hospitality Institute (Daula); Ministry of Higher Ed; Hadejia/Maiduguri/Airport Rd upgrades.",
      sourcePage: 30,
    },
    {
      lgaNumber: 32,
      lgaCode: "KN-LGA-32",
      lgaName: "Rano",
      senatorialZone: "Kano South",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions:
        "SORTED (Kano Poly) Rano & Rano General Hospital support.",
      adminBInterventionsAndStatus:
        "SORTED & Hospital support; Tiga Dam catchment (10 MW Hydro IPP); 5-km road; Model school & CRC works. (Private KDF solar school excluded)",
      sourcePage: 30,
    },
    {
      lgaNumber: 33,
      lgaCode: "KN-LGA-33",
      lgaName: "Rimin Gado",
      senatorialZone: "Kano North",
      spatialTier: "Tier 3 (Rural Statewide-Coverage Priority)",
      adminAInterventions: "SPEB/UBE primary works; KASCO inputs; NPI immunisation.",
      adminBInterventionsAndStatus:
        "5-km dualised township road (status disputed); Model school; CRC works; statewide welfare rollout.",
      sourcePage: 31,
    },
    {
      lgaNumber: 34,
      lgaCode: "KN-LGA-34",
      lgaName: "Rogo",
      senatorialZone: "Kano South",
      spatialTier: "Tier 3 (Rural Statewide-Coverage Priority)",
      adminAInterventions: "SPEB/UBE primary works; KASCO inputs; NPI immunisation.",
      adminBInterventionsAndStatus:
        "5-km dualised township road (status disputed); Model school; CRC works; statewide welfare rollout.",
      sourcePage: 31,
    },
    {
      lgaNumber: 35,
      lgaCode: "KN-LGA-35",
      lgaName: "Shanono",
      senatorialZone: "Kano North",
      spatialTier: "Tier 3 (Rural Statewide-Coverage Priority)",
      adminAInterventions: "SPEB/UBE primary works; KASCO inputs; NPI immunisation.",
      adminBInterventionsAndStatus:
        "5-km dualised township road (status disputed); Model school; CRC works; statewide welfare rollout.",
      sourcePage: 31,
    },
    {
      lgaNumber: 36,
      lgaCode: "KN-LGA-36",
      lgaName: "Sumaila",
      senatorialZone: "Kano South",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions: "Sumaila General Hospital rehabilitation & support.",
      adminBInterventionsAndStatus:
        "Sumaila General Hospital upgrading; 5-km dualised township road; Model school & CRC works.",
      sourcePage: 31,
    },
    {
      lgaNumber: 37,
      lgaCode: "KN-LGA-37",
      lgaName: "Takai",
      senatorialZone: "Kano South",
      spatialTier: "Tier 3 (Rural Statewide-Coverage Priority)",
      adminAInterventions: "SPEB/UBE primary works; KASCO inputs; NPI immunisation.",
      adminBInterventionsAndStatus:
        "5-km dualised township road (status disputed); Model school; CRC works; statewide welfare rollout.",
      sourcePage: 31,
    },
    {
      lgaNumber: 38,
      lgaCode: "KN-LGA-38",
      lgaName: "Tarauni",
      senatorialZone: "Kano Central / Metro",
      spatialTier: "Tier 1 (Metropolitan)",
      adminAInterventions:
        "Kundila & Zoo Road inherited estate management; Kano Poly (School of Tech) & CAS support. (Federal AKTH excluded)",
      adminBInterventionsAndStatus:
        "Zoo Road Paediatric Hospital (completed under Ganduje); Zaria Rd & Zoo Rd dualisations; Kano Poly, CAS & CRC ward works.",
      sourcePage: 31,
    },
    {
      lgaNumber: 39,
      lgaCode: "KN-LGA-39",
      lgaName: "Tofa",
      senatorialZone: "Kano North",
      spatialTier: "Tier 3 (Rural Statewide-Coverage Priority)",
      adminAInterventions: "SPEB/UBE primary works; KASCO inputs; NPI immunisation.",
      adminBInterventionsAndStatus:
        "5-km dualised township road (status disputed); Model school; CRC works; statewide welfare rollout.",
      sourcePage: 31,
    },
    {
      lgaNumber: 40,
      lgaCode: "KN-LGA-40",
      lgaName: "Tsanyawa",
      senatorialZone: "Kano North",
      spatialTier: "Tier 3 (Rural Statewide-Coverage Priority)",
      adminAInterventions:
        "Northern afforestation shelterbelts; SPEB works; KASCO inputs.",
      adminBInterventionsAndStatus:
        "5-km dualised township road (status disputed); Model school; CRC works; statewide welfare rollout.",
      sourcePage: 31,
    },
    {
      lgaNumber: 41,
      lgaCode: "KN-LGA-41",
      lgaName: "Tudun Wada",
      senatorialZone: "Kano South",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions:
        "Tudun Wada General Hospital rehabilitation & support.",
      adminBInterventionsAndStatus:
        "Tudun Wada General Hospital upgrading; 5-km dualised township road; Model school & CRC works.",
      sourcePage: 31,
    },
    {
      lgaNumber: 42,
      lgaCode: "KN-LGA-42",
      lgaName: "Ungogo",
      senatorialZone: "Kano Central / Metro",
      spatialTier: "Tier 1 (Metropolitan)",
      adminAInterventions:
        "GTC Ungogo rehabilitation & workshop support. (Federal BUK New Site excluded)",
      adminBInterventionsAndStatus:
        "Bandirawo City satellite estate; Watari 50 MLD northern water supply; Katsina Rd expansion; NWU Permanent Site border; 5-km road & CRC works.",
      sourcePage: 31,
    },
    {
      lgaNumber: 43,
      lgaCode: "KN-LGA-43",
      lgaName: "Warawa",
      senatorialZone: "Kano Central",
      spatialTier: "Tier 3 (Rural Statewide-Coverage Priority)",
      adminAInterventions: "SPEB/UBE primary works; KASCO inputs; NPI immunisation.",
      adminBInterventionsAndStatus:
        "5-km dualised township road (status disputed); Model school; CRC works; statewide welfare rollout.",
      sourcePage: 31,
    },
    {
      lgaNumber: 44,
      lgaCode: "KN-LGA-44",
      lgaName: "Wudil",
      senatorialZone: "Kano South",
      spatialTier: "Tier 2 (Non-Metro Institutional/Corridor)",
      adminAInterventions:
        "KUT (now ADUSTECH) Wudil founding & campus; Wudil Waterworks rehab; Wudil/KUT access roads; General Hospital & GTC Wudil. (Federal Police Academy excluded)",
      adminBInterventionsAndStatus:
        "KUST/ADUSTECH Wudil expansion; 5-km dualised township road; General Hospital & Model school / CRC works.",
      sourcePage: 31,
    },
  ],
};

export const PROGRAMMES_AND_BENEFICIARIES: ProgrammeBeneficiaryItem[] = [
  {
    id: "PRG-A-01",
    programmeName: "Domestic Tertiary Scholarship & Bursary Programme",
    administrationCode: "ADMIN_A",
    adminAndDatesRaw: "Admin A 1999–2003",
    dates: "1999–2003",
    verifiedOutputsAndBeneficiaries:
      "Bursaries sustained & arrears cleared statewide; exact headcount not established.",
    verificationStatus: "Multiple secondary sources",
    sourcePage: 32,
  },
  {
    id: "PRG-A-02",
    programmeName: "Free Basic/Secondary Tuition & WAEC/NECO Sponsorship",
    administrationCode: "ADMIN_A",
    adminAndDatesRaw: "Admin A 1999–2003",
    dates: "1999–2003",
    verifiedOutputsAndBeneficiaries:
      "Tuition waived; exam fees sponsored (NECO from 2000); annual counts unverified.",
    verificationStatus: "Multiple secondary sources",
    sourcePage: 32,
  },
  {
    id: "PRG-A-03",
    programmeName: "NPI Polio, Roll Back Malaria & KSACA Campaigns",
    administrationCode: "ADMIN_A",
    adminAndDatesRaw: "Admin A 1999–2003",
    dates: "1999–2003",
    verifiedOutputsAndBeneficiaries:
      "Continuous statewide polio immunisation prior to post-May 2003 boycott.",
    verificationStatus: "Independently corroborated",
    sourcePage: 32,
  },
  {
    id: "PRG-A-04",
    programmeName: "KASCO Fertiliser Supply & KNARDA Extension",
    administrationCode: "ADMIN_A",
    adminAndDatesRaw: "Admin A 1999–2003",
    dates: "1999–2003",
    verifiedOutputsAndBeneficiaries:
      "KASCO revitalised for statewide subsidised fertiliser; annual tonnage unverified.",
    verificationStatus: "Independently corroborated",
    sourcePage: 32,
  },
  {
    id: "PRG-B-01",
    programmeName: "Kano State Foreign Scholarship Scheme (14+ Countries)",
    administrationCode: "ADMIN_B",
    adminAndDatesRaw: "Admin B 2011–2015",
    dates: "2011–2015",
    verifiedOutputsAndBeneficiaries:
      "2,600 foreign scholars (incl. 501 postgrad & 100 pilots) at ₦12bn by Nov 2014; post-2015 arrears disputed.",
    verificationStatus: "Independently corroborated (scale)",
    sourcePage: 32,
  },
  {
    id: "PRG-B-02",
    programmeName: "Free Primary School Feeding Programme",
    administrationCode: "ADMIN_B",
    adminAndDatesRaw: "Admin B 2012–2015",
    dates: "2012–2015",
    verifiedOutputsAndBeneficiaries:
      "Daily meals across all 44 LGAs at ₦3.3bn/year (verified Apr 2014).",
    verificationStatus: "Independently corroborated",
    sourcePage: 32,
  },
  {
    id: "PRG-B-03",
    programmeName: "Free School Uniforms, Textbooks & Girls' Buses",
    administrationCode: "ADMIN_B",
    adminAndDatesRaw: "Admin B 2012–2015",
    dates: "2012–2015",
    verifiedOutputsAndBeneficiaries:
      "Statewide uniform/book distribution and dedicated female school buses; unit totals unverified.",
    verificationStatus: "Multiple secondary sources",
    sourcePage: 32,
  },
  {
    id: "PRG-B-04",
    programmeName: "Free Public Education Policy Declaration",
    administrationCode: "ADMIN_B",
    adminAndDatesRaw: "Admin B Dec 2013–2015",
    dates: "Dec 2013–2015",
    verifiedOutputsAndBeneficiaries:
      "Formal tuition-free declaration across state schools and state tertiary campuses.",
    verificationStatus: "Independently corroborated",
    sourcePage: 32,
  },
  {
    id: "PRG-B-05",
    programmeName: "26 Entrepreneurship & Specialised Training Institutes",
    administrationCode: "ADMIN_B",
    adminAndDatesRaw: "Admin B 2012–2015",
    dates: "2012–2015",
    verifiedOutputsAndBeneficiaries:
      "26 campuses built; dormant 2015–2023; post-revival cohorts: 1,130 grads Jul 2025 & 2,260 grads Jan 2026.",
    verificationStatus: "Independently corroborated",
    sourcePage: 32,
  },
  {
    id: "PRG-B-06",
    programmeName: "Youth Entrepreneurship Development Programmes (EDPs)",
    administrationCode: "ADMIN_B",
    adminAndDatesRaw: "Admin B 2011–2015",
    dates: "2011–2015",
    verifiedOutputsAndBeneficiaries:
      "IJRSSH (2018; n=558) confirmed positive asset/savings gains alongside post-grant attrition.",
    verificationStatus: "Independently corroborated",
    sourcePage: 32,
  },
  {
    id: "PRG-B-07",
    programmeName: "Women's Micro-Enterprise Grants (₦10k/₦20k) & Kits",
    administrationCode: "ADMIN_B",
    adminAndDatesRaw: "Admin B 2012–2015",
    dates: "2012–2015",
    verifiedOutputsAndBeneficiaries:
      "LGA cash batches and sewing/grinding machines distributed; audited total unverified.",
    verificationStatus: "Multiple secondary sources",
    sourcePage: 33,
  },
  {
    id: "PRG-B-08",
    programmeName: "Gates–Dangote–DFID Immunisation & Malaria Partnership",
    administrationCode: "ADMIN_B",
    adminAndDatesRaw: "Admin B 2012–2015+",
    dates: "2012–2015+",
    verifiedOutputsAndBeneficiaries:
      "Tripartite MoU (2012) basket funding; aided wild poliovirus eradication (2020); active in 2026.",
    verificationStatus: "Independently corroborated",
    sourcePage: 33,
  },
  {
    id: "PRG-B-09",
    programmeName: "Free Maternal/Child Healthcare & Lafiya Jari",
    administrationCode: "ADMIN_B",
    adminAndDatesRaw: "Admin B 2011–2015",
    dates: "2011–2015",
    verifiedOutputsAndBeneficiaries:
      "₦145m (2014) maternal vote; Lafiya Jari corroborated in 2018 academic review.",
    verificationStatus: "Independently corroborated",
    sourcePage: 33,
  },
  {
    id: "PRG-B-10",
    programmeName: "Joint Kano State–NAFDAC Fake Drugs Campaign",
    administrationCode: "ADMIN_B",
    adminAndDatesRaw: "Admin B 2012–2013",
    dates: "2012–2013",
    verifiedOutputsAndBeneficiaries:
      "₦600 million counterfeit drugs jointly destroyed (Nov 2013).",
    verificationStatus: "Independently corroborated",
    sourcePage: 33,
  },
  {
    id: "PRG-B-11",
    programmeName: "State Mass Wedding Programme (Auren Gata)",
    administrationCode: "ADMIN_B",
    adminAndDatesRaw: "Admin B 2012–2015",
    dates: "2012–2015",
    verifiedOutputsAndBeneficiaries:
      "Multiple cohorts wedded under state social welfare coordination with furniture & start-up grants; cumulative count unverified.",
    verificationStatus: "Independently corroborated",
    sourcePage: 33,
  },
  {
    id: "PRG-B-12",
    programmeName: "Community Re-orientation Committees (CRCs)",
    administrationCode: "ADMIN_B",
    adminAndDatesRaw: "Admin B 2011–2015",
    dates: "2011–2015",
    verifiedOutputsAndBeneficiaries:
      "Direct-labour school, mosque, and cemetery repairs across 484 wards.",
    verificationStatus: "Multiple secondary sources",
    sourcePage: 33,
  },
];

export const FINANCIAL_REGISTER: FinancialRegisterSection = {
  accountingSafeguard:
    "Budget allocations, contract sums, reported expenditures, disputed liabilities, and public debt stocks are non-additive categories and must never be summed together.",
  items: [
    {
      id: "FIN-01",
      projectOrFiscalItem: "Kano State Annual Budget (FY 2012)",
      administrationAndFY: "Admin B / 2012",
      reportedAmount: "₦210.38bn (prop.) / ₦221.62bn (appr.)",
      figureType: "Statutory Annual Budget (₦35.5bn Ed.)",
      verificationStatus: "Independently corroborated",
      sourcePage: 33,
    },
    {
      id: "FIN-02",
      projectOrFiscalItem: "Kano State Annual Budget (FY 2013)",
      administrationAndFY: "Admin B / 2013",
      reportedAmount: "₦235.17bn–₦238.48bn",
      figureType:
        "Statutory Budget (₦175.43bn Cap; ₦62.4bn Infra; ₦24.17bn Ed; ₦9.68bn Agric; ₦2bn Const.)",
      verificationStatus: "Official primary source",
      sourcePage: 33,
    },
    {
      id: "FIN-03",
      projectOrFiscalItem: "Kano State Annual Budget (FY 2014)",
      administrationAndFY: "Admin B / 2014",
      reportedAmount: "₦219.28 billion",
      figureType:
        "Proposed Balanced Budget (68% Cap: ₦148.66bn; Water ₦5.88bn; Inherited Rds ₦4.85bn; Cities >₦10bn; Malaria ₦1.8bn; Immun. ₦459m; Maternal ₦145m)",
      verificationStatus: "Official primary source",
      sourcePage: 33,
    },
    {
      id: "FIN-04",
      projectOrFiscalItem: "Kano State Annual Budget (FY 2015)",
      administrationAndFY: "Admin B / 2015",
      reportedAmount: "₦210.0 billion",
      figureType: "Statutory Budget (₦48.38bn Ed.; shared handover year)",
      verificationStatus: "Independently corroborated",
      sourcePage: 34,
    },
    {
      id: "FIN-05",
      projectOrFiscalItem: "Kwankwasiyya, Amana & Bandirawo Cities",
      administrationAndFY: "Admin B / 2012–15",
      reportedAmount: "Over ₦45.0 billion",
      figureType: "Reported Cumulative Expenditure (3 cities combined)",
      verificationStatus: "Independently corroborated",
      sourcePage: 34,
    },
    {
      id: "FIN-06",
      projectOrFiscalItem: "Foreign Scholarship Scheme (2,600 Scholars)",
      administrationAndFY: "Admin B / 2011–14",
      reportedAmount: "₦12.0 billion (incl. ~US$10m pilots est.)",
      figureType: "Reported 3-Year Expenditure (post-2015 arrears disputed)",
      verificationStatus: "Official statement",
      sourcePage: 34,
    },
    {
      id: "FIN-07",
      projectOrFiscalItem: "Free Primary School Feeding Programme",
      administrationAndFY: "Admin B / 2013–14",
      reportedAmount: "₦3.3 billion / year",
      figureType: "Reported Annual Programme Expenditure",
      verificationStatus: "Independently corroborated",
      sourcePage: 34,
    },
    {
      id: "FIN-08",
      projectOrFiscalItem: "Security Logistics & Multi-Agency Support",
      administrationAndFY: "Admin B / 2012–13",
      reportedAmount: "Over ₦2.5 billion",
      figureType: "Reported 24-Month Expenditure (Jan 2012–Dec 2013)",
      verificationStatus: "Official primary source",
      sourcePage: 34,
    },
    {
      id: "FIN-09",
      projectOrFiscalItem: "Tiga & Challawa Hydro Power IPPs (Combined)",
      administrationAndFY: "Admin B / 2013–14",
      reportedAmount: "₦14.2 billion",
      figureType: "Reported Pledged Combined Project Cost",
      verificationStatus: "Independently corroborated",
      sourcePage: 34,
    },
    {
      id: "FIN-10",
      projectOrFiscalItem: "Wuju-Wuju Road & Jakara Channelisation",
      administrationAndFY: "Admin B / 2013–15",
      reportedAmount: "₦5.0bn–₦5.5bn + >₦3bn comp.",
      figureType: "Reported Contract Sum + Compensation (stalled ~850m)",
      verificationStatus: "Corroborated (variance kept)",
      sourcePage: 34,
    },
    {
      id: "FIN-11",
      projectOrFiscalItem: "2-km Murtala Mohammed Way Flyover",
      administrationAndFY: "Admin B / 2014–18",
      reportedAmount: "Approx. ₦10.0 billion",
      figureType: "Reported Cross-Administration Cost (Kwankwaso/Ganduje)",
      verificationStatus: "Reported (split unverified)",
      sourcePage: 34,
    },
    {
      id: "FIN-12",
      projectOrFiscalItem: "44-LGA 5-Km Township Roads (Liability Claim)",
      administrationAndFY: "Admin B / 2012–15",
      reportedAmount: "₦54.41 billion",
      figureType: "Disputed Uncompleted Contract Liability Allegation",
      verificationStatus: "Disputed",
      sourcePage: 34,
    },
    {
      id: "FIN-13",
      projectOrFiscalItem: "Kano State Public Debt Stock (DMO Snapshot)",
      administrationAndFY: "Admin B / 2011–15",
      reportedAmount: "US$59.8m Ext (Jun 2015); ₦5.87bn–₦65bn Dom",
      figureType: "Official DMO Debt Stock (Dec 2015 spans 7 mos. Ganduje)",
      verificationStatus: "Independently corroborated",
      sourcePage: 34,
    },
    {
      id: "FIN-14",
      projectOrFiscalItem: "Monthly IGR Expansion Claim",
      administrationAndFY: "Admin B / 2011–13",
      reportedAmount: "₦500m to ₦2.0bn / month",
      figureType: "Official Revenue Performance Claim (Aug 2013)",
      verificationStatus: "Reported (NBS audit needed)",
      sourcePage: 34,
    },
  ],
};

export const HISTORICAL_CAREER_REGISTER: HistoricalCareerRole[] = [
  {
    order: 1,
    id: "CAR-01",
    officeOrPublicRole: "Water Engineer / Principal Water Engineer (WRECA)",
    exactDates: "1975 – 1992",
    jurisdiction: "Kano State Civil Service",
    keyResponsibilitiesAndDocumentaryRecord:
      "17-year civil engineering career executing dam and waterworks projects before entering politics.",
    sourcePage: 34,
  },
  {
    order: 2,
    id: "CAR-02",
    officeOrPublicRole: "Member & Deputy Speaker, House of Representatives",
    exactDates: "5 Dec 1992 – 17 Nov 1993",
    jurisdiction: "Madobi Federal Constituency (SDP, 3rd Republic)",
    keyResponsibilitiesAndDocumentaryRecord:
      "Elected Deputy Speaker alongside Speaker Agunwa Anaekwe until dissolution by military coup on 17 Nov 1993.",
    sourcePage: 35,
  },
  {
    order: 3,
    id: "CAR-03",
    officeOrPublicRole: "Delegate, National Constitutional Conference",
    exactDates: "1994 – 1995",
    jurisdiction: "Kano State Delegate (Abuja)",
    keyResponsibilitiesAndDocumentaryRecord:
      "Contributed to deliberations on federalism, power rotation, and state-local governance; aligned with PDM network.",
    sourcePage: 35,
  },
  {
    order: 4,
    id: "CAR-04",
    officeOrPublicRole: "Governor of Kano State (Admin A)",
    exactDates: "29 May 1999 – 29 May 2003",
    jurisdiction: "Kano State (PDP)",
    keyResponsibilitiesAndDocumentaryRecord:
      "Founded KUT Wudil, established KANSIEC & Censorship Board (2001), and executed school, water, hospital, and road rehabilitations; lost 2003 re-election to Ibrahim Shekarau.",
    sourcePage: 35,
  },
  {
    order: 5,
    id: "CAR-05",
    officeOrPublicRole: "Minister of Defence, Federal Republic of Nigeria",
    exactDates: "July 2003 – May 2007",
    jurisdiction: "Federal Ministry of Defence (Obasanjo Cabinet)",
    keyResponsibilitiesAndDocumentaryRecord:
      "Oversaw civil-military professionalisation, UNMIL/AMIS peacekeeping, and 2006 Bakassi handover transition. Resigned for 2007 race.",
    sourcePage: 35,
  },
  {
    order: 6,
    id: "CAR-06",
    officeOrPublicRole: "Special Envoy on Somalia and Darfur",
    exactDates: "2007 (to May 2007)",
    jurisdiction: "Federal Presidency, Abuja",
    keyResponsibilitiesAndDocumentaryRecord:
      "Represented Nigeria on African Union regional peace and humanitarian diplomacy for Darfur and Somalia.",
    sourcePage: 35,
  },
  {
    order: 7,
    id: "CAR-07",
    officeOrPublicRole: "Board Member, NDDC",
    exactDates: "2007/2009 – Jun 2010",
    jurisdiction: "North-West Zone Representative",
    keyResponsibilitiesAndDocumentaryRecord:
      "Appointed by President Yar'Adua; resigned June 2010 citing institutional corruption (start year disputed: 2007 vs. 2009).",
    sourcePage: 35,
  },
  {
    order: 8,
    id: "CAR-08",
    officeOrPublicRole: "Governor of Kano State (Admin B)",
    exactDates: "29 May 2011 – 29 May 2015",
    jurisdiction: "Kano State (PDP / APC)",
    keyResponsibilitiesAndDocumentaryRecord:
      "Capital-intensive governance: NWU Kano, 26 institutes, 3 cities, flyovers/underpasses, 2,600+ foreign scholarships, KAROTA/KARMA.",
    sourcePage: 35,
  },
  {
    order: 9,
    id: "CAR-09",
    officeOrPublicRole: "Senator, 8th National Assembly",
    exactDates: "9 Jun 2015 – 9 Jun 2019",
    jurisdiction: "Kano Central Senatorial District (APC / PDP)",
    keyResponsibilitiesAndDocumentaryRecord:
      "Chairman, Senate Committee on National Planning & Economic Affairs; oversaw MTEF and planning bills; defected to PDP Jul 2018.",
    sourcePage: 35,
  },
  {
    order: 10,
    id: "CAR-10",
    officeOrPublicRole: "National Political Leader (NNPP)",
    exactDates: "Jun 2019 – 28 Nov 2026",
    jurisdiction: "Nigeria (Non-Office Political Role)",
    keyResponsibilitiesAndDocumentaryRecord:
      "2023 NNPP Presidential Candidate (won Kano; 4th nationally); backed Gov. Abba Kabir Yusuf's 2023 victory; national opposition leader ahead of 2027.",
    sourcePage: 35,
  },
];

export const PRESENT_DAY_VALUE_ASSESSMENT: PresentDayDevelopmentValueAssessment =
  {
    assessmentDate: "2026-11-28",
    themes: [
      {
        theme: "Education & Human Capital (Strongest Legacy)",
        assessment:
          "ADUSTECH Wudil (2000/2001; 6 faculties, 58 postgraduate programmes in 2026/27) and Northwest University Kano (2012; legally reverted from YUMSUK on 30 Nov 2024) are permanently operating state universities. Hundreds of 2012–2015 foreign scholars anchor academic, medical, and aviation roles, though post-2015 arrears caused certificate delays and basic education faced renewed classroom deficits by 2024.",
      },
      {
        theme:
          "Infrastructure & Energy (High Metro Durability; Delayed Rural/Utility Completion)",
        assessment:
          "All 3 flyovers, 2 underpasses, and metropolitan boulevards remain indispensable daily arteries. Conversely, Wuju-Wuju stalled for ~10 years until a Dec 2025 ₦47bn Federal/State takeover; multiple 5-km LGA roads required completion under Gov. Yusuf (2024–2026); Tiga 10 MW Hydro IPP targeted Q1 2026 operations via PPP while Challawa Gorge (6 MW) reached ~65% completion in 2026. The 3 satellite cities matured into populated, KSHC-managed estates.",
      },
      {
        theme: "Healthcare & Institutional Persistence",
        assessment:
          "Giginyu and Zoo Road specialist hospitals (finished by Ganduje) operate as vital referral centres; the 2012 Gates–Dangote immunisation framework aided wild poliovirus eradication (2020) and underpins Kano's 2027 Routine Immunization Plan. Statutory state agencies (KANSIEC, Censorship Board, KAROTA, KARMA, Ministry of Higher Education) remain permanent state fixtures.",
      },
      {
        theme: "Skills Institutes & Governance Risk",
        assessment:
          "The 26 specialised institutes suffered an 8-year partisan abandonment (2015–2023) before phased revival under Gov. Yusuf (graduating 1,130 in Jul 2025 and 2,260 in Jan 2026), demonstrating both the durability of the underlying model and the severe taxpayer deadweight loss caused by personalised politics.",
      },
    ],
  };

export const PROVISIONAL_DISPUTED_RECORDS: ProvisionalDisputedRecordsSection = {
  records: [
    {
      id: "PRV-001",
      disputedOrUncertainItem: "Challawa Gorge Hydro Capacity (6 MW vs. 25 MW)",
      natureOfConflictOrUncertainty:
        "Early 2013–15 press cited 25 MW; Nov 2024 official MOW&H EOI specifies 6 MW (2×3 MW) rainy / 2–3 MW dry.",
      requiredVerification:
        "Original 2013 KHEDCO turbine procurement specification.",
      sourcePage: 36,
    },
    {
      id: "PRV-002",
      disputedOrUncertainItem: "Tiga Dam LGA Boundary (Bebeji vs. Rano)",
      natureOfConflictOrUncertainty:
        "Tiga town is in Bebeji LGA; Nov 2024 MOW&H EOI locates Tiga Dam in Rano LGA.",
      requiredVerification: "Kano Ministry of Land geodetic boundary map.",
      sourcePage: 36,
    },
    {
      id: "PRV-003",
      disputedOrUncertainItem: '"Zero Borrowing" Claim vs. DMO Debt',
      natureOfConflictOrUncertainty:
        "Kwankwaso claimed zero borrowing; Africa Check/DMO recorded US$59.8m external (Jun 2015) & ₦5.87bn–₦65bn domestic.",
      requiredVerification:
        "Audited Accountant-General Balance Sheet (29 May 2015).",
      sourcePage: 36,
    },
    {
      id: "PRV-004",
      disputedOrUncertainItem: "44-LGA 5-Km Roads Liability (₦54.41bn)",
      natureOfConflictOrUncertainty:
        "2021 successor probe alleged ₦54.41bn uncompleted liability; Kwankwasiyya officials contest political stalling.",
      requiredVerification:
        "Auditor-General for LGAs JAAC audit & May 2015 valuations.",
      sourcePage: 36,
    },
    {
      id: "PRV-005",
      disputedOrUncertainItem: "Wuju-Wuju Contract Sum (₦5.0bn vs. ₦5.5bn)",
      natureOfConflictOrUncertainty:
        "Dec 2013 Budget Speech cited ₦5.5bn; Dec 2025 press retrospective cited ₦5.0bn.",
      requiredVerification:
        "Signed 2013 Ministry of Works contract & payment vouchers.",
      sourcePage: 36,
    },
    {
      id: "PRV-006",
      disputedOrUncertainItem: "Remaining 11 Specialised Institutes (of 26)",
      natureOfConflictOrUncertainty:
        "15 sites corroborated by name; full roster and individual construction costs of all 26 not digitized online.",
      requiredVerification:
        "2015 Ministry of Higher Education 26-Institute Master Registry.",
      sourcePage: 37,
    },
    {
      id: "PRV-007",
      disputedOrUncertainItem: "CCECC Intra-City Rail MoU (Apr 2013)",
      natureOfConflictOrUncertainty:
        "MoU signed April 2013; never progressed to construction.",
      requiredVerification:
        "Ministry of Works & Transport non-commencement confirmation.",
      sourcePage: 37,
    },
    {
      id: "PRV-008",
      disputedOrUncertainItem: "2004 Judicial Commission White Paper",
      natureOfConflictOrUncertainty:
        "2004 Shekarau White Paper indicted Admin A; interlocutory injunction failed (2006 NWLR); later press claimed clearance.",
      requiredVerification:
        "Certified True Copy of final judgment in Suit No. K/622/04.",
      sourcePage: 37,
    },
    {
      id: "PRV-009",
      disputedOrUncertainItem: "NDDC Board Start Year (2007 vs. 2009)",
      natureOfConflictOrUncertainty:
        "Press profiles cite 2009 appointment; Kwankwaso's 2020 statement implies 2007 prior to June 2010 resignation.",
      requiredVerification:
        "Federal Official Gazette / SGF appointment instrument.",
      sourcePage: 37,
    },
  ],
  priorityUnavailableArchives: [
    "Print text of Landmarks in Kano State (May 1999–May 2002)",
    "1999–2003 & 2011–2015 Ministry contract ledgers and handover notes",
    "44 LGA Secretariat handover books (especially the 15 Tier-3 rural LGAs)",
    "Audited Accountant-General Financial Statements",
    "Scholarship Board 2011–2015 Master Beneficiary Registry",
  ],
};

export const QUALITY_CONTROL_AUDIT: QualityControlAuditSection = {
  summary:
    "All pre-publication quality control and archive audit reconciliation checks passed: both Kano State administrations (1999–2003 and 2011–2015) are strictly isolated alongside Federal Ministry of Defence oversight (2003–2007); all 19 active controlled sectors and 44 LGAs are individually documented without empty sectors or double-counting; out-of-scope records and deprecated taxonomy labels have been removed from the public register; unknown financial sums are explicitly disclosed as 'Not documented in available sources'; conflicting figures are preserved; and every unique canonical record resolves to its own independently searchable detail page.",
  metrics: [
    {
      datasetMetric: "Total Kano State Master Register Rows",
      totalTableRowsAPlusB: "244 (104A + 140B)",
      deduplicatedUniqueTotal: "232 Kano Unique (+ 2 Non-Register = 234 Total)",
      auditReconciliationNotes:
        "12 explicit Admin B cross-category references preserved as secondary sectors and excluded from unique counts; 3 out-of-scope Administration A records excluded during editorial content audit.",
      sourcePage: 37,
    },
    {
      datasetMetric: "Individually Identified Projects",
      totalTableRowsAPlusB: "100 Canonical",
      deduplicatedUniqueTotal: "100 Unique",
      auditReconciliationNotes:
        "Physical facilities, individual institutes, roads, flyovers, underpasses, hospitals, estates, waterworks, and power plants.",
      sourcePage: 37,
    },
    {
      datasetMetric: "Programmes",
      totalTableRowsAPlusB: "98 Canonical",
      deduplicatedUniqueTotal: "98 Unique",
      auditReconciliationNotes:
        "Scholarships, school feeding, health campaigns, EDPs, grants, and multi-LGA service schemes (2 thematic overview dossiers excluded from unique count).",
      sourcePage: 37,
    },
    {
      datasetMetric: "Policy & Institutional Activities",
      totalTableRowsAPlusB: "36 Canonical",
      deduplicatedUniqueTotal: "36 Unique",
      auditReconciliationNotes:
        "Statutory agencies (KANSIEC, KAROTA, KARMA, Ministry of Higher Education), annual budgets, governance reforms, and federal defence administration.",
      sourcePage: 37,
    },
    {
      datasetMetric: "Records Assigned a Single Primary Sector",
      totalTableRowsAPlusB: "234 / 234 (100%)",
      deduplicatedUniqueTotal: "19 Active Controlled Sectors",
      auditReconciliationNotes:
        "Zero unclassified records and zero empty sectors; 161 secondary sector associations tracked separately without inflating unique totals.",
      sourcePage: 37,
    },
    {
      datasetMetric: "Records with Documented Financial Figures",
      totalTableRowsAPlusB: "38 Documented",
      deduplicatedUniqueTotal: "196 Not Documented in Available Sources",
      auditReconciliationNotes:
        "Announced budgets, contract sums, pledges, and reported arrears are strictly separated from audited actual disbursements.",
      sourcePage: 38,
    },
    {
      datasetMetric: "Verification & Completeness Distribution",
      totalTableRowsAPlusB: "32 Verified · 79 Partially · 8 Contested",
      deduplicatedUniqueTotal: "14 Complete · 105 Partial · 103 Awaiting · 12 Incomplete",
      auditReconciliationNotes:
        "114 records marked Pending Primary Source Verification and 1 marked Pending Research are disclosed transparently without fabrication.",
      sourcePage: 38,
    },
    {
      datasetMetric: "Editorial / Duplicate Review Flags",
      totalTableRowsAPlusB: "5 Flagged Records",
      deduplicatedUniqueTotal: "5 Preserved with Explicit Review Notes",
      auditReconciliationNotes:
        "Includes School of Nursing Madobi overlap pair (RMK-B-CAT-05-05 / RMK-B-CAT-09-05) and 3 mixed-scope social/regulatory records flagged for governance confirmation.",
      sourcePage: 38,
    },
  ],
};
