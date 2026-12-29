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
};
