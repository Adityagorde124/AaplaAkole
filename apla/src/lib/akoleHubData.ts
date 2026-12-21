export interface BusRoute {
  id: string;
  destinationEn: string;
  destinationMr: string;
  viaEn: string;
  viaMr: string;
  firstBus: string;
  lastBus: string;
  frequencyEn: string;
  frequencyMr: string;
  timings: string[];
}

export interface TripCircuit {
  id: string;
  titleEn: string;
  titleMr: string;
  durationEn: string;
  durationMr: string;
  bestForEn: string;
  bestForMr: string;
  guideTipEn: string;
  guideTipMr: string;
  stops: {
    time: string;
    placeEn: string;
    placeMr: string;
    noteEn: string;
    noteMr: string;
  }[];
}

export interface MarketRate {
  id: string;
  commodityEn: string;
  commodityMr: string;
  unitEn: string;
  unitMr: string;
  minPrice: string;
  maxPrice: string;
  modalPrice: string;
  trend: "up" | "steady" | "down";
}

export interface JobNotice {
  id: string;
  titleEn: string;
  titleMr: string;
  orgEn: string;
  orgMr: string;
  category: "JOB" | "EXAM" | "SCHOLARSHIP";
  deadline: string;
  eligibilityEn: string;
  eligibilityMr: string;
  applyUrl: string;
}

export interface FestivalEvent {
  id: string;
  nameEn: string;
  nameMr: string;
  monthEn: string;
  monthMr: string;
  locationEn: string;
  locationMr: string;
  descEn: string;
  descMr: string;
}

export interface SchemeGuide {
  id: string;
  nameEn: string;
  nameMr: string;
  deptEn: string;
  deptMr: string;
  eligibilityEn: string[];
  eligibilityMr: string[];
  documentsEn: string[];
  documentsMr: string[];
  portalUrl: string;
}

export const BUS_TIMETABLE: BusRoute[] = [
  {
    id: "bhandardara",
    destinationEn: "Bhandardara / Shendi",
    destinationMr: "भंडारदरा / शेंडी",
    viaEn: "Via Rajur – Randha Falls",
    viaMr: "राजूर – रंधा धबधबा मार्गे",
    firstBus: "06:15 AM",
    lastBus: "07:30 PM",
    frequencyEn: "Every 45 mins",
    frequencyMr: "दर ४५ मिनिटांनी",
    timings: ["06:15 AM", "07:30 AM", "09:00 AM", "10:30 AM", "12:15 PM", "02:00 PM", "04:00 PM", "05:45 PM", "07:30 PM"]
  },
  {
    id: "rajur",
    destinationEn: "Rajur (Tribal Hub)",
    destinationMr: "राजूर",
    viaEn: "Via Indori – Vithe",
    viaMr: "इंदोरी – विठे मार्गे",
    firstBus: "05:45 AM",
    lastBus: "08:30 PM",
    frequencyEn: "Every 30 mins",
    frequencyMr: "दर ३० मिनिटांनी",
    timings: ["05:45 AM", "06:30 AM", "07:45 AM", "09:15 AM", "11:00 AM", "01:00 PM", "03:00 PM", "05:00 PM", "07:00 PM", "08:30 PM"]
  },
  {
    id: "kotul",
    destinationEn: "Kotul / Bramhanwada",
    destinationMr: "कोतूळ / ब्राह्मणवाडा",
    viaEn: "Via Lavhali – Mula Valley",
    viaMr: "लव्हाळी – मुळा खोरे मार्गे",
    firstBus: "06:30 AM",
    lastBus: "07:00 PM",
    frequencyEn: "Every 1 hour",
    frequencyMr: "दर १ तासाने",
    timings: ["06:30 AM", "08:00 AM", "10:00 AM", "12:00 PM", "02:30 PM", "04:30 PM", "07:00 PM"]
  },
  {
    id: "sangamner",
    destinationEn: "Sangamner",
    destinationMr: "संगमनेर",
    viaEn: "Via Kalas – Dhamangaon",
    viaMr: "कळस – धामणगाव मार्गे",
    firstBus: "05:30 AM",
    lastBus: "09:30 PM",
    frequencyEn: "Every 20 mins",
    frequencyMr: "दर २० मिनिटांनी",
    timings: ["05:30 AM", "06:00 AM", "07:00 AM", "08:30 AM", "10:00 AM", "12:00 PM", "02:00 PM", "04:00 PM", "06:30 PM", "09:30 PM"]
  },
  {
    id: "nashik",
    destinationEn: "Nashik (CBS)",
    destinationMr: "नाशिक (CBS)",
    viaEn: "Via Sinnar / Ghoti",
    viaMr: "सिन्नर / घोटी मार्गे",
    firstBus: "06:00 AM",
    lastBus: "06:30 PM",
    frequencyEn: "Every 1.5 hours",
    frequencyMr: "दर १.५ तासाने",
    timings: ["06:00 AM", "07:30 AM", "09:30 AM", "11:30 AM", "02:00 PM", "04:15 PM", "06:30 PM"]
  },
  {
    id: "pune",
    destinationEn: "Pune (Shivajinagar)",
    destinationMr: "पुणे (शिवाजीनगर)",
    viaEn: "Via Sangamner – Narayangaon",
    viaMr: "संगमनेर – नारायणगाव मार्गे",
    firstBus: "05:30 AM",
    lastBus: "04:30 PM",
    frequencyEn: "5 Daily Buses",
    frequencyMr: "दररोज ५ बसेस",
    timings: ["05:30 AM", "07:45 AM", "10:30 AM", "01:30 PM", "04:30 PM"]
  }
];

