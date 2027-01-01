/* Hello Teja! — data.js
 * ============================================================
 * STAFF: This is the ONLY file you need to edit for prices & offers.
 * Change price / oldPrice / stock / validity, save, and the app updates.
 *
 * ⚠️ The prices below are SAMPLE prices for the demo build.
 *    Replace every one with the shop's real price before launch.
 *    Ask Teja answers ONLY from this catalog — it never invents prices.
 * ============================================================ */
window.HELLO_TEJA = {
  shop: {
    name: "Teja Mobiles and Electronics",
    nameTe: "తేజా మొబైల్స్ అండ్ ఎలక్ట్రానిక్స్",
    town: "Chodavaram",
    townTe: "చోడవరం",
    addressEn: "Opp. Shivalayam Arch, Chodavaram",
    addressTe: "శివాలయం ఆర్చ్ ఎదురుగా, చోడవరం",
    phoneDisplay: "+91 98857 77106",
    whatsapp: "919885777106", // country code + number, digits only
    lat: 17.832,
    lon: 82.935,
    timezone: "Asia/Kolkata",
  },

  /* Catalog — Ask Teja and Offers read prices from here only. */
  catalog: [
    // ---- Phones ----
    { id: "redmi-note-14", type: "phone", brand: "Redmi",
      name: "Redmi Note 14 5G", price: 16999, oldPrice: 18999,
      camera: "108MP main camera", cameraScore: 9, batteryMah: 5110,
      gamingScore: 7, tags: ["camera", "5g", "value"],
      noteTe: "ఈ ధరలో అత్యుత్తమ కెమెరా", noteEn: "Best camera at this price" },
    { id: "galaxy-m35", type: "phone", brand: "Samsung",
      name: "Samsung Galaxy M35 5G", price: 18499, oldPrice: 21499,
      camera: "50MP with OIS", cameraScore: 8, batteryMah: 6000,
      gamingScore: 6, tags: ["battery", "5g", "samsung"],
      noteTe: "పెద్ద 6000mAh బ్యాటరీ, 2 రోజులు వస్తుంది", noteEn: "Big 6000mAh battery, lasts 2 days" },
    { id: "vivo-t3x", type: "phone", brand: "Vivo",
      name: "Vivo T3x 5G", price: 13999, oldPrice: 15999,
      camera: "50MP", cameraScore: 7, batteryMah: 6000,
      gamingScore: 7, tags: ["battery", "5g", "value"],
      noteTe: "₹15,000 లోపు బ్యాటరీ + స్పీడ్ రెండూ", noteEn: "Battery + speed under ₹15,000" },
    { id: "narzo-n65", type: "phone", brand: "Realme",
      name: "Realme Narzo N65 5G", price: 12499, oldPrice: 13999,
      camera: "50MP", cameraScore: 6, batteryMah: 5000,
      gamingScore: 6, tags: ["budget", "5g"],
      noteTe: "తక్కువ ధరలో 5G", noteEn: "5G at a low price" },
    { id: "iqoo-z9x", type: "phone", brand: "iQOO",
      name: "iQOO Z9x 5G", price: 12999, oldPrice: 14999,
      camera: "50MP", cameraScore: 6, batteryMah: 6000,
      gamingScore: 9, tags: ["gaming", "battery", "5g"],
      noteTe: "గేమింగ్ కోసం బెస్ట్ బడ్జెట్ ఫోన్", noteEn: "Best budget gaming phone" },
    { id: "galaxy-a55", type: "phone", brand: "Samsung",
      name: "Samsung Galaxy A55 5G", price: 38999, oldPrice: 42999,
      camera: "50MP OIS, premium", cameraScore: 10, batteryMah: 5000,
      gamingScore: 8, tags: ["camera", "premium", "samsung"],
      noteTe: "ప్రీమియం కెమెరా, మెటల్ బాడీ", noteEn: "Premium camera, metal body" },

    // ---- TVs ----
    { id: "mi-x-43", type: "tv", brand: "Xiaomi",
      name: "Mi X Series 43\" 4K TV", price: 24999, oldPrice: 32999,
      sizeInch: 43, tags: ["4k", "value"],
      noteTe: "హాల్ కోసం 43 అంగుళాలు సరిపోతుంది", noteEn: "43 inch suits most halls" },
    { id: "samsung-crystal-55", type: "tv", brand: "Samsung",
      name: "Samsung Crystal 4K 55\" TV", price: 42990, oldPrice: 52900,
      sizeInch: 55, tags: ["4k", "premium"],
      noteTe: "పెద్ద హాల్ / సినిమా అనుభవం", noteEn: "For a big hall / cinema feel" },
    { id: "lg-32", type: "tv", brand: "LG",
      name: "LG 32\" Smart TV", price: 15990, oldPrice: 19990,
      sizeInch: 32, tags: ["bedroom"],
      noteTe: "బెడ్‌రూమ్ కోసం సరిపోతుంది", noteEn: "Right size for a bedroom" },

    // ---- Accessories ----
    { id: "boat-airdopes", type: "accessory", brand: "boAt",
      name: "boAt Airdopes (TWS Earbuds)", price: 1299, oldPrice: 2490,
      tags: ["audio"], noteTe: "మంచి బాస్, తక్కువ ధర", noteEn: "Good bass, low price" },
    { id: "charger-67w", type: "accessory", brand: "Generic",
      name: "67W Fast Charger + Cable", price: 999, oldPrice: 1499,
      tags: ["charging"], noteTe: "ఫాస్ట్ ఛార్జింగ్ సపోర్ట్", noteEn: "Supports fast charging" },
  ],

  /* Offers — shown on the home page. emiMonths used for the EMI line. */
  offers: [
    { id: "off-note14", catalogId: "redmi-note-14", badgeTe: "ఈ రోజు ఆఫర్", badgeEn: "Today's Offer",
      validityTe: "31 డిసెంబర్ 2026 వరకు", validityEn: "Valid till 31 Dec 2026", emiMonths: 12,
      /* Home banner headline (v3 mock design): A + highlighted B + C */
      headlineATe: "రెడ్‌మీ నోట్ 14 పై బంపర్ ", headlineBTe: "ఆఫర్!", headlineCTe: "",
      headlineAEn: "Bumper ", headlineBEn: "offer", headlineCEn: " on Redmi Note 14 5G!" },
    { id: "off-mi43", catalogId: "mi-x-43", badgeTe: "ధర తగ్గింది", badgeEn: "Price Drop",
      validityTe: "స్టాక్ ఉన్నంత వరకు", validityEn: "While stock lasts", emiMonths: 12 },
    { id: "off-m35", catalogId: "galaxy-m35", badgeTe: "ఎక్స్ఛేంజ్ ఆఫర్", badgeEn: "Exchange Offer",
      validityTe: "పాత ఫోన్ తెస్తే అదనపు తగ్గింపు", validityEn: "Extra off with old phone exchange", emiMonths: 12 },
    { id: "off-boat", catalogId: "boat-airdopes", badgeTe: "కాంబో ఆఫర్", badgeEn: "Combo Offer",
      validityTe: "ఏ ఫోన్‌తోనైనా", validityEn: "With any phone purchase", emiMonths: 0 },
  ],

  quickQuestions: [
    { te: "₹15,000 లోపు మంచి ఫోన్ ఏది?", en: "Best phone under 15000?" },
    { te: "₹20,000 లోపు కెమెరా ఫోన్?", en: "Camera phone under 20000?" },
    { te: "గేమింగ్ కోసం ఏ ఫోన్?", en: "Phone for gaming?" },
    { te: "43 అంగుళాల TV ధర ఎంత?", en: "Price of 43 inch TV?" },
    { te: "Redmi Note 14 vs Samsung M35", en: "Redmi Note 14 vs Samsung M35" },
  ],

  /* ============================================================
   * BUSINESSES — Chodavaram local directory (Businesses tab).
   * Source: Places search (local-search / places details),
   * collected 1 Jan 2027. ONLY facts the Places tool returned are
   * recorded here — a missing phone/rating means the tool did not
   * return one, NOT that the business has none. Verify entries
   * with the businesses before public launch; listings are
   * informational only.
   * Fields: name, cat (category key), area (short locality line),
   * phone (optional, +91…), rating (optional, only if a source
   * returns one — none did on 1 Jan 2027, so no entry has one yet).
   * STAFF: edit this list like the catalog — add/remove entries,
   * fix a phone, and the Businesses tab updates. Category keys:
   * food, health, pharmacy, banks, grocery, electronics, lodging,
   * salon, petrol, travel, temples, schools, halls (last three
   * added in v11, same Places source, 1 Jan 2027).
   * `highlight: true` pins a gold "Famous" badge on a row (used for
   * the Swayambhu Vinayaka temple) — it does NOT pin the row to the
   * top; only `featured: true` does that (Teja Mobiles only).
   * ============================================================ */
  businesses: [
    /* Our own shop — pinned as the featured card (details mirror `shop` above). */
    { name: "Teja Mobiles and Electronics", cat: "electronics",
      area: "Opp. Shivalayam Arch", phone: "+919885777106", featured: true },

    // ---- Food ----
    { name: "Amaravathi AC Hotel", cat: "food", phone: "+919542990255" },
    { name: "Sarigama Rajula Meals Hotel", cat: "food",
      area: "SH-38, Chodavaram Road", phone: "+919849129928" },
    { name: "Sai Ruchi AC Family Restaurant", cat: "food",
      area: "Nowdu Veedhi", phone: "+919966782604" },
    { name: "Afra Biryani Point", cat: "food",
      area: "Ankupalem Rd", phone: "+919618081311" },
    { name: "Trendy Restaurant", cat: "food",
      area: "Opp. LIC Building, Vinayaka Temple" },
    { name: "Sunnetha Hotel", cat: "food",
      area: "SH-38, Chodavaram Road", phone: "+919491858562" },

    // ---- Hospitals & clinics ----
    { name: "Sri Rama Mother and Children Hospital", cat: "health",
      area: "SH-38, Chodavaram Road", phone: "+918934247123" },
    { name: "Sanjeevani Multi Speciality Hospital", cat: "health",
      area: "Beside RTC Bus Stand, Kandarpa Colony", phone: "+919493785012" },
    { name: "Lakshmi Children Hospital", cat: "health",
      area: "Chodavaram Rd", phone: "+919963445513" },
    { name: "S-Cure Hospital", cat: "health",
      area: "Near Prabhakar Pan Shop", phone: "+919121365633" },
    { name: "Government Hospital", cat: "health", area: "Devarapalli Rd" },

    // ---- Pharmacy ----
    { name: "MedPlus", cat: "pharmacy",
      area: "D.No. 8-94", phone: "+918639346725" },
    { name: "New Seshanandam Medical Stores", cat: "pharmacy",
      area: "Kothuru Junction", phone: "+919247947247" },
    { name: "Abhay Arogya Pharmacy", cat: "pharmacy",
      area: "Vyapari Veedhi", phone: "+918074288865" },
    { name: "Sunshine Pharmacy", cat: "pharmacy",
      area: "Shop No. 23", phone: "+917799303531" },

    // ---- Banks & ATMs ----
    { name: "State Bank of India", cat: "banks",
      area: "Kandarpa Street, near Srinivasa Theatre", phone: "+918934245039" },
    { name: "Union Bank of India", cat: "banks",
      area: "Main Road", phone: "+918934247373" },
    { name: "Bank of India", cat: "banks", area: "Nowdu Veedhi" },
    { name: "State Bank of India ATM", cat: "banks",
      area: "SH-38, Chodavaram Road", phone: "+918026599990" },

    // ---- Grocery & supermarkets ----
    { name: "Reliance Smart Point", cat: "grocery", area: "Beside Axis Bank" },
    { name: "SS Shopping Mall", cat: "grocery",
      area: "Chodavaram Rd", phone: "+918934247103" },
    { name: "Vuppala Venkateswarao Kirana and General Store", cat: "grocery",
      area: "Chedikada Road, near Bus Stand", phone: "+919440334098" },

    // ---- Mobiles & electronics ----
    { name: "Big C Mobiles Chodavaram", cat: "electronics",
      area: "Opp. RTC Bus Stand", phone: "+919247582888" },
    { name: "Happi Mobiles Chodavaram", cat: "electronics",
      area: "Main Road, Kandarpa Colony", phone: "+919652023666" },
    { name: "Swamy Electronics and Accessories", cat: "electronics",
      area: "Main Road, opp. RTC Complex", phone: "+919985586603" },
    { name: "STAR Mobile and Computer Care", cat: "electronics",
      area: "Main Road, near RTC Complex In-Gate", phone: "+919704714764" },

    // ---- Hotels & lodging ----
    { name: "Vagiswari Grand Hotel", cat: "lodging",
      area: "Nowdu Veedhi", phone: "+919348044446" },
    { name: "SSS Lodge", cat: "lodging", area: "Near RTC Complex" },

    // ---- Salons ----
    { name: "PNR Family Saloon", cat: "salon",
      area: "Beside SS Mart", phone: "+919704444885" },
    { name: "Ramya Beauty Parlour", cat: "salon",
      area: "Vyapari Veedhi, near Andhra Bank", phone: "+919440131350" },
    { name: "Shri Srinivasa Hair Style", cat: "salon", area: "SH-38" },

    // ---- Petrol bunks ----
    { name: "HP Petroleum Filling Station", cat: "petrol",
      area: "Anakapalle–Madugula Road", phone: "+919440132466" },
    { name: "IndianOil", cat: "petrol",
      area: "Arjunagiri", phone: "+916300507840" },
    { name: "Bharat Petroleum", cat: "petrol", phone: "+919346912057" },

    // ---- Bus & travel ----
    { name: "APSRTC Bus Stand", cat: "travel", area: "RTC Complex, Main Road" },

    // ---- Temples (v11) ----
    { name: "Sri Swayambhu Karya Siddhi Vinayaka Swamy Temple", cat: "temples",
      area: "Bazarstret", highlight: true },
    { name: "Shivalayam", cat: "temples", area: "SH 142" },
    { name: "Venkateswara Swamy Temple", cat: "temples",
      area: "Near Ramalayam", phone: "+918886838840" },
    { name: "Sri Santoshinatha temple, chodavaram", cat: "temples" },

    // ---- Schools & colleges (v11) ----
    { name: "ZP High School", cat: "schools" },
    { name: "Gayathri High School", cat: "schools" },
    { name: "Vasavi School", cat: "schools" },
    { name: "Bhashyam Public School", cat: "schools", area: "Ankupalem Rd" },
    { name: "Surya Mahathi Public School", cat: "schools",
      area: "Laxmipuram, Road", phone: "+919441515855" },
    { name: "KIDZEE Play School", cat: "schools", phone: "+919453039580" },
    { name: "Govt. Junior College", cat: "schools", area: "Colony Main Rd" },
    { name: "Ushodaya Degree College CDM", cat: "schools",
      area: "Chodavaram Rd", phone: "+918985025873" },
    { name: "Govt. Degree College", cat: "schools",
      area: "Colony Main Rd", phone: "+919440328736" },

    // ---- Function halls (v11) ----
    { name: "Sri Sitaram Kumar AC Function Hall", cat: "halls",
      area: "SH-38, Chodavaram Road", phone: "+919212708204" },
    { name: "Subharao Kalyana Mandapam", cat: "halls",
      area: "BN Road, opp. Vinayaka Temple", phone: "+919866025309" },
    { name: "V Convention Function Hall", cat: "halls", phone: "+918000800800" },
    { name: "Vaiibhav Function Hall and Guest Rooms", cat: "halls",
      phone: "+918934293494" },
    { name: "OYO Flagship Madhava Function Hall", cat: "halls",
      area: "Chodavaram Rd", phone: "+911246201530" },
    { name: "Sai Devi Function Hall", cat: "halls",
      area: "Annadanapuvari Street" },
    { name: "RS Function Hall", cat: "halls", area: "SH-38, Chodavaram Rd" },
    { name: "Sri Ravalamma Mini Function Hall", cat: "halls",
      area: "Chodavaram Rd" },
  ],

  /* ============================================================
   * EMERGENCY — local offices shown in the "Emergency & Important
   * Numbers" card at the top of the Businesses tab (the national
   * numbers 112 / 108 / 101 / 1098 / 181 are a constant in app.js).
   * Source: Places search (local-search / places details),
   * 1 Jan 2027 — only entries the tool returned are listed.
   * Searched but NOT returned by the tool, so deliberately absent:
   * the APEPDCL / electricity office and the Municipality office
   * in Chodavaram. Do not add a number here from memory — verify
   * first, then add it in the same format: name, area, phone
   * (phone optional; without one the row shows Directions only).
   * ============================================================ */
  emergencyLocal: [
    { name: "Chodavaram Police Station", area: "Venkannapalem",
      phone: "+916184232750" },
    { name: "Post office", area: "Kottur to p, s.peta Road",
      phone: "+918934245470" },
    { name: "MRO Office", area: "SH-38, Chodavaram Road" },
  ],

  /* ============================================================
   * BUS TIMINGS (v12) — APSRTC buses FROM Chodavaram.
   * Sources: redBus / MakeMyTrip / Goibibo route pages and the
   * BeInCareer APSRTC stop timetable, researched 1 Jan 2027.
   * Only fields a source actually supports are filled — a route
   * with no published online timetable keeps first/last/times
   * empty and says so in `freq`. These are BOOKING-SITE listings:
   * they do not capture every local ordinary service, so treat
   * all timings as INDICATIVE. Refresh yearly (next: Jan 2028).
   * ============================================================ */
  apsrtcUrl: "https://apsrtc.ap.gov.in",
  busRoutes: [
    { to: "Visakhapatnam", toTe: "విశాఖపట్నం",
      first: "10:10 AM", last: "01:00 PM",
      freq: "About 2 APSRTC services a day in online listings",
      freqTe: "ఆన్‌లైన్ లిస్టింగ్‌లలో రోజుకు సుమారు 2 APSRTC సర్వీసులు",
      times: ["10:10 AM", "01:00 PM"],
      source: "MakeMyTrip, Goibibo, redBus route pages" },
    { to: "Anakapalli", toTe: "అనకాపల్లి",
      first: "06:45 AM", last: "",
      freq: "About 10 APSRTC buses a day",
      freqTe: "రోజుకు సుమారు 10 APSRTC బస్సులు",
      times: [],
      source: "MakeMyTrip APSRTC Chodavaram–Anakapalle page" },
    { to: "Vijayawada", toTe: "విజయవాడ",
      first: "07:58 PM", last: "07:58 PM",
      freq: "1 online-bookable direct night service a day (private travels; listed as 19:58 / 20:28 on different days)",
      freqTe: "రోజుకు 1 ఆన్‌లైన్‌లో బుక్ చేయగల నేరుగా రాత్రి సర్వీసు (ప్రైవేట్ ట్రావెల్స్; వేర్వేరు రోజుల్లో 19:58 / 20:28 గా చూపించారు)",
      times: ["07:58 PM"],
      source: "redBus, AbhiBus route pages" },
    { to: "Narsipatnam", toTe: "నర్సీపట్నం",
      first: "06:20 AM", last: "07:10 PM",
      freq: "13–20+ APSRTC services a day",
      freqTe: "రోజుకు 13–20+ APSRTC సర్వీసులు",
      times: ["06:20 AM", "07:10 AM", "08:20 AM", "10:20 AM", "10:30 AM",
        "03:10 PM", "03:50 PM", "04:30 PM", "05:10 PM", "07:10 PM"],
      source: "redBus, Goibibo, MakeMyTrip route pages" },
    { to: "Madugula", toTe: "మాడుగుల",
      first: "06:40 AM", last: "10:25 PM",
      freq: "About 16 APSRTC buses a day",
      freqTe: "రోజుకు సుమారు 16 APSRTC బస్సులు",
      times: [],
      source: "BeInCareer APSRTC stop timetable (Lingala Tirugudu, near Chodavaram)" },
    { to: "Elamanchili", toTe: "ఏలమంచిలి",
      first: "", last: "",
      freq: "No online timetable is published for this route — please check APSRTC or at the bus stand",
      freqTe: "ఈ రూట్‌కు ఆన్‌లైన్ టైమ్‌టేబుల్ లేదు — దయచేసి APSRTC లో లేదా బస్టాండ్‌లో అడగండి",
      times: [],
      source: "No route listing found on redBus / MakeMyTrip / Goibibo (1 Jan 2027)" },
    { to: "Pendurthi", toTe: "పెందుర్తి",
      first: "", last: "",
      freq: "Buses towards Visakhapatnam run via Sabbavaram–Pendurthi; no online timetable is published — check APSRTC or at the bus stand",
      freqTe: "విశాఖపట్నం వైపు బస్సులు సబ్బవరం–పెందుర్తి మీదుగా వెళ్తాయి; ఆన్‌లైన్ టైమ్‌టేబుల్ లేదు — APSRTC లో లేదా బస్టాండ్‌లో అడగండి",
      times: [],
      source: "APSRTC route maps (OpenStreetMap wiki); no booking-site listing found" },
  ],

  /* ============================================================
   * MOVIES (v12) — theatres in Chodavaram + current shows.
   * Theatres from the Places connector (1 Jan 2027): Lakshmi
   * Theatre (Places lists the Nowdu Veedhi cinema as "Sri Sai
   * Lakshmi AC", +91 93480 44448) and Poorna Theatre (Cheedikada
   * Road). Srinivasa Theatre is included on the owner's word
   * (near SBI, Kandarpa Street — the v10 SBI listing says "near
   * Srinivasa Theatre") but Places did NOT return a Chodavaram
   * Srinivasa on 1 Jan 2027 — VERIFY before public launch.
   * Shows below are a REAL listing: District (district.in)
   * cinema page for Lakshmi Theatre, checked 1 Jan 2027, shows
   * dated 2 Jan 2027. Refresh WEEKLY — shows change every week.
   * Theatres with no verified online listing keep shows: [] and
   * the app shows a check-online/at-theatre fallback instead.
   * ============================================================ */
  moviesUpdated: "2 Jan 2027",
  theatres: [
    { name: "Lakshmi Theatre", area: "Nowdu Veedhi",
      phone: "+919348044448",
      bookUrl: "https://www.district.in/movies/lakshmi-theatre-nowdu-veedhi-chodavaram-CD473",
      shows: [
        { title: "Reality (2D)", times: ["11:00 AM", "02:30 PM", "06:30 PM"] },
        { title: "Jumanji: Open World (3D)", times: ["11:00 AM", "06:30 PM"] },
        { title: "Veera Manikanta (2D)", times: ["02:30 PM"] },
      ] },
    { name: "Poorna Theatre", area: "Cheedikada Road",
      phone: "+918341444232", shows: [] },
    { name: "Srinivasa Theatre", area: "Kandarpa Street", shows: [] },
  ],
};
