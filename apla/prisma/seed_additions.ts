import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Aaple Akole additions (Temples, Colleges, Hotels & Resorts)...");

  // 1. Sacred Temples (ANCIENT_TEMPLE) — safe upsert by slug
  const temples = [
    {
      slug: "agasti-rishi-ashram-akole",
      nameEn: "Agasti Rishi Maharaj Ashram & Mandir",
      nameMr: "अगस्ती ऋषी महाराज आश्रम व मंदिर, अकोले",
      category: "ANCIENT_TEMPLE",
      shortDescEn:
        "Sacred riverside ashram on the banks of the Pravara River associated with Sage Agastya's penance.",
      shortDescMr:
        "प्रवरा नदीच्या काठी वसलेले महर्षी अगस्ती मुनींच्या तपोभूमीचे पवित्र तीर्थक्षेत्र व आश्रम.",
      historyEn:
        "Located in Akole town along the sacred Pravara River, Agasti Rishi Maharaj Ashram is revered across Maharashtra as the meditation site of Sage Agastya. Devotees gather in large numbers during Shravan and Mahashivratri.",
      historyMr:
        "अकोले शहरात प्रवरा नदीच्या तीरावर वसलेला अगस्ती ऋषी महाराज आश्रम हा महर्षी अगस्तींच्या तपोभूमीमुळे अत्यंत पवित्र मानला जातो. श्रावण मास आणि महाशिवरात्रीला येथे भाविकांची मोठी गर्दी असते.",
      elevation: "610 m",
      distanceAkole: "1 km",
      distancePune: "152 km",
      distanceMumbai: "178 km",
      bestSeasonEn: "All Year (Shravan & Winter)",
      bestSeasonMr: "वर्षभर (श्रावण मास व हिवाळा विशेष)",
      difficulty: "Easy",
      latitude: 19.5418,
      longitude: 74.0068,
      imageUrl:
        "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80",
      galleryUrls: JSON.stringify([]),
      featured: true,
      bookingUrl: "https://maharashtratourism.gov.in"
    },
    {
      slug: "shri-siddheshwar-temple-akole",
      nameEn: "Shri Siddheshwar Temple, Akole",
      nameMr: "श्री सिद्धेश्वर मंदिर, अकोले",
      category: "ANCIENT_TEMPLE",
      shortDescEn:
        "Historic stone Shiva shrine and spiritual landmark of Akole town on the Pravara riverfront.",
      shortDescMr:
        "अकोले शहराचे ग्रामदैवत व प्रवरा काठावरील प्राचीन पाषाणकालीन श्री सिद्धेश्वर शिवमंदिर.",
      historyEn:
        "Shri Siddheshwar Temple is one of Akole's oldest stone shrines overlooking the Pravara River. Known for its serene courtyard, carved Deepmal, and vibrant Mahashivratri and Kartik Poornima festivals.",
      historyMr:
        "प्रवरा नदीकाठी असलेले श्री सिद्धेश्वर मंदिर हे अकोल्यातील प्राचीन पाषाणकालीन शिवालय आहे. येथील भव्य दीपमाळ, शांत परिसर आणि महाशिवरात्री यात्रा विशेष प्रसिद्ध आहे.",
      elevation: "612 m",
      distanceAkole: "1.5 km",
      distancePune: "153 km",
      distanceMumbai: "179 km",
      bestSeasonEn: "All Year",
      bestSeasonMr: "वर्षभर",
      difficulty: "Easy",
      latitude: 19.5435,
      longitude: 74.0095,
      imageUrl:
        "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1200&q=80",
      galleryUrls: JSON.stringify([]),
      featured: false,
      bookingUrl: "https://maharashtratourism.gov.in"
    },
    {
      slug: "gangadhareshwar-temple-akole",
      nameEn: "Gangadhareshwar Temple, Akole",
      nameMr: "गंगाधरेश्वर मंदिर, अकोले",
      category: "ANCIENT_TEMPLE",
      shortDescEn:
        "Ancient Hemadpanti-style Shiva temple celebrated for its tranquil ghat and traditional architecture.",
      shortDescMr:
        "प्राचीन हेमाडपंती स्थापत्यशैलीतील गंगाधरेश्वर शिवमंदिर व शांत नदीघाट परिसर.",
      historyEn:
        "Gangadhareshwar Temple stands as a fine example of regional stone masonry in Akole, drawing pilgrims throughout the year for daily Rudrabhishek and Kartik celebrations.",
      historyMr:
        "अकोले येथील गंगाधरेश्वर मंदिर हे सुंदर कोरीव दगडी बांधकामासाठी ओळखले जाते. येथे वर्षभर भाविक दर्शनासाठी व रुद्राभिषेकासाठी येतात.",
      elevation: "615 m",
      distanceAkole: "2 km",
      distancePune: "154 km",
      distanceMumbai: "180 km",
      bestSeasonEn: "All Year",
      bestSeasonMr: "वर्षभर",
      difficulty: "Easy",
      latitude: 19.5452,
      longitude: 74.0041,
      imageUrl:
        "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80",
      galleryUrls: JSON.stringify([]),
      featured: false,
      bookingUrl: "https://maharashtratourism.gov.in"
    },
    {
      slug: "jagdamba-temple-tahakari",
      nameEn: "Jagdamba Mata Temple, Tahakari",
      nameMr: "जगदंबा माता मंदिर, टाहाकारी",
      category: "ANCIENT_TEMPLE",
      shortDescEn:
        "12th-century Yadava-era star-shaped stone temple on the Adhala River at Tahakari.",
      shortDescMr:
        "आढळा नदीकाठी टाहाकारी येथील १२व्या शतकातील यादवकालीन तारांकित पाषाण मंदिर.",
      historyEn:
        "Situated in Tahakari village on the banks of the Adhala River, the Jagdamba Mata Temple dates back to the 12th century Yadava period. Known for its star-shaped ground plan and carved pillars, it is a major spiritual and heritage landmark of Akole.",
      historyMr:
        "आढळा नदीच्या काठी टाहाकारी गावात वसलेले जगदंबा माता मंदिर हे १२व्या शतकातील यादवकालीन शिल्पकलेचे उत्कृष्ट उदाहरण आहे. तारांकित रचना आणि कोरीव स्तंभांसाठी हे मंदिर प्रसिद्ध आहे.",
      elevation: "640 m",
      distanceAkole: "18 km",
      distancePune: "168 km",
      distanceMumbai: "188 km",
      bestSeasonEn: "All Year",
      bestSeasonMr: "वर्षभर",
      difficulty: "Easy",
      latitude: 19.5567,
      longitude: 73.9275,
      imageUrl:
        "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
      galleryUrls: JSON.stringify([]),
      featured: true,
      bookingUrl: "https://maharashtratourism.gov.in"
    }
  ];

  for (const t of temples) {
    await prisma.place.upsert({
      where: { slug: t.slug },
      update: {
        nameEn: t.nameEn,
        nameMr: t.nameMr,
        category: t.category,
        shortDescEn: t.shortDescEn,
        shortDescMr: t.shortDescMr,
        historyEn: t.historyEn,
        historyMr: t.historyMr,
        imageUrl: t.imageUrl,
        featured: t.featured
      },
      create: t
    });
  }

  // 2. Colleges & Educational Institutes
  const collegesData = [
    {
      nameEn: "Agasti Arts, Commerce & Dadasaheb Rupwate Science College",
      nameMr: "अगस्ती कला, वाणिज्य व दादासाहेब रूपवते विज्ञान महाविद्यालय, अकोले",
      locationEn: "Akole Town",
      locationMr: "अकोले शहर",
      category: "ARTS_COMMERCE_SCIENCE",
      affiliationEn: "Savitribai Phule Pune University (SPPU)",
      affiliationMr: "सावित्रीबाई फुले पुणे विद्यापीठ (SPPU)",
      coursesOffered: "B.A., B.Com, B.Sc., M.A., M.Com, M.Sc.",
      establishedYear: 1974,
      websiteUrl: "https://agasticollege.edu.in",
      isFeatured: true
    },
    {
      nameEn: "ATES Technical Campus (Engineering & Polytechnic)",
      nameMr: "एटीईएस टेक्निकल कॅम्पस (अभियांत्रिकी व तंत्रनिकेतन), अकोले",
      locationEn: "Akole (Brahmanwada Road)",
      locationMr: "अकोले (ब्राह्मणवाडा रोड)",
      category: "ENGINEERING_POLYTECHNIC",
      affiliationEn: "SPPU / MSBTE / AICTE",
      affiliationMr: "पुणे विद्यापीठ / MSBTE / AICTE",
      coursesOffered: "B.E. Computer, Civil, Mechanical, Diploma Engineering",
      establishedYear: 2009,
      websiteUrl: "https://atesakole.edu.in",
      isFeatured: true
    },
    {
      nameEn: "Adv. M. N. Deshmukh Arts, Science & Commerce College, Rajur",
      nameMr: "अ‍ॅड. एम. एन. देशमुख कला, विज्ञान व वाणिज्य महाविद्यालय, राजूर",
      locationEn: "Rajur (Akole Taluka)",
      locationMr: "राजूर (ता. अकोले)",
      category: "ARTS_COMMERCE_SCIENCE",
      affiliationEn: "Savitribai Phule Pune University (SPPU)",
      affiliationMr: "सावित्रीबाई फुले पुणे विद्यापीठ (SPPU)",
      coursesOffered: "B.A., B.Com, B.Sc., Tribal Studies & Competitive Exam Cell",
      establishedYear: 1993,
      websiteUrl: "https://mndcollegerajur.org",
      isFeatured: true
    },
    {
      nameEn: "Matoshri Radha College of Pharmacy",
      nameMr: "मातोश्री राधा कॉलेज ऑफ फार्मसी, अकोले",
      locationEn: "Akole–Virgaon Road",
      locationMr: "अकोले–विरगाव रोड",
      category: "PHARMACY",
      affiliationEn: "PCI New Delhi / DBATU / MSBTE",
      affiliationMr: "PCI नवी दिल्ली / DBATU / MSBTE",
      coursesOffered: "D.Pharm, B.Pharm",
      establishedYear: 2018,
      websiteUrl: "https://matoshripharmacy.in",
      isFeatured: false
    },
    {
      nameEn: "Abhinav Institute of Management & IT, Akole",
      nameMr: "अभिनव इन्स्टिट्यूट ऑफ मॅनेजमेंट अँड आयटी, अकोले",
      locationEn: "Akole Town",
      locationMr: "अकोले शहर",
      category: "MANAGEMENT_IT",
      affiliationEn: "Savitribai Phule Pune University (SPPU)",
      affiliationMr: "सावित्रीबाई फुले पुणे विद्यापीठ (SPPU)",
      coursesOffered: "BBA, BCA, B.Sc. (Computer Science), MBA",
      establishedYear: 2012,
      websiteUrl: "https://abhinavakole.edu.in",
      isFeatured: false
    }
  ];

  for (const c of collegesData) {
    const existing = await prisma.college.findFirst({
      where: { nameEn: c.nameEn }
    });
    if (existing) {
      await prisma.college.update({ where: { id: existing.id }, data: c });
    } else {
      await prisma.college.create({ data: c });
    }
  }

  // 3. Hotels, Resorts & Dining
  const hotelsData = [
    {
      nameEn: "MTDC Holiday Resort, Bhandardara",
      nameMr: "एमटीडीसी हॉलिडे रिसॉर्ट, भंडारदरा",
      areaEn: "Bhandardara / Shendi",
      areaMr: "भंडारदरा / शेंडी",
      type: "RESORT_STAY",
      specialtyEn: "Lake-facing cottages overlooking Arthur Lake & Wilson Dam",
      specialtyMr: "आर्थर सरोवर व विल्सन धरणासमोर निसर्गरम्य कॉटेजेस व कुटुंब निवास",
      priceRange: "₹₹₹",
      contactPhone: "02424-252032",
      isSponsor: true,
      isFeatured: true
    },
    {
      nameEn: "Sahyadri Lakeview Agro Resort & Dining",
      nameMr: "सह्याद्री लेकव्ह्यू अ‍ॅग्रो रिसॉर्ट व डायनिंग",
      areaEn: "Bhandardara / Shendi",
      areaMr: "भंडारदरा / शेंडी",
      type: "AGRO_TOURISM",
      specialtyEn: "Authentic Maharashtrian Pithla-Bhakri, tent camping & firefly trails",
      specialtyMr: "अस्सल गावरान पिठलं-भाकरी, तंबू निवास व काजवा महोत्सव मार्गदर्शन",
      priceRange: "₹₹",
      contactPhone: "9823009988",
      isSponsor: true,
      isFeatured: true
    },
    {
      nameEn: "Anandvan Resort, Bhandardara",
      nameMr: "आनंदवन रिसॉर्ट, भंडारदरा",
      areaEn: "Bhandardara / Shendi",
      areaMr: "भंडारदरा / शेंडी",
      type: "RESORT_STAY",
      specialtyEn: "Luxury hill-view villas, infinity lawn & multi-cuisine dining",
      specialtyMr: "प्रीमियम हिल-व्ह्यू व्हिला, लॉन व मल्टी-क्युझिन रेस्टॉरंट",
      priceRange: "₹₹₹₹",
      contactPhone: "02424-252100",
      isSponsor: false,
      isFeatured: true
    },
    {
      nameEn: "Hotel Pravara Regency & Family Garden",
      nameMr: "हॉटेल प्रवरा रीजन्सी व फॅमिली गार्डन, अकोले",
      areaEn: "Akole Town",
      areaMr: "अकोले शहर",
      type: "FAMILY_RESTAURANT",
      specialtyEn: "Pure Veg & Non-Veg family dining, AC rooms & banquet hall",
      specialtyMr: "शाकाहारी व मांसाहारी फॅमिली रेस्टॉरंट, एसी रूम्स व मंगल कार्यालय",
      priceRange: "₹₹",
      contactPhone: "02424-221600",
      isSponsor: true,
      isFeatured: true
    },
    {
      nameEn: "Hotel Sahyadri Plaza Lodging & Boarding",
      nameMr: "हॉटेल सह्याद्री प्लाझा लॉजिंग अँड बोर्डिंग, अकोले",
      areaEn: "Akole Town",
      areaMr: "अकोले शहर",
      type: "HOTEL_LODGING",
      specialtyEn: "Clean executive rooms near Akole Bus Stand with 24x7 parking",
      specialtyMr: "अकोले बस स्थानकाजवळ स्वच्छ व आरामदायी रूम्स व २४ तास पार्किंग",
      priceRange: "₹₹",
      contactPhone: "02424-221788",
      isSponsor: false,
      isFeatured: false
    }
  ];

  for (const h of hotelsData) {
    const existing = await prisma.hotelResort.findFirst({
      where: { nameEn: h.nameEn }
    });
    if (existing) {
      await prisma.hotelResort.update({ where: { id: existing.id }, data: h });
    } else {
      await prisma.hotelResort.create({ data: h });
    }
  }

  console.log("Seed additions completed successfully!");
}

main()
  .catch((e) => {
    console.error("Seed additions error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