export const TRIP_CIRCUITS: TripCircuit[] = [
  {
    id: "monsoon-waterfalls",
    titleEn: "Monsoon Waterfall & Dam Circuit",
    titleMr: "पावसाळी धबधबा व धरण सफर",
    durationEn: "1 Day (7:30 AM – 6:30 PM)",
    durationMr: "१ दिवस (सकाळी ७:३० – संध्याकाळी ६:३०)",
    bestForEn: "Families, Nature Photographers & Road Trippers",
    bestForMr: "कुटुंब, निसर्गप्रेमी व छायाचित्रकार",
    guideTipEn: "Start early from Akole to avoid weekend ghat traffic near Randha Falls.",
    guideTipMr: "शनिवार-रविवारी रंधा धबधब्याजवळील गर्दी टाळण्यासाठी अकोल्यातून लवकर निघावे.",
    stops: [
      {
        time: "08:00 AM",
        placeEn: "Nilwande Dam Viewpoint",
        placeMr: "निळवंडे धरण दर्शन",
        noteEn: "Morning reservoir breeze & Pravara valley view",
        noteMr: "सकाळची थंड हवा व प्रवरा खोऱ्याचे विहंगम दृश्य"
      },
      {
        time: "10:00 AM",
        placeEn: "Randha Falls (170 ft)",
        placeMr: "रंधा धबधबा (१७० फूट)",
        noteEn: "Roaring waterfall gorge & local corn/bhajiya stalls",
        noteMr: "प्रचंड जलप्रपात व स्थानिक मका-भजी आस्वाद"
      },
      {
        time: "12:30 PM",
        placeEn: "Wilson Dam & Arthur Lake, Bhandardara",
        placeMr: "विल्सन धरण व आर्थर सरोवर, भंडारदरा",
        noteEn: "Umbrella Falls & lakeside lunch at Shendi",
        noteMr: "अम्ब्रेला धबधबा व शेंडी येथे जेवण"
      },
      {
        time: "03:30 PM",
        placeEn: "Necklace Falls & Ghatghar Viewpoint",
        placeMr: "नेकलेस धबधबा व घाटघर पॉईंट",
        noteEn: "Panoramic Sahyadri mist & Konkan valley cliff",
        noteMr: "धुक्यात हरवलेले सह्याद्री शिखर व कोकण कडा दृश्य"
      }
    ]
  },
  {
    id: "temples-heritage",
    titleEn: "Ancient Hemadpanti Temples Trail",
    titleMr: "प्राचीन हेमाडपंती मंदिरे व वारसा यात्रा",
    durationEn: "1 Day (8:00 AM – 6:00 PM)",
    durationMr: "१ दिवस (सकाळी ८:०० – संध्याकाळी ६:००)",
    bestForEn: "Heritage Enthusiasts, Senior Citizens & Culture Lovers",
    bestForMr: "इतिहासप्रेमी, ज्येष्ठ नागरिक व भाविक",
    guideTipEn: "Combine Tahakari and Ratanwadi with traditional Akole rural thali lunch.",
    guideTipMr: "टाहाकारी व रतनवाडी भेटीसह अकोल्यातील पारंपरिक ग्रामीण जेवणाचा आस्वाद घ्या.",
    stops: [
      {
        time: "08:30 AM",
        placeEn: "Jagdamba Temple, Tahakari",
        placeMr: "जगदंबा मंदिर, टाहाकारी",
        noteEn: "12th-century Yadava stone carvings on Adhala river",
        noteMr: "आढळा नदीकाठी १२व्या शतकातील यादवकालीन शिल्पकला"
      },
      {
        time: "11:30 AM",
        placeEn: "Agasti Rishi Ashram, Akole",
        placeMr: "अगस्ती ऋषी आश्रम, अकोले",
        noteEn: "Sacred Pravara riverbank heritage site",
        noteMr: "प्रवरा नदीतीरावरील पवित्र पौराणिक स्थान"
      },
      {
        time: "02:30 PM",
        placeEn: "Amruteshwar Temple, Ratanwadi",
        placeMr: "अमृतेश्वर मंदिर, रतनवाडी",
        noteEn: "9th-century Hemadpanti Shiva temple at Ratangad base",
        noteMr: "रतनगडाच्या पायथ्याशी ९व्या शतकातील कोरीव शिवमंदिर"
      }
    ]
  },
  {
    id: "kalsubai-trek",
    titleEn: "Kalsubai Sunrise Trek & Bari Eco-Tour",
    titleMr: "कळसूबाई सूर्योदय ट्रेक व बारी इको-टूर",
    durationEn: "Weekend / Early Morning (4:00 AM – 2:00 PM)",
    durationMr: "वीकेंड / पहाटे ४:०० – दुपारी २:००",
    bestForEn: "Trekkers, Youth Groups & Adventure Seekers",
    bestForMr: "ट्रेकर्स, युवक मंडळे व साहसी पर्यटक",
    guideTipEn: "Hire certified local guides at Bari village & carry zero-plastic back.",
    guideTipMr: "बारी गावातून नोंदणीकृत स्थानिक वाटाड्या घ्या व प्लास्टिक कचरा परत आणा.",
    stops: [
      {
        time: "04:00 AM",
        placeEn: "Bari Base Village",
        placeMr: "बारी पायथा गाव",
        noteEn: "Trek briefing, headlamp check & local guide pickup",
        noteMr: "ट्रेक सूचना व स्थानिक वाटाड्या सोबत प्रस्थान"
      },
      {
        time: "06:30 AM",
        placeEn: "Kalsubai Summit (1,646 m)",
        placeMr: "कळसूबाई शिखर (१,६४६ मी.)",
        noteEn: "Sunrise above the clouds & Kalsubai Devi Darshan",
        noteMr: "ढगांमधून सूर्योदय व कळसूबाई देवी दर्शन"
      },
      {
        time: "11:00 AM",
        placeEn: "Bari Women SHG Village Breakfast",
        placeMr: "बारी महिला बचत गट ग्रामीण न्याहारी",
        noteEn: "Authentic Bhakri, Pithla & Indrayani rice meal",
        noteMr: "अस्सल भाकरी, पिठले व इंद्रायणी तांदळाचे जेवण"
      }
    ]
  }
];

