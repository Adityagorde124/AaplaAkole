import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Aapla Akole (आपलं अकोले) database...");

  // 1. Users (Admin, Editor, Citizen)
  const adminHash = await bcrypt.hash("Admin@123", 10);
  const editorHash = await bcrypt.hash("Editor@123", 10);
  const citizenHash = await bcrypt.hash("Citizen@123", 10);

  await prisma.user.upsert({
    where: { email: "admin@aaplaakole.in" },
    update: {},
    create: {
      name: "Akole Portal Admin",
      email: "admin@aaplaakole.in",
      phone: "02424-221200",
      passwordHash: adminHash,
      role: "ADMIN"
    }
  });

  await prisma.user.upsert({
    where: { email: "editor@aaplaakole.in" },
    update: {},
    create: {
      name: "Taluka Content Editor",
      email: "editor@aaplaakole.in",
      phone: "02424-221205",
      passwordHash: editorHash,
      role: "EDITOR"
    }
  });

  const citizenUser = await prisma.user.upsert({
    where: { email: "citizen@aaplaakole.in" },
    update: {},
    create: {
      name: "Suresh Bhangare",
      email: "citizen@aaplaakole.in",
      phone: "9823001122",
      passwordHash: citizenHash,
      role: "CITIZEN"
    }
  });

  // 2. 12 Revenue Circles of Akole Taluka
  const circlesData = [
    {
      code: "AKL-01",
      nameEn: "Akole",
      nameMr: "अकोले",
      headquarterEn: "Akole",
      headquarterMr: "अकोले",
      circleOfficerName: "Shri. R. S. Deshmukh",
      circleOfficerPhone: "02424-221301",
      talathiContact: "9422201101",
      totalVillages: 16,
      totalGrampanchayats: 13
    },
    {
      code: "AKL-02",
      nameEn: "Rumbhodi",
      nameMr: "रुंभोडी",
      headquarterEn: "Rumbhodi",
      headquarterMr: "रुंभोडी",
      circleOfficerName: "Smt. P. V. Kulkarni",
      circleOfficerPhone: "02424-221302",
      talathiContact: "9422201102",
      totalVillages: 14,
      totalGrampanchayats: 11
    },
    {
      code: "AKL-03",
      nameEn: "Samsherpur",
      nameMr: "समशेरपूर",
      headquarterEn: "Samsherpur",
      headquarterMr: "समशेरपूर",
      circleOfficerName: "Shri. M. K. Pawar",
      circleOfficerPhone: "02424-221303",
      talathiContact: "9422201103",
      totalVillages: 15,
      totalGrampanchayats: 12
    },
    {
      code: "AKL-04",
      nameEn: "Khirvire",
      nameMr: "खिरविरे",
      headquarterEn: "Khirvire",
      headquarterMr: "खिरविरे",
      circleOfficerName: "Shri. S. D. Gunjal",
      circleOfficerPhone: "02424-221304",
      talathiContact: "9422201104",
      totalVillages: 17,
      totalGrampanchayats: 13
    },
    {
      code: "AKL-05",
      nameEn: "Virgaon",
      nameMr: "विरगाव",
      headquarterEn: "Virgaon",
      headquarterMr: "विरगाव",
      circleOfficerName: "Smt. A. N. Joshi",
      circleOfficerPhone: "02424-221305",
      talathiContact: "9422201105",
      totalVillages: 14,
      totalGrampanchayats: 11
    },
    {
      code: "AKL-06",
      nameEn: "Sakirwadi",
      nameMr: "साकीरवाडी",
      headquarterEn: "Sakirwadi",
      headquarterMr: "साकीरवाडी",
      circleOfficerName: "Shri. V. B. Shelke",
      circleOfficerPhone: "02424-221306",
      talathiContact: "9422201106",
      totalVillages: 16,
      totalGrampanchayats: 12
    },
    {
      code: "AKL-07",
      nameEn: "Waki",
      nameMr: "वाकी",
      headquarterEn: "Waki",
      headquarterMr: "वाकी",
      circleOfficerName: "Shri. N. T. Kale",
      circleOfficerPhone: "02424-221307",
      talathiContact: "9422201107",
      totalVillages: 15,
      totalGrampanchayats: 12
    },
    {
      code: "AKL-08",
      nameEn: "Shendi",
      nameMr: "शेंडी (भंडारदरा)",
      headquarterEn: "Shendi",
      headquarterMr: "शेंडी",
      circleOfficerName: "Shri. D. R. Madhe",
      circleOfficerPhone: "02424-252208",
      talathiContact: "9422201108",
      totalVillages: 18,
      totalGrampanchayats: 14
    },
    {
      code: "AKL-09",
      nameEn: "Kotul",
      nameMr: "कोतूळ",
      headquarterEn: "Kotul",
      headquarterMr: "कोतूळ",
      circleOfficerName: "Smt. S. P. Thorat",
      circleOfficerPhone: "02424-241309",
      talathiContact: "9422201109",
      totalVillages: 17,
      totalGrampanchayats: 14
    },
    {
      code: "AKL-10",
      nameEn: "Lingdev",
      nameMr: "लिंगदेव",
      headquarterEn: "Lingdev",
      headquarterMr: "लिंगदेव",
      circleOfficerName: "Shri. K. L. Aher",
      circleOfficerPhone: "02424-221310",
      talathiContact: "9422201110",
      totalVillages: 15,
      totalGrampanchayats: 12
    },
    {
      code: "AKL-11",
      nameEn: "Rajur",
      nameMr: "राजूर",
      headquarterEn: "Rajur",
      headquarterMr: "राजूर",
      circleOfficerName: "Shri. P. G. Bhangare",
      circleOfficerPhone: "02424-251311",
      talathiContact: "9422201111",
      totalVillages: 19,
      totalGrampanchayats: 15
    },
    {
      code: "AKL-12",
      nameEn: "Bramhanwada",
      nameMr: "ब्राह्मणवाडा",
      headquarterEn: "Bramhanwada",
      headquarterMr: "ब्राह्मणवाडा",
      circleOfficerName: "Shri. H. M. Shinde",
      circleOfficerPhone: "02424-221312",
      talathiContact: "9422201112",
      totalVillages: 15,
      totalGrampanchayats: 12
    }
  ];

  const circleMap: Record<string, string> = {};
  for (const c of circlesData) {
    const circle = await prisma.revenueCircle.upsert({
      where: { code: c.code },
      update: c,
      create: c
    });
    circleMap[c.nameEn] = circle.id;
  }

  // 3. Key Villages (reset & seed cleanly)
  await prisma.village.deleteMany();
  await prisma.village.createMany({
    data: [
      {
        nameEn: "Rajur",
        nameMr: "राजूर",
        grampanchayatEn: "Rajur",
        grampanchayatMr: "राजूर",
        population: 14200,
        pinCode: "422604",
        isKeyVillage: true,
        circleId: circleMap["Rajur"]
      },
      {
        nameEn: "Kotul",
        nameMr: "कोतूळ",
        grampanchayatEn: "Kotul",
        grampanchayatMr: "कोतूळ",
        population: 11850,
        pinCode: "422610",
        isKeyVillage: true,
        circleId: circleMap["Kotul"]
      },
      {
        nameEn: "Samsherpur",
        nameMr: "समशेरपूर",
        grampanchayatEn: "Samsherpur",
        grampanchayatMr: "समशेरपूर",
        population: 7400,
        pinCode: "422601",
        isKeyVillage: true,
        circleId: circleMap["Samsherpur"]
      },
      {
        nameEn: "Ratanwadi",
        nameMr: "रतनवाडी",
        grampanchayatEn: "Ratanwadi",
        grampanchayatMr: "रतनवाडी",
        population: 1850,
        pinCode: "422604",
        isKeyVillage: true,
        circleId: circleMap["Shendi"]
      },
      {
        nameEn: "Bari",
        nameMr: "बारी",
        grampanchayatEn: "Bari",
        grampanchayatMr: "बारी",
        population: 2150,
        pinCode: "422604",
        isKeyVillage: true,
        circleId: circleMap["Shendi"]
      },
      {
        nameEn: "Shendi (Bhandardara)",
        nameMr: "शेंडी (भंडारदरा)",
        grampanchayatEn: "Shendi",
        grampanchayatMr: "शेंडी",
        population: 4600,
        pinCode: "422604",
        isKeyVillage: true,
        circleId: circleMap["Shendi"]
      },
      {
        nameEn: "Bramhanwada",
        nameMr: "ब्राह्मणवाडा",
        grampanchayatEn: "Bramhanwada",
        grampanchayatMr: "ब्राह्मणवाडा",
        population: 6900,
        pinCode: "422610",
        isKeyVillage: true,
        circleId: circleMap["Bramhanwada"]
      },
      {
        nameEn: "Virgaon",
        nameMr: "विरगाव",
        grampanchayatEn: "Virgaon",
        grampanchayatMr: "विरगाव",
        population: 5200,
        pinCode: "422601",
        isKeyVillage: true,
        circleId: circleMap["Virgaon"]
      },
      {
        nameEn: "Tahakari",
        nameMr: "टाहाकारी",
        grampanchayatEn: "Tahakari",
        grampanchayatMr: "टाहाकारी",
        population: 3800,
        pinCode: "422601",
        isKeyVillage: true,
        circleId: circleMap["Samsherpur"]
      },
      {
        nameEn: "Lingdev",
        nameMr: "लिंगदेव",
        grampanchayatEn: "Lingdev",
        grampanchayatMr: "लिंगदेव",
        population: 4950,
        pinCode: "422601",
        isKeyVillage: true,
        circleId: circleMap["Lingdev"]
      },
      {
        nameEn: "Akole (Town)",
        nameMr: "अकोले (शहर)",
        grampanchayatEn: "Akole Nagar Panchayat",
        grampanchayatMr: "अकोले नगरपंचायत",
        population: 22500,
        pinCode: "422601",
        isKeyVillage: true,
        circleId: circleMap["Akole"]
      },
      {
        nameEn: "Rumbhodi",
        nameMr: "रुंभोडी",
        grampanchayatEn: "Rumbhodi",
        grampanchayatMr: "रुंभोडी",
        population: 4100,
        pinCode: "422601",
        isKeyVillage: true,
        circleId: circleMap["Rumbhodi"]
      },
      {
        nameEn: "Khirvire",
        nameMr: "खिरविरे",
        grampanchayatEn: "Khirvire",
        grampanchayatMr: "खिरविरे",
        population: 3400,
        pinCode: "422604",
        isKeyVillage: true,
        circleId: circleMap["Khirvire"]
      },
      {
        nameEn: "Sakirwadi",
        nameMr: "साकीरवाडी",
        grampanchayatEn: "Sakirwadi",
        grampanchayatMr: "साकीरवाडी",
        population: 2900,
        pinCode: "422604",
        isKeyVillage: true,
        circleId: circleMap["Sakirwadi"]
      },
      {
        nameEn: "Waki",
        nameMr: "वाकी",
        grampanchayatEn: "Waki",
        grampanchayatMr: "वाकी",
        population: 2650,
        pinCode: "422604",
        isKeyVillage: true,
        circleId: circleMap["Waki"]
      }
    ]
  });

  // 4. 8 Real Landmarks of Akole Taluka
  const placesData = [
    {
      slug: "kalsubai-peak",
      nameEn: "Kalsubai Peak",
      nameMr: "कळसूबाई शिखर",
      category: "FORTS_PEAKS",
      shortDescEn: "Highest peak in Maharashtra (1,646 m) in the Sahyadri range, starting from Bari village.",
      shortDescMr: "महाराष्ट्रातील सर्वोच्च शिखर (१,६४६ मी.), बारी गावातून सुरू होणारा प्रसिद्ध सह्याद्री ट्रेक.",
      historyEn:
        "Standing at 1,646 meters (5,400 ft), Mount Kalsubai is revered as the 'Everest of Maharashtra'. Located inside the Kalsubai Harishchandragad Wildlife Sanctuary, the summit houses a traditional temple of Goddess Kalsubai and offers panoramic views of Bhandardara, Alang-Madan-Kulang, and Ratangad.",
      historyMr:
        "१,६४६ मीटर (५,४०० फूट) उंचीचे कळसूबाई शिखर हे 'महाराष्ट्राचे एव्हरेस्ट' म्हणून ओळखले जाते. कळसूबाई-हरिश्चंद्रगड अभयारण्यात वसलेल्या या शिखरावर कळसूबाई मातेचे प्राचीन मंदिर असून येथून भंडारदरा, अलंग-मदन-कुलंग आणि रतनगड यांचे विहंगम दृश्य दिसते.",
      elevation: "1,646 m (5,400 ft)",
      distanceAkole: "38 km",
      distancePune: "175 km",
      distanceMumbai: "160 km",
      bestSeasonEn: "June to February (Monsoon & Winter)",
      bestSeasonMr: "जून ते फेब्रुवारी (पावसाळा व हिवाळा)",
      difficulty: "Moderate",
      latitude: 19.6012,
      longitude: 73.7092,
      imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      galleryUrls: JSON.stringify([
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80"
      ]),
      featured: true,
      bookingUrl: "https://maharashtratourism.gov.in"
    },
    {
      slug: "bhandardara-wilson-dam",
      nameEn: "Bhandardara (Wilson Dam)",
      nameMr: "भंडारदरा (विल्सन धरण)",
      category: "DAMS_WATERFALLS",
      shortDescEn: "Historic 1926 masonry dam across the Pravara River surrounded by misty Sahyadri hills.",
      shortDescMr: "प्रवरा नदीवर १९२६ मध्ये बांधलेले ऐतिहासिक दगडी धरण व निसर्गरम्य पर्यटनस्थळ.",
      historyEn:
        "Built in 1926 across the Pravara River at Shendi village, Wilson Dam (Arthur Lake) is one of the oldest and largest earthen-masonry dams in India. During monsoon, the Umbrella Falls cascade below the dam, while summer nights glow with fireflies across the surrounding forests.",
      historyMr:
        "प्रवरा नदीवर शेंडी येथे १९२६ मध्ये बांधलेले विल्सन धरण (आर्थर सरोवर) हे भारतातील सर्वात जुन्या आणि भव्य धरणांपैकी एक आहे. पावसाळ्यात धरणाखालील अम्ब्रेला धबधबा आणि उन्हाळ्यात काजवा महोत्सवासाठी हे ठिकाण प्रसिद्ध आहे.",
      elevation: "740 m",
      distanceAkole: "32 km",
      distancePune: "165 km",
      distanceMumbai: "165 km",
      bestSeasonEn: "June to January (Fireflies in May–June)",
      bestSeasonMr: "जून ते जानेवारी (मे–जून काजवा महोत्सव)",
      difficulty: "Easy",
      latitude: 19.5469,
      longitude: 73.7604,
      imageUrl: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
      galleryUrls: JSON.stringify([
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80"
      ]),
      featured: true,
      bookingUrl: "https://maharashtratourism.gov.in"
    },
    {
      slug: "amruteshwar-temple-ratanwadi",
      nameEn: "Amruteshwar Temple, Ratanwadi",
      nameMr: "अमृतेश्वर मंदिर, रतनवाडी",
      category: "ANCIENT_TEMPLES",
      shortDescEn: "9th-century Hemadpanti Shiva temple with intricate stone carvings on the banks of Pravara.",
      shortDescMr: "प्रवरा नदीच्या उगमाजवळ रतनवाडी येथे ९व्या शतकातील हेमाडपंती स्थापत्यशैलीतील प्राचीन शिवमंदिर.",
      historyEn:
        "Constructed during the Shilahara dynasty around the 9th century CE, Amruteshwar Temple at Ratanwadi showcases exquisite Hemadpanti black-basalt rock architecture. Surrounded by lush paddy fields at the base of Ratangad, it is a protected heritage monument.",
      historyMr:
        "शिलाहार राजवंशाच्या काळात सुमारे ९व्या शतकात बांधलेले रतनवाडी येथील अमृतेश्वर मंदिर हे हेमाडपंती कोरीव काळ्या पाषाणातील स्थापत्यकलेचा अद्वितीय नमुना आहे. रतनगडाच्या पायथ्याशी वसलेले हे मंदिर संरक्षित ऐतिहासिक वास्तू आहे.",
      elevation: "780 m",
      distanceAkole: "48 km",
      distancePune: "182 km",
      distanceMumbai: "178 km",
      bestSeasonEn: "All Year (Best in Monsoon & Winter)",
      bestSeasonMr: "वर्षभर (पावसाळा व हिवाळ्यात विशेष रमणीय)",
      difficulty: "Easy",
      latitude: 19.5125,
      longitude: 73.6948,
      imageUrl: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
      galleryUrls: JSON.stringify([
        "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80"
      ]),
      featured: true,
      bookingUrl: "https://maharashtratourism.gov.in"
    },
    {
      slug: "harishchandragad",
      nameEn: "Harishchandragad Fort",
      nameMr: "हरिश्चंद्रगड किल्ला",
      category: "FORTS_PEAKS",
      shortDescEn: "Iconic hill fort famed for Konkankada cliff, Kedareshwar cave, and ancient temples.",
      shortDescMr: "कोकणकडा, केदारेश्वर गुहा आणि प्राचीन मंदिरांसाठी जगप्रसिद्ध ऐतिहासिक किल्ला.",
      historyEn:
        "Dating back to the Kalachuri dynasty in the 6th century, Harishchandragad is one of Maharashtra's most celebrated hill forts. Its dramatic semicircular Konkankada cliff drops nearly 1,400 meters into the Konkan valley, while the Kedareshwar cave houses a massive Shiva Linga surrounded by ice-cold water.",
      historyMr:
        "६व्या शतकातील कलचुरी काळापासून इतिहास असलेला हरिश्चंद्रगड हा महाराष्ट्रातील अत्यंत प्रसिद्ध डोंगरी किल्ला आहे. येथील अर्धवर्तुळाकार कोकणकडा आणि केदारेश्वर गुहेतील पाण्यात वेढलेले शिवलिंग पर्यटकांचे मुख्य आकर्षण आहे.",
      elevation: "1,424 m (4,671 ft)",
      distanceAkole: "55 km",
      distancePune: "165 km",
      distanceMumbai: "205 km",
      bestSeasonEn: "October to February",
      bestSeasonMr: "ऑक्टोबर ते फेब्रुवारी",
      difficulty: "Challenging",
      latitude: 19.3867,
      longitude: 73.7782,
      imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
      galleryUrls: JSON.stringify([
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80"
      ]),
      featured: true,
      bookingUrl: "https://maharashtratourism.gov.in"
    },
    {
      slug: "ratangad-fort",
      nameEn: "Ratangad (Jewel of Forts)",
      nameMr: "रतनगड (गडांचा रत्न)",
      category: "FORTS_PEAKS",
      shortDescEn: "400-year-old Maratha fort with the iconic Nedhe (Needle Hole) rock window.",
      shortDescMr: "प्रसिद्ध 'नेढे' (नैसर्गिक दगडी खिडकी) आणि छत्रपती शिवाजी महाराजांच्या पदस्पर्शाने पावन किल्ला.",
      historyEn:
        "Overlooking Bhandardara and the Sahyadri ranges, Ratangad is a 400-year-old fort captured by Chhatrapati Shivaji Maharaj. Famous for its natural rock cavity called 'Nedhe' (Eye of the Needle) and blooming Karvi flowers once every seven years.",
      historyMr:
        "भंडारदरा खोऱ्यावर नजर ठेवणारा रतनगड हा ४०० वर्षांहून अधिक प्राचीन किल्ला असून स्वराज्यात महत्त्वाचे स्थान राखून होता. गडावरील 'नेढे' आणि सात वर्षांनी फुलणारी कारवीची फुले यासाठी हा गड प्रसिद्ध आहे.",
      elevation: "1,297 m (4,255 ft)",
      distanceAkole: "49 km",
      distancePune: "185 km",
      distanceMumbai: "180 km",
      bestSeasonEn: "September to February",
      bestSeasonMr: "सप्टेंबर ते फेब्रुवारी",
      difficulty: "Moderate",
      latitude: 19.4981,
      longitude: 73.6819,
      imageUrl: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80",
      galleryUrls: JSON.stringify([]),
      featured: false,
      bookingUrl: "https://maharashtratourism.gov.in"
    },
    {
      slug: "nilwande-dam",
      nameEn: "Nilwande Dam",
      nameMr: "निळवंडे धरण",
      category: "DAMS_WATERFALLS",
      shortDescEn: "Major irrigation and hydro project on the Pravara River serving Akole and Sangamner.",
      shortDescMr: "प्रवरा नदीवरील भव्य सिंचन व जलविद्युत प्रकल्प, अकोले व संगमनेर तालुक्याची जीवनदायिनी.",
      historyEn:
        "Constructed on the Pravara River near Nilwande village, this major concrete gravity dam irrigates thousands of hectares across Akole, Sangamner, and Rahata talukas. Its expansive reservoir and canal network form a vital backbone of the taluka's agricultural economy.",
      historyMr:
        "निळवंडे गावाजवळ प्रवरा नदीवर बांधलेले हे भव्य धरण अकोले, संगमनेर आणि राहता तालुक्यातील शेतीसाठी वरदान ठरले आहे. धरणाचा विस्तीर्ण जलाशय आणि कालवा जाळे ग्रामीण अर्थव्यवस्थेचा कणा आहे.",
      elevation: "620 m",
      distanceAkole: "14 km",
      distancePune: "152 km",
      distanceMumbai: "182 km",
      bestSeasonEn: "July to January",
      bestSeasonMr: "जुलै ते जानेवारी",
      difficulty: "Easy",
      latitude: 19.5297,
      longitude: 73.8994,
      imageUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      galleryUrls: JSON.stringify([]),
      featured: true,
      bookingUrl: "https://maharashtratourism.gov.in"
    },
    {
      slug: "randha-falls",
      nameEn: "Randha Falls",
      nameMr: "रंधा धबधबा",
      category: "DAMS_WATERFALLS",
      shortDescEn: "Spectacular 170-foot waterfall plunging into a deep basalt gorge along the Pravara River.",
      shortDescMr: "प्रवरा नदीवर १७० फूट उंचीवरून कोसळणारा महाराष्ट्रातील तिसऱ्या क्रमांकाचा भव्य धबधबा.",
      historyEn:
        "Located 11 km from Bhandardara near Randha Khurd, the Pravara River plunges 170 feet into a dramatic gorge. During peak monsoon, the roaring cascade and misty viewpoints draw thousands of nature lovers every weekend.",
      historyMr:
        "भंडारदरापासून ११ किमी अंतरावर रंधा खुर्द येथे प्रवरा नदी १७० फूट खोल दरीत कोसळते. पावसाळ्यात येथील जलप्रपात आणि निसर्गसौंदर्य पर्यटकांना मंत्रमुग्ध करते.",
      elevation: "690 m",
      distanceAkole: "23 km",
      distancePune: "160 km",
      distanceMumbai: "172 km",
      bestSeasonEn: "July to October",
      bestSeasonMr: "जुलै ते ऑक्टोबर",
      difficulty: "Easy",
      latitude: 19.5359,
      longitude: 73.8117,
      imageUrl: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80",
      galleryUrls: JSON.stringify([]),
      featured: true,
      bookingUrl: "https://maharashtratourism.gov.in"
    },
    {
      slug: "jagdamba-temple-tahakari",
      nameEn: "Jagdamba Temple, Tahakari",
      nameMr: "जगदंबा मंदिर, टाहाकारी",
      category: "CULTURE_HERITAGE",
      shortDescEn: "12th-century Yadava-era stone temple on the Adhala River celebrating tribal & folk heritage.",
      shortDescMr: "आढळा नदीकाठी १२व्या शतकातील यादवकालीन स्थापत्य व अकोल्याच्या लोकसंस्कृतीचे प्रतीक.",
      historyEn:
        "Situated in Tahakari village on the banks of the Adhala River, the Jagdamba Devi Temple dates back to the 12th century Yadava period. Known for its star-shaped ground plan and carved pillars, it is a vibrant center of annual Yatras and Akole's Adivasi-Sahyadri cultural traditions.",
      historyMr:
        "आढळा नदीच्या काठी टाहाकारी गावात वसलेले जगदंबा देवी मंदिर हे १२व्या शतकातील यादवकालीन शिल्पकलेचे उत्कृष्ट उदाहरण आहे. वार्षिक यात्रा आणि अकोले तालुक्यातील आदिवासी व लोकपरंपरेचा येथे सुंदर संगम पाहायला मिळतो.",
      elevation: "640 m",
      distanceAkole: "18 km",
      distancePune: "168 km",
      distanceMumbai: "188 km",
      bestSeasonEn: "All Year",
      bestSeasonMr: "वर्षभर",
      difficulty: "Easy",
      latitude: 19.5567,
      longitude: 73.9275,
      imageUrl: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
      galleryUrls: JSON.stringify([]),
      featured: false,
      bookingUrl: "https://maharashtratourism.gov.in"
    },
    {
      slug: "akole-bus-stand",
      nameEn: "Akole Bus Stand (MSRTC)",
      nameMr: "अकोले बस स्थानक (MSRTC)",
      category: "CULTURE_HERITAGE",
      shortDescEn: "Central MSRTC ST Bus Stand in Akole town connecting Bhandardara, Rajur, Sangamner, Nashik, and Pune.",
      shortDescMr: "अकोले शहरातील मध्यवर्ती एस.टी. बस स्थानक; भंडारदरा, राजूर, संगमनेर, नाशिक व पुण्यासाठी मुख्य प्रवासी केंद्र.",
      historyEn:
        "Located in the heart of Akole town near the Tahsil Office, the Akole MSRTC Bus Stand is the primary public transport hub for Akole Taluka. Regular state transport buses operate from here to Bhandardara, Rajur, Kotul, Sangamner, Nashik, Ahilyanagar, and Pune.",
      historyMr:
        "अकोले शहराच्या मध्यभागी तहसील कार्यालयाजवळ असलेले अकोले एस.टी. बस स्थानक हे तालुक्यातील प्रमुख सार्वजनिक वाहतूक केंद्र आहे. येथून भंडारदरा, राजूर, कोतूळ, संगमनेर, नाशिक, अहिल्यानगर आणि पुण्यासाठी नियमित बस सेवा उपलब्ध आहे.",
      elevation: "590 m",
      distanceAkole: "0 km (Town Center)",
      distancePune: "155 km",
      distanceMumbai: "185 km",
      bestSeasonEn: "All Year",
      bestSeasonMr: "वर्षभर",
      difficulty: "Easy",
      latitude: 19.5382,
      longitude: 74.0067,
      imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80",
      galleryUrls: JSON.stringify([]),
      featured: false,
      bookingUrl: "https://msrtc.maharashtra.gov.in"
    }
  ];

  for (const p of placesData) {
    await prisma.place.upsert({
      where: { slug: p.slug },
      update: p,
      create: p
    });
  }

  // 5. Representatives (MLA, MP, Panchayat Samiti, Nagar Panchayat)
  await prisma.developmentWork.deleteMany();
  await prisma.representative.deleteMany();

  const mla = await prisma.representative.create({
    data: {
      nameEn: "Hon. Dr. Kiran Lahamate",
      nameMr: "मा. डॉ. किरण लहामटे",
      designationEn: "Member of Legislative Assembly (MLA)",
      designationMr: "आमदार, २१६ अकोले विधानसभा मतदारसंघ",
      constituencyEn: "216 Akole (ST) Assembly Constituency",
      constituencyMr: "२१६ अकोले (अ.ज.) विधानसभा मतदारसंघ",
      partyOrBodyEn: "Maharashtra Legislative Assembly",
      partyOrBodyMr: "महाराष्ट्र विधानसभा",
      bioEn:
        "Elected representative for 216 Akole ST Constituency, focused on tribal welfare, Nilwande canal completion, rural road connectivity, and sustainable Sahyadri eco-tourism.",
      bioMr:
        "२१६ अकोले अनुसूचित जमाती मतदारसंघाचे लोकप्रतिनिधी. निळवंडे कालवे पूर्णत्वास नेणे, ग्रामीण रस्ते जाळे मजबूत करणे, आदिवासी विकास आणि सह्याद्री पर्यावरणपूरक पर्यटनाला चालना देण्यासाठी कार्यरत.",
      visionEn:
        "Transforming Akole into Maharashtra's model eco-tourism and irrigated agro-economy taluka while ensuring every remote hamlet has all-weather roads, clean drinking water, and digital civic access.",
      visionMr:
        "अकोले तालुक्याला महाराष्ट्रातील आदर्श पर्यावरणपूरक पर्यटन व सिंचनसंपन्न कृषी केंद्र बनवणे आणि प्रत्येक वाडी-वस्तीवर बारमाही रस्ते, शुद्ध पिण्याचे पाणी व डिजिटल नागरी सेवा पोहोचवणे हा आमचा संकल्प आहे.",
      photoUrl: "/images/kiran-lahamate.jpg",
      phone: "02424-221100",
      email: "mla.akole216@maharashtra.gov.in",
      isMla: true,
      displayOrder: 1
    }
  });

  const mp = await prisma.representative.create({
    data: {
      nameEn: "Hon. Bhausaheb Wakchaure",
      nameMr: "मा. भाऊसाहेब वाकचौरे",
      designationEn: "Member of Parliament (MP)",
      designationMr: "खासदार, शिर्डी लोकसभा मतदारसंघ",
      constituencyEn: "38 Shirdi (SC) Lok Sabha Constituency",
      constituencyMr: "३८ शिर्डी लोकसभा मतदारसंघ",
      partyOrBodyEn: "Lok Sabha, Parliament of India",
      partyOrBodyMr: "लोकसभा, भारतीय संसद",
      bioEn:
        "Representing Shirdi Parliamentary Constituency including Akole Taluka, coordinating central highway, telecom tower, and tribal welfare grants.",
      bioMr:
        "अकोले तालुक्यासह शिर्डी लोकसभा मतदारसंघाचे प्रतिनिधित्व करत असून राष्ट्रीय महामार्ग, दूरसंचार व केंद्र सरकारच्या विकास निधीसाठी समन्वय.",
      photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
      phone: "02423-255100",
      email: "mp.shirdi@sansad.nic.in",
      isMla: false,
      displayOrder: 2
    }
  });

  await prisma.representative.createMany({
    data: [
      {
        nameEn: "Akole Panchayat Samiti",
        nameMr: "अकोले पंचायत समिती",
        designationEn: "Taluka Rural Local Body",
        designationMr: "तालुका ग्रामीण विकास संस्था",
        constituencyEn: "191+ Revenue Villages & 150+ Grampanchayats",
        constituencyMr: "१९१+ महसुली गावे व १५०+ ग्रामपंचायती",
        partyOrBodyEn: "Zilla Parishad Ahilyanagar",
        partyOrBodyMr: "जिल्हा परिषद अहिल्यानगर",
        bioEn:
          "Implementing Jal Jeevan Mission, MGNREGA, ZP Primary Schools, Primary Health Centres (PHCs), and rural road schemes across Akole Taluka.",
        bioMr:
          "तालुक्यातील जलजीवन मिशन, मनरेगा, जिल्हा परिषद शाळा, प्राथमिक आरोग्य केंद्रे आणि ग्रामीण रस्ते योजनांची प्रभावी अंमलबजावणी.",
        photoUrl: "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=600&q=80",
        phone: "02424-221234",
        isMla: false,
        displayOrder: 3
      },
      {
        nameEn: "Akole Nagar Panchayat",
        nameMr: "अकोले नगरपंचायत",
        designationEn: "Urban Local Body",
        designationMr: "शहरी स्थानिक स्वराज्य संस्था",
        constituencyEn: "Akole Town (17 Electoral Wards)",
        constituencyMr: "अकोले शहर (१७ प्रभाग)",
        partyOrBodyEn: "Directorate of Municipal Administration",
        partyOrBodyMr: "नगरपरिषद प्रशासन संचालनालय",
        bioEn:
          "Managing urban water supply, solid waste management, LED street lighting, market infrastructure, and civic amenities in Akole town.",
        bioMr:
          "अकोले शहरातील पाणीपुरवठा, घनकचरा व्यवस्थापन, एलईडी पथदिवे, बाजारपेठ सुविधा व नागरी विकासकामे पाहणारी संस्था.",
        photoUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
        phone: "02424-221455",
        isMla: false,
        displayOrder: 4
      }
    ]
  });

  // 6. 6 Realistic Development Works
  await prisma.developmentWork.createMany({
    data: [
      {
        titleEn: "Nilwande Left & Right Bank Canal Distribution Network",
        titleMr: "निळवंडे डावा व उजवा कालवा वितरण प्रणाली काम",
        villageEn: "Nilwande / Virgaon / Akole",
        villageMr: "निळवंडे / विरगाव / अकोले",
        circleName: "Akole",
        category: "WATER_IRRIGATION",
        status: "IN_PROGRESS",
        budgetEn: "₹ 142.50 Cr",
        budgetMr: "₹ १४२.५० कोटी",
        descriptionEn:
          "Strengthening minor distributaries and piped irrigation channels to deliver assured Pravara water to drought-prone eastern villages.",
        descriptionMr:
          "पूर्व भागातील दुष्काळी गावांपर्यंत प्रवरेचे पाणी पोहोचवण्यासाठी उपकालवे व बंदिस्त नलिका वितरण प्रणालीचे काम.",
        progressPercent: 78,
        sanctionedYear: "2024-25",
        representativeId: mla.id
      },
      {
        titleEn: "Bari to Kalsubai Base Eco-Tourism Road & Parking Plaza",
        titleMr: "बारी ते कळसूबाई पायथा पर्यटन रस्ता व वाहनतळ प्रकल्प",
        villageEn: "Bari",
        villageMr: "बारी",
        circleName: "Shendi",
        category: "TOURISM_HERITAGE",
        status: "COMPLETED",
        budgetEn: "₹ 8.40 Cr",
        budgetMr: "₹ ८.४० कोटी",
        descriptionEn:
          "Widened asphalt approach road, solar high-mast lights, trekker sanitation block, and local women SHG food stalls.",
        descriptionMr:
          "रुंदीकरण केलेला डांबरी रस्ता, सौर हायमास्ट दिवे, पर्यटक स्वच्छतागृह व स्थानिक महिला बचत गट स्टॉल्स सुविधा.",
        progressPercent: 100,
        sanctionedYear: "2023-24",
        representativeId: mla.id
      },
      {
        titleEn: "Rajur – Ratanwadi – Bhandardara Ghat Strengthening & Safety Barriers",
        titleMr: "राजूर – रतनवाडी – भंडारदरा घाट रस्ता मजबुतीकरण व संरक्षण कठडे",
        villageEn: "Ratanwadi & Rajur",
        villageMr: "रतनवाडी व राजूर",
        circleName: "Rajur",
        category: "ROADS_BRIDGES",
        status: "COMPLETED",
        budgetEn: "₹ 18.20 Cr",
        budgetMr: "₹ १८.२० कोटी",
        descriptionEn:
          "All-weather road resurfacing, concrete retaining walls, and crash barriers for safe monsoon tourism and tribal hamlet connectivity.",
        descriptionMr:
          "पावसाळी पर्यटनासाठी व आदिवासी वाड्यांच्या दळणवळणासाठी बारमाही रस्ता डांबरीकरण व संरक्षक भिंती.",
        progressPercent: 100,
        sanctionedYear: "2023-24",
        representativeId: mla.id
      },
      {
        titleEn: "Kotul Rural Sub-District Hospital Maternal & Trauma Wing",
        titleMr: "कोतूळ ग्रामीण रुग्णालय प्रसूती व ट्रॉमा केअर कक्ष विस्तारीकरण",
        villageEn: "Kotul",
        villageMr: "कोतूळ",
        circleName: "Kotul",
        category: "EDUCATION_HEALTH",
        status: "IN_PROGRESS",
        budgetEn: "₹ 11.60 Cr",
        budgetMr: "₹ ११.६० कोटी",
        descriptionEn:
          "New 30-bed maternal ward, digital X-ray unit, and 24x7 emergency ambulance bay serving Kotul and Bramhanwada circles.",
        descriptionMr:
          "कोतूळ व ब्राह्मणवाडा मंडळातील नागरिकांसाठी ३० खाटांचा प्रसूती कक्ष, डिजिटल एक्स-रे व २४ तास रुग्णवाहिका सेवा.",
        progressPercent: 65,
        sanctionedYear: "2024-25",
        representativeId: mla.id
      },
      {
        titleEn: "Amruteshwar Heritage Precinct Conservation & Riverfront",
        titleMr: "अमृतेश्वर मंदिर परिसर संवर्धन व प्रवरा घाट सुशोभीकरण",
        villageEn: "Ratanwadi",
        villageMr: "रतनवाडी",
        circleName: "Shendi",
        category: "TOURISM_HERITAGE",
        status: "SANCTIONED",
        budgetEn: "₹ 6.75 Cr",
        budgetMr: "₹ ६.७५ कोटी",
        descriptionEn:
          "Stone pathway restoration, heritage information signage in Marathi/English, and eco-friendly waste management.",
        descriptionMr:
          "दगडी पादचारी मार्ग, मराठी व इंग्रजी माहिती फलक व पर्यावरणपूरक कचरा व्यवस्थापन प्रकल्प.",
        progressPercent: 20,
        sanctionedYear: "2025-26",
        representativeId: mp.id
      },
      {
        titleEn: "Samsherpur – Tahakari Bridge & Ashram Shala Smart Classrooms",
        titleMr: "समशेरपूर – टाहाकारी पूल व आश्रमशाळा स्मार्ट क्लासरूम",
        villageEn: "Samsherpur & Tahakari",
        villageMr: "समशेरपूर व टाहाकारी",
        circleName: "Samsherpur",
        category: "ROADS_BRIDGES",
        status: "COMPLETED",
        budgetEn: "₹ 9.80 Cr",
        budgetMr: "₹ ९.८० कोटी",
        descriptionEn:
          "High-level bridge across Adhala stream eliminating monsoon cut-offs, paired with 12 digital smart classrooms.",
        descriptionMr:
          "आढळा ओढ्यावर उच्चस्तरीय पूल बांधून पावसाळ्यातील संपर्क तुटणे थांबवले व १२ स्मार्ट वर्गखोल्यांची उभारणी.",
        progressPercent: 100,
        sanctionedYear: "2023-24",
        representativeId: mla.id
      },
      {
        titleEn: "Bhandardara Dam Spillway Bridge Reconstruction (Bhandardara – Shendi Road)",
        titleMr: "भंडारदरा ते शेंडी रस्त्यावरील भंडारदरा डॅमच्या स्पिलवे पुलाची पुनर्बांधणी (अमृतकाळ योजना ५०५४)",
        villageEn: "Bhandardara & Shendi",
        villageMr: "भंडारदरा व शेंडी",
        circleName: "Shendi",
        category: "ROADS_BRIDGES",
        status: "SANCTIONED",
        budgetEn: "₹ 3.00 Cr",
        budgetMr: "₹ ३ कोटी",
        descriptionEn:
          "Under Amrutkal Yojana 5054, ₹3 Crore has been sanctioned for reconstructing the Bhandardara Dam spillway bridge on the Bhandardara–Shendi road after a structural audit declared the existing bridge unsafe for traffic. Work is set to begin within 15–20 days to ensure safety for tourists, local citizens, and transport.",
        descriptionMr:
          "अमृतकाळ योजना ५०५४ अंतर्गत भंडारदरा ते शेंडी रस्त्यावरील भंडारदरा धरणाच्या स्पिलवे पुलाची पुनर्बांधणी करण्यासाठी ३ कोटी रुपये निधी मंजूर करण्यात आला आहे. स्ट्रक्चरल ऑडिटमध्ये पूल धोकादायक ठरल्याने नागरिकांच्या व पर्यटकांच्या सुरक्षिततेसाठी येत्या १५ ते २० दिवसांत कामाला प्रत्यक्ष सुरुवात होणार आहे.",
        progressPercent: 10,
        sanctionedYear: "2025-26",
        representativeId: mla.id
      }
    ]
  });

  // 7. 5 Tahsil Official Posts
  await prisma.tahsilOfficial.deleteMany();
  await prisma.tahsilOfficial.createMany({
    data: [
      {
        nameEn: "Shri. Siddharth More (IAS/MPSC)",
        nameMr: "श्री. सिद्धार्थ मोरे",
        postEn: "Tahsildar & Taluka Magistrate",
        postMr: "तहसीलदार तथा तालुका दंडाधिकारी",
        departmentEn: "Revenue Department, Akole",
        departmentMr: "महसूल विभाग, अकोले",
        officeAddressEn: "Tahsil Office, Near Bus Stand, Akole - 422601",
        officeAddressMr: "तहसील कार्यालय, बस स्थानकाजवळ, अकोले - ४२२६०१",
        phone: "02424-221222",
        email: "tahsil.akole@maharashtra.gov.in",
        displayOrder: 1
      },
      {
        nameEn: "Smt. Vaishali Chavan",
        nameMr: "श्रीमती वैशाली चव्हाण",
        postEn: "Sub-Divisional Officer (Prant)",
        postMr: "उपविभागीय अधिकारी (प्रांताधिकारी)",
        departmentEn: "Sangamner–Akole Sub-Division",
        departmentMr: "संगमनेर–अकोले उपविभाग",
        officeAddressEn: "SDO Office, Administrative Building, Akole",
        officeAddressMr: "प्रांत कार्यालय, प्रशासकीय इमारत, अकोले",
        phone: "02425-225300",
        email: "sdo.akole@maharashtra.gov.in",
        displayOrder: 2
      },
      {
        nameEn: "Shri. Amarjit Patil",
        nameMr: "श्री. अमरजीत पाटील",
        postEn: "Block Development Officer (BDO)",
        postMr: "गट विकास अधिकारी (BDO)",
        departmentEn: "Panchayat Samiti, Akole",
        departmentMr: "पंचायत समिती, अकोले",
        officeAddressEn: "Panchayat Samiti Bhavan, Akole - 422601",
        officeAddressMr: "पंचायत समिती भवन, अकोले - ४२२६०१",
        phone: "02424-221234",
        email: "bdo.akole@maharashtra.gov.in",
        displayOrder: 3
      },
      {
        nameEn: "Smt. Snehal Kulkarni",
        nameMr: "श्रीमती स्नेहल कुलकर्णी",
        postEn: "Chief Officer (Mukhyadhikari)",
        postMr: "मुख्याधिकारी, नगरपंचायत",
        departmentEn: "Akole Nagar Panchayat",
        departmentMr: "अकोले नगरपंचायत",
        officeAddressEn: "Nagar Panchayat Office, Main Road, Akole",
        officeAddressMr: "नगरपंचायत कार्यालय, मुख्य रस्ता, अकोले",
        phone: "02424-221455",
        email: "co.akolenp@maharashtra.gov.in",
        displayOrder: 4
      },
      {
        nameEn: "Shri. Pravin Gunjal",
        nameMr: "श्री. प्रवीण गुंजाळ",
        postEn: "Taluka Agriculture Officer",
        postMr: "तालुका कृषी अधिकारी",
        departmentEn: "Agriculture & Pik Vima Cell",
        departmentMr: "कृषी विभाग व पीक विमा कक्ष",
        officeAddressEn: "Krishi Bhavan, Market Yard Road, Akole",
        officeAddressMr: "कृषी भवन, बाजार समिती रोड, अकोले",
        phone: "02424-221510",
        email: "tao.akole@maharashtra.gov.in",
        displayOrder: 5
      }
    ]
  });

  // 8. 5 Setu / Citizen Services Checklists
  const servicesData = [
    {
      slug: "7-12-utara-8a",
      titleEn: "7/12 Utara & 8A Land Extract",
      titleMr: "७/१२ उतारा व ८-अ खाते उतारा",
      departmentEn: "Revenue / Mahabhulekh",
      departmentMr: "महसूल विभाग / महाभूलेख",
      feeEn: "₹ 15 (Digitally Signed)",
      feeMr: "₹ १५ (डिजिटल स्वाक्षरीसह)",
      processingTimeEn: "Instant Online / 1 Day at Setu",
      processingTimeMr: "तात्काळ ऑनलाइन / सेतू केंद्रात १ दिवस",
      documentsEn: JSON.stringify([
        "District, Taluka & Village Name",
        "Survey Number / Gat Number",
        "Khata Number (for 8A)",
        "Aadhaar Card (for Setu counter)"
      ]),
      documentsMr: JSON.stringify([
        "जिल्हा, तालुका व गावाचे नाव",
        "सर्व्हे नंबर / गट नंबर",
        "खाते नंबर (८-अ साठी)",
        "आधार कार्ड (सेतू केंद्रासाठी)"
      ]),
      officialUrl: "https://bhulekh.mahabhumi.gov.in",
      displayOrder: 1
    },
    {
      slug: "income-certificate",
      titleEn: "Income Certificate (उत्पन्नाचा दाखला)",
      titleMr: "उत्पन्नाचा दाखला (१ / ३ वर्षीय)",
      departmentEn: "Tahsil Setu Kendra",
      departmentMr: "तहसील सेतू केंद्र",
      feeEn: "₹ 33.60 (Setu Govt. Fee)",
      feeMr: "₹ ३३.६० (शासकीय सेतू शुल्क)",
      processingTimeEn: "7 Working Days",
      processingTimeMr: "७ कार्यालयीन दिवस",
      documentsEn: JSON.stringify([
        "Aadhaar Card & Ration Card copy",
        "Talathi Income Verification Report",
        "Salary Slip / Form 16 or Self-Declaration",
        "Passport Size Photo & Mobile OTP"
      ]),
      documentsMr: JSON.stringify([
        "आधार कार्ड व रेशन कार्ड प्रत",
        "तलाठी उत्पन्न पडताळणी अहवाल",
        "पगार पत्रक / फॉर्म १६ किंवा स्वयंघोषणापत्र",
        "पासपोर्ट फोटो व मोबाईल ओटीपी"
      ]),
      officialUrl: "https://aaplesarkar.mahaonline.gov.in",
      displayOrder: 2
    },
    {
      slug: "caste-validity-certificate",
      titleEn: "Caste & Validity Certificate",
      titleMr: "जातीचा दाखला व जात वैधता प्रमाणपत्र",
      departmentEn: "SDO Office & BARTI Scrutiny",
      departmentMr: "प्रांत कार्यालय व जात पडताळणी समिती",
      feeEn: "₹ 57 (Caste Cert.)",
      feeMr: "₹ ५७ (जातीचा दाखला)",
      processingTimeEn: "21 Working Days",
      processingTimeMr: "२१ कार्यालयीन दिवस",
      documentsEn: JSON.stringify([
        "School Leaving Certificate (LC) with caste mention",
        "Blood relative's Caste Validity / 1950–1967 revenue proof",
        "Genealogy Affidavit (वंशावळ प्रतिज्ञापत्र)",
        "Aadhaar Card & Residence Proof"
      ]),
      documentsMr: JSON.stringify([
        "जात नमूद असलेला शाळा सोडल्याचा दाखला (LC)",
        "रक्ताच्या नातेवाईकांचा जात वैधता दाखला / १९५० पूर्वीचा पुरावा",
        "वंशावळ प्रतिज्ञापत्र (Affidavit)",
        "आधार कार्ड व रहिवासी पुरावा"
      ]),
      officialUrl: "https://barti.maharashtra.gov.in",
      displayOrder: 3
    },
    {
      slug: "domicile-certificate",
      titleEn: "Age, Nationality & Domicile Certificate",
      titleMr: "वय, राष्ट्रीयत्व व अधिवास (डोमिसाईल) दाखला",
      departmentEn: "Tahsil Office / Aaple Sarkar",
      departmentMr: "तहसील कार्यालय / आपले सरकार",
      feeEn: "₹ 33.60",
      feeMr: "₹ ३३.६०",
      processingTimeEn: "7 to 15 Working Days",
      processingTimeMr: "७ ते १५ कार्यालयीन दिवस",
      documentsEn: JSON.stringify([
        "Birth Certificate or School LC",
        "15 Years Maharashtra Residence Proof (Light Bill / 7-12 / Ration Card)",
        "Self-Declaration Form",
        "Aadhaar Card"
      ]),
      documentsMr: JSON.stringify([
        "जन्म दाखला किंवा शाळा सोडल्याचा दाखला",
        "१५ वर्षे महाराष्ट्रातील वास्तव्याचा पुरावा (वीजबिल / ७-१२ / रेशन कार्ड)",
        "स्वयंघोषणापत्र",
        "आधार कार्ड"
      ]),
      officialUrl: "https://aaplesarkar.mahaonline.gov.in",
      displayOrder: 4
    },
    {
      slug: "ration-card-services",
      titleEn: "Ration Card (New / Name Add / e-KYC)",
      titleMr: "रेशन कार्ड (नवीन / नाव वाढवणे / ई-केवायसी)",
      departmentEn: "Taluka Supply Office (पुरवठा शाखा)",
      departmentMr: "तालुका पुरवठा शाखा, अकोले",
      feeEn: "₹ 20 – ₹ 50",
      feeMr: "₹ २० – ₹ ५०",
      processingTimeEn: "15 Working Days",
      processingTimeMr: "१५ कार्यालयीन दिवस",
      documentsEn: JSON.stringify([
        "Aadhaar Cards of all family members",
        "Gas Connection / Electricity Bill",
        "Income Proof & Passport Photos of Head of Family",
        "Surrender Certificate (if transferring from another taluka)"
      ]),
      documentsMr: JSON.stringify([
        "कुटुंबातील सर्व सदस्यांची आधार कार्डे",
        "गॅस कनेक्शन किंवा वीजबिल",
        "उत्पन्नाचा दाखला व कुटुंब प्रमुखाचा फोटो",
        "नाव कमी केल्याचा दाखला (इतर ठिकाणाहून आल्यास)"
      ]),
      officialUrl: "https://mahafood.gov.in",
      displayOrder: 5
    }
  ];

  for (const s of servicesData) {
    await prisma.citizenService.upsert({
      where: { slug: s.slug },
      update: s,
      create: s
    });
  }

  // 9. Notices
  await prisma.notice.deleteMany();
  await prisma.notice.createMany({
    data: [
      {
        titleEn: "Monsoon Trek Safety Advisory: Kalsubai & Harishchandragad",
        titleMr: "पावसाळी ट्रेक सुरक्षा सूचना: कळसूबाई व हरिश्चंद्रगड",
        contentEn:
          "Trekkers are advised to hire certified local guides at Bari and Pachnai, avoid night ascents during red weather alerts, and carry zero-plastic waste back.",
        contentMr:
          "बारी व पाचनई येथे नोंदणीकृत स्थानिक वाटाड्यांची मदत घ्यावी. अतिवृष्टीच्या इशाऱ्यादरम्यान रात्रीचा ट्रेक टाळावा व प्लास्टिक कचरा परत न्यावा.",
        category: "ADVISORY",
        isUrgent: true,
        isPinned: true,
        validUntil: "2026-09-30"
      },
      {
        titleEn: "Pradhan Mantri Pik Vima Yojana (Kharif) Registration Deadline",
        titleMr: "प्रधानमंत्री पीक विमा योजना (खरीप) नोंदणी अंतिम मुदत",
        contentEn:
          "Farmers in all 12 revenue circles can register Kharif crops (Paddy, Bajra, Soybean) at CSC centres or via PMFBY portal before 31st July.",
        contentMr:
          "सर्व १२ महसूल मंडळांतील शेतकऱ्यांनी भात, बाजरी, सोयाबीन पीक विमा नोंदणी ३१ जुलैपूर्वी सीएससी केंद्रातून पूर्ण करावी.",
        category: "SCHEME",
        isUrgent: true,
        isPinned: true,
        validUntil: "2026-07-31"
      },
      {
        titleEn: "Special Gramsabha Schedule: PESA & Forest Rights",
        titleMr: "विशेष ग्रामसभा वेळापत्रक: पेसा कायदा व वनहक्क",
        contentEn:
          "Quarterly PESA Gramsabhas scheduled across Rajur, Shendi, Khirvire, and Kotul tribal clusters on 15th of this month at 11:00 AM.",
        contentMr:
          "राजूर, शेंडी, खिरविरे आणि कोतूळ विभागातील ग्रामपंचायतींमध्ये या महिन्याच्या १५ तारखेला सकाळी ११ वा. विशेष पेसा ग्रामसभा आयोजित करण्यात आली आहे.",
        category: "GRAMSABHA",
        isUrgent: false,
        isPinned: true,
        validUntil: "2026-12-31"
      }
    ]
  });

  // 10. Sponsors
  await prisma.sponsor.deleteMany();
  await prisma.sponsor.createMany({
    data: [
      {
        nameEn: "Sahyadri Agro & Dairy Co-op, Akole",
        nameMr: "सह्याद्री अ‍ॅग्रो व डेअरी को-ऑप, अकोले",
        taglineEn: "Empowering Akole's Dairy & Organic Farmers since 1998",
        taglineMr: "१९९८ पासून अकोल्यातील दूध उत्पादक व सेंद्रिय शेतकऱ्यांची साथ",
        tier: "CHIEF_PATRON",
        websiteUrl: "https://example.com",
        contactPhone: "02424-221800",
        displayOrder: 1,
        isActive: true
      },
      {
        nameEn: "Bhandardara Eco-Retreat & Resorts",
        nameMr: "भंडारदरा इको-रिट्रीट अँड रिसॉर्ट्स",
        taglineEn: "Sustainable Sahyadri Hospitality & Guided Treks",
        taglineMr: "निसर्गपूरक सह्याद्री आतिथ्य व मार्गदर्शित पर्यटन",
        tier: "ASSOCIATE",
        websiteUrl: "https://example.com",
        contactPhone: "9823009988",
        displayOrder: 2,
        isActive: true
      },
      {
        nameEn: "Akole Taluka Sahakari Patpedhi",
        nameMr: "अकोले तालुका सहकारी पतपेढी",
        taglineEn: "Trusted Rural Banking & Micro-Enterprise Finance",
        taglineMr: "विश्वासार्ह ग्रामीण बँकिंग व लघुउद्योग अर्थसहाय्य",
        tier: "ASSOCIATE",
        websiteUrl: "https://example.com",
        contactPhone: "02424-221910",
        displayOrder: 3,
        isActive: true
      },
      {
        nameEn: "Akole Education & Tribal Welfare Foundation",
        nameMr: "अकोले शिक्षण व आदिवासी कल्याण प्रतिष्ठान",
        taglineEn: "Digital Literacy & Youth Skill Partner",
        taglineMr: "डिजिटल साक्षरता व युवक कौशल्य विकास भागीदार",
        tier: "INSTITUTIONAL",
        websiteUrl: "https://example.com",
        contactPhone: "02424-221777",
        displayOrder: 4,
        isActive: true
      }
    ]
  });

  // 11. Sample Grievances
  const grievancesData = [
    {
      ticketId: "AKL-2026-1041",
      citizenName: "Ramesh Madhe",
      mobile: "9822112233",
      circleName: "Shendi",
      villageName: "Ratanwadi",
      category: "ROAD",
      description: "Monsoon pothole repair needed near Ratanwadi approach culvert before weekend tourist rush.",
      status: "FORWARDED",
      adminRemarks: "Forwarded to PWD Sub-Division Rajur for immediate patching.",
      userId: citizenUser.id
    },
    {
      ticketId: "AKL-2026-1042",
      citizenName: "Sunita Bhangare",
      mobile: "9765443322",
      circleName: "Kotul",
      villageName: "Kotul",
      category: "WATER_SUPPLY",
      description: "Ward No. 3 drinking water pipeline valve leakage near primary school.",
      status: "UNDER_REVIEW",
      adminRemarks: "Grampanchayat water supply engineer inspected site; valve replacement scheduled.",
      userId: citizenUser.id
    },
    {
      ticketId: "AKL-2026-1043",
      citizenName: "Ganesh Aher",
      mobile: "9423005566",
      circleName: "Akole",
      villageName: "Akole",
      category: "REVENUE_TAHSIL",
      description: "Request for correction of Khata area mismatch in 8A extract for Gat No. 214.",
      status: "RESOLVED",
      adminRemarks: "Circle Officer verified mutation entry; updated 8A extract issued via Setu.",
      userId: null
    }
  ];

  for (const g of grievancesData) {
    await prisma.grievance.upsert({
      where: { ticketId: g.ticketId },
      update: g,
      create: g
    });
  }

  // 12. Default Newsletter Issue
  const existingIssues = await prisma.newsletterIssue.count();
  if (existingIssues === 0) {
    await prisma.newsletterIssue.create({
      data: {
        titleEn: "Akole: A Unique World",
        titleMr: "अकोले: एक अनोखं जग",
        issueLabelEn: "December 2026 / Issue 1",
        issueLabelMr: "डिसेंबर २०२६ / अंक १",
        summaryEn:
          "A monthly digest of Akole Taluka's Sahyadri peaks, Bhandardara Dam, ancient Hemadpanti temples, and civic development works—bringing together sustainable eco-tourism, cultural heritage, and transparent governance.",
        summaryMr:
          "अकोले तालुक्यातील सह्याद्रीच्या पर्वतरांगा, कळसूबाई शिखर, भंडारदरा धरण, प्राचीन हेमाडपंती मंदिरे आणि लोककल्याणकारी विकासकामांचा मासिक आढावा. पर्यावरणपूरक पर्यटन, स्थानिक संस्कृती संवर्धन आणि पारदर्शक प्रशासन यांचा संगम या अंकात मांडण्यात आला आहे.",
        coverImage:
          "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1400&q=80",
        isPublished: true
      }
    });
  }

  console.log("Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