export const APMC_RATES: MarketRate[] = [
  {
    id: "paddy",
    commodityEn: "Indrayani Paddy (भात - इंद्रायणी)",
    commodityMr: "भात (इंद्रायणी - अकोले)",
    unitEn: "Per Quintal",
    unitMr: "प्रति क्विंटल",
    minPrice: "₹ 3,400",
    maxPrice: "₹ 4,150",
    modalPrice: "₹ 3,850",
    trend: "up"
  },
  {
    id: "onion",
    commodityEn: "Red Onion (लाल कांदा)",
    commodityMr: "लाल कांदा",
    unitEn: "Per Quintal",
    unitMr: "प्रति क्विंटल",
    minPrice: "₹ 1,600",
    maxPrice: "₹ 2,450",
    modalPrice: "₹ 2,100",
    trend: "steady"
  },
  {
    id: "tomato",
    commodityEn: "Tomato (टोमॅटो)",
    commodityMr: "टोमॅटो (क्रेट २० कि.)",
    unitEn: "Per 20 Kg Crate",
    unitMr: "प्रति २० किलो क्रेट",
    minPrice: "₹ 320",
    maxPrice: "₹ 540",
    modalPrice: "₹ 440",
    trend: "up"
  },
  {
    id: "bajra",
    commodityEn: "Bajra / Pearl Millet (बाजरी)",
    commodityMr: "बाजरी (देशी)",
    unitEn: "Per Quintal",
    unitMr: "प्रति क्विंटल",
    minPrice: "₹ 2,550",
    maxPrice: "₹ 2,950",
    modalPrice: "₹ 2,750",
    trend: "steady"
  },
  {
    id: "soybean",
    commodityEn: "Soybean (सोयाबीन)",
    commodityMr: "सोयाबीन",
    unitEn: "Per Quintal",
    unitMr: "प्रति क्विंटल",
    minPrice: "₹ 4,200",
    maxPrice: "₹ 4,680",
    modalPrice: "₹ 4,480",
    trend: "down"
  },
  {
    id: "milk",
    commodityEn: "Cow Milk (3.5% Fat / 8.5 SNF)",
    commodityMr: "गायीचे दूध (डेअरी संघ दर)",
    unitEn: "Per Litre",
    unitMr: "प्रति लिटर",
    minPrice: "₹ 32",
    maxPrice: "₹ 36",
    modalPrice: "₹ 34",
    trend: "steady"
  }
];

export const JOB_NOTICES: JobNotice[] = [
  {
    id: "job-1",
    titleEn: "Ahilyanagar Zilla Parishad Gramsevak & Talathi Prep Batch",
    titleMr: "अहिल्यानगर जिल्हा परिषद ग्रामसेवक व तलाठी भरती मार्गदर्शन",
    orgEn: "Akole Taluka Youth Career Center",
    orgMr: "अकोले तालुका युवक करिअर व अभ्यासिका केंद्र",
    category: "EXAM",
    deadline: "Ongoing Admissions",
    eligibilityEn: "Graduates from Akole Taluka • Free Tribal & EBC Library Access",
    eligibilityMr: "पदवीधर युवक-युवती • आदिवासी व आर्थिकदृष्ट्या दुर्बल विद्यार्थ्यांसाठी मोफत अभ्यासिका",
    applyUrl: "https://maharecruitment.mahaonline.gov.in"
  },
  {
    id: "job-2",
    titleEn: "Maharashtra Tribal Development Dept. Post-Matric Scholarship",
    titleMr: "आदिवासी विकास विभाग मॅट्रिकोत्तर शिष्यवृत्ती (अर्ज सुरू)",
    orgEn: "Integrated Tribal Development Project (ITDP), Rajur",
    orgMr: "एकात्मिक आदिवासी विकास प्रकल्प (ITDP), राजूर",
    category: "SCHOLARSHIP",
    deadline: "31 March 2027",
    eligibilityEn: "ST Students in Jr. College / Degree / Engineering / Pharmacy",
    eligibilityMr: "कनिष्ठ महाविद्यालय, पदवी, अभियांत्रिकी व फार्मसी मधील अनुसूचित जमातीचे विद्यार्थी",
    applyUrl: "https://mahadbt.maharashtra.gov.in"
  },
  {
    id: "job-3",
    titleEn: "Bhandardara Eco-Tourism Certified Trek Guide & Homestay Training",
    titleMr: "भंडारदरा इको-पर्यटन प्रमाणित ट्रेक गाईड व होम-स्टे प्रशिक्षण",
    orgEn: "Maharashtra Tourism & Forest Dept. (Akole)",
    orgMr: "महाराष्ट्र पर्यटन व वन विभाग (अकोले)",
    category: "JOB",
    deadline: "15 January 2027",
    eligibilityEn: "Local youth from Shendi, Bari, Ratanwadi, Ghatghar & Rajur",
    eligibilityMr: "शेंडी, बारी, रतनवाडी, घाटघर व राजूर परिसरातील स्थानिक युवक",
    applyUrl: "https://www.maharashtratourism.gov.in"
  },
  {
    id: "job-4",
    titleEn: "MPSC / Police Bharti Physical & Written Mock Test Series",
    titleMr: "MPSC व पोलीस भरती सराव परीक्षा व मैदानी मार्गदर्शन",
    orgEn: "Agasti Arts, Commerce & Science College Ground, Akole",
    orgMr: "अगस्ती महाविद्यालय मैदान, अकोले",
    category: "EXAM",
    deadline: "Every Sunday 7:00 AM",
    eligibilityEn: "12th Pass & Graduates preparing for State Services & Police Bharti",
    eligibilityMr: "१२वी उत्तीर्ण व पदवीधर विद्यार्थी",
    applyUrl: "https://mpsc.gov.in"
  }
];

export const FESTIVAL_EVENTS: FestivalEvent[] = [
  {
    id: "kajwa",
    nameEn: "Kajwa (Firefly) Festival",
    nameMr: "काजवा महोत्सव (भंडारदरा – रतनवाडी)",
    monthEn: "May – June (Pre-Monsoon)",
    monthMr: "मे – जून (पावसाळ्यापूर्वी)",
    locationEn: "Shendi, Ratanwadi, Purushwadi & Samrad",
    locationMr: "शेंडी, रतनवाडी, पुरुषवाडी व साम्रद",
    descEn: "Millions of fireflies illuminate Sahyadri forests in a mesmerizing eco-tourism spectacle.",
    descMr: "लाखो काजव्यांच्या प्रकाशाने उजळणारे सह्याद्रीचे जंगल आणि पर्यावरणपूरक रात्रीचा अनुभव."
  },
  {
    id: "tahakari-yatra",
    nameEn: "Jagdamba Devi Annual Yatra, Tahakari",
    nameMr: "जगदंबा देवी वार्षिक यात्रा, टाहाकारी",
    monthEn: "Chaitra Purnima (March – April)",
    monthMr: "चैत्र पौर्णिमा (मार्च – एप्रिल)",
    locationEn: "Tahakari, Akole",
    locationMr: "टाहाकारी, अकोले",
    descEn: "Traditional folk performances, Palkhi procession, and tribal cultural gathering.",
    descMr: "पारंपरिक पालखी सोहळा, लोककला व अकोले तालुक्यातील भव्य सांस्कृतिक यात्रा."
  },
  {
    id: "kalsubai-navratri",
    nameEn: "Kalsubai Mata Navratri Yatra",
    nameMr: "कळसूबाई माता नवरात्र यात्रा",
    monthEn: "Ashwin Navratri (October)",
    monthMr: "अश्विन नवरात्र (ऑक्टोबर)",
    locationEn: "Kalsubai Peak & Bari Village",
    locationMr: "कळसूबाई शिखर व बारी गाव",
    descEn: "Nine-day devotional trek and fair celebrating Goddess Kalsubai.",
    descMr: "महाराष्ट्राच्या सर्वोच्च शिखरावर नऊ दिवस चालणारा भव्य भक्तिमय यात्रोत्सव."
  },
  {
    id: "pesa-gramsabha",
    nameEn: "Quarterly PESA & Van-Hakka Gramsabha",
    nameMr: "त्रैमासिक पेसा कायदा व वनहक्क ग्रामसभा",
    monthEn: "15th of Every Quarter",
    monthMr: "प्रत्येक तिमाहीच्या १५ तारखेला",
    locationEn: "Rajur, Shendi, Khirvire & Kotul Clusters",
    locationMr: "राजूर, शेंडी, खिरविरे व कोतूळ विभाग",
    descEn: "Community forest rights, bamboo/minor forest produce decisions & local development.",
    descMr: "सामूहिक वनहक्क, वनोपज नियोजन व गाव विकास आराखडा बैठका."
  }
];

export const SCHEME_GUIDES: SchemeGuide[] = [
  {
    id: "ladki-bahin",
    nameEn: "Mukhyamantri Majhi Ladki Bahin Yojana",
    nameMr: "मुख्यमंत्री माझी लाडकी बहीण योजना",
    deptEn: "Women & Child Development, Akole",
    deptMr: "महिला व बालविकास विभाग, अकोले",
    eligibilityEn: [
      "Maharashtra resident women aged 21–65 years",
      "Annual family income below ₹ 2.50 Lakh"
    ],
    eligibilityMr: [
      "महाराष्ट्रातील २१ ते ६५ वयोगटातील महिला",
      "कुटुंबाचे वार्षिक उत्पन्न ₹ २.५० लाखांपेक्षा कमी"
    ],
    documentsEn: ["Aadhaar Card", "Bank Passbook (Aadhaar-seeded)", "Ration Card / Income Certificate", "Passport Photo"],
    documentsMr: ["आधार कार्ड", "आधार लिंक बँक पासबुक", "रेशन कार्ड किंवा उत्पन्न दाखला", "पासपोर्ट फोटो"],
    portalUrl: "https://ladakibahin.maharashtra.gov.in"
  },
  {
    id: "pik-vima",
    nameEn: "Pradhan Mantri Pik Vima Yojana (Crop Insurance)",
    nameMr: "प्रधानमंत्री पीक विमा योजना (खरीप / रब्बी)",
    deptEn: "Taluka Agriculture Office, Akole",
    deptMr: "तालुका कृषी कार्यालय, अकोले",
    eligibilityEn: [
      "Loanee & Non-loanee farmers cultivating notified crops in Akole",
      "Valid 7/12 extract & crop sowing entry (ई-पीक पाहणी)"
    ],
    eligibilityMr: [
      "अकोले तालुक्यातील कर्जदार व बिगर-कर्जदार शेतकरी",
      "अद्ययावत ७/१२ उतारा व ई-पीक पाहणी नोंद"
    ],
    documentsEn: ["Digital 7/12 & 8A Extract", "Aadhaar Card", "Bank Passbook", "e-Pik Pahani Confirmation"],
    documentsMr: ["डिजिटल ७/१२ व ८अ उतारा", "आधार कार्ड", "बँक पासबुक", "ई-पीक पाहणी नोंद"],
    portalUrl: "https://pmfby.gov.in"
  },
  {
    id: "caste-income",
    nameEn: "7/12, Caste, Income & Domicile Certificates (Setu)",
    nameMr: "७/१२ उतारा, जात, उत्पन्न व रहिवासी दाखले (सेतू)",
    deptEn: "Akole Tahsil Setu Kendra",
    deptMr: "अकोले तहसील सेतू सुविधा केंद्र",
    eligibilityEn: [
      "Residents of all 12 Revenue Circles of Akole Taluka",
      "Available via Aaple Sarkar portal or Taluka Setu Kendra"
    ],
    eligibilityMr: [
      "अकोले तालुक्यातील सर्व १२ महसूल मंडळांतील नागरिक",
      "आपले सरकार पोर्टल किंवा तहसील सेतू केंद्रात उपलब्ध"
    ],
    documentsEn: ["Aadhaar Card", "Ration Card / Light Bill", "Talathi / Gramsevak Report", "School LC (for Caste/Domicile)"],
    documentsMr: ["आधार कार्ड", "रेशन कार्ड / वीजबिल", "तलाठी / ग्रामसेवक अहवाल", "शाळा सोडल्याचा दाखला"],
    portalUrl: "https://aaplesarkar.mahaonline.gov.in"
  }
];
