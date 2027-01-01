/* Hello Teja! — app.js (v15.1, 3D colour category icons in the grid)
 * v15.1: the Home category grid shows the owner's 3D colour icon
 * images (CAT_IMGS — each already sits in its pastel disc) instead
 * of the v15 SVG glyphs, and two grid labels follow the owner's
 * screenshot (Shop / Directory instead of Today / Businesses; the
 * slim chip bar keeps Today / Businesses). Presentation only —
 * destinations and wiring unchanged.
 * (was: v15, Grab-style restyle in the mascot's orange)
 * v15: SKIN ONLY — no behaviour changes. The owner approved the
 * Grab super-app layout from the mock (solid header, search card
 * overlapping the header's bottom edge, round pastel icon grid for
 * the 8 categories, soft-grey body, white cards), then changed the
 * colour from Grab green to the mascot logo's orange (header
 * gradient #FF9E2C → #F07013; brand #F07013, brand-dark #C2570A,
 * tint #FFF1E2 — all in styles.css; the SVG art palette in this
 * file swapped to the same warm family). The header carries the
 * mascot avatar; the real idol photo + name moves to a white card
 * on Home under the new #catGrid (renderCatGrid — same CAT_CATS /
 * CAT_VIEWS / goCat wiring as the slim header bar, which now hides
 * on Home). WhatsApp green stays only on WhatsApp buttons.
 * (was: v13, staff data routes + live Supabase catalog)
 * v13: three staff data routes + business maintenance. (1) Price
 * sheet importer (staff/import-prices.mjs — offline tooling).
 * (2) A discreet Staff view (footer link only) with an in-memory
 * PIN gate: staff edit products AND businesses through the
 * staff-save Edge Function (the PIN and service key never live in
 * this file). (3) WhatsApp price-change buttons in the Staff view.
 * Read path: on boot the app fetches the Supabase products and
 * businesses tables (anon key, read-only) and MERGES them over
 * data.js — never a blind replace, because data.js catalog items
 * are richer (camera, scores, tags, noteTe/noteEn): matched rows
 * override price/oldPrice/noteEn (products) or cat/phone/area/
 * featured (businesses), active=false rows hide their data.js
 * twin, unmatched rows append with sensible defaults, and an
 * empty or failed fetch leaves data.js exactly as-is.
 * (was: v9, Ask Teja AI via Gemini backend + rule fallback)
 * v9: Ask Teja can answer with REAL AI. When ASK_AI_ENDPOINT (below) is
 * set, ask() POSTs {q, lang, catalog, history} to the Supabase Edge
 * Function in backend/ (which holds the Gemini key — the key is NEVER
 * in this file or the repo) and shows Gemini's answer; on ANY error or
 * timeout it silently falls back to the rule-based engine. Endpoint
 * empty (as shipped, and in the preview) = rules only. See
 * backend/SETUP.md for the owner's go-live steps.
 * (was: v8.3, retail layout + Royal Sea Blue + news slides)
 * v8.3: the News tab gains a Way2News-style SLIDES view alongside the
 * existing LIST view, with a [Slides | List] segmented toggle (Slides
 * is the default; the choice persists in "ht_news_view"). Slides show
 * one headline per big card — publisher chip, large headline, relative
 * time, "Read full story →" (links out) and a "3 / 12" counter — with
 * Prev/Next buttons and horizontal swipe. Both modes render from the
 * same fetched/cached headlines and the same legal-safe fields only.
 * (was: v8.2, install helper)
 * v8.2: install helper card at the top of Home. A QR scan only OPENS
 * the site — no phone auto-installs a PWA — so: Android Chrome gets a
 * one-tap Install button from beforeinstallprompt, iPhone Safari gets
 * the 3 manual Share → Add to Home Screen steps, and a trust-strip
 * "Add to Home Screen" button re-opens the flow. Card hides when the
 * app runs standalone, and for 30 days after dismissal
 * ("ht_install_hide_until"). Decision logic: decideInstallCard().
 * (was: v8.1, Ask Teja brand/type matching)
 * v8 (owner-chosen look): the header is now a solid Royal Sea Blue
 * retail band (#0B5FA5) with white text, a white search pill under
 * the brand row (submitting a query sends it to Ask Teja), category
 * circles instead of tinted quick-service chips, and the whole
 * palette switched to the blue family — brand #0B5FA5, brand-dark
 * #084A82, tint #E4EFF9 — with NO amber/marigold and NO teal left
 * (WhatsApp green remains only on WhatsApp buttons, in CSS). The
 * owner first picked Marigold Amber, then overruled himself for
 * Royal Sea Blue; blue is the final decision. All v7 behaviour and
 * overlap fixes are unchanged.
 * (was: v7, phone-width fixes + de-clutter on v6)
 * v7 fixes (from a phone-width browser hunt on the live site): ALL
 * decorative shapes removed from tab views/headings (the pastel wash
 * now sits only behind the header); carousel slides restructured —
 * badge row on top (tag + OFF badge), heading never line-clamped,
 * price on its own row, small 72px art slot instead of the CSS phone
 * that clipped slide 1's heading; sunrise/sunset pair given a clear
 * 16px gap; SW cache bumped to hello-teja-v7 with a full purge of
 * older hello-teja caches; tiny "Hello Teja! v7" label in the Home
 * footer so the owner can confirm the update landed.
 * v6 fixes (from a live browser test of the deployed site): decorative
 * blobs moved into a clipped layer + solid sticky header (no backdrop
 * blur, no fixed-attachment body gradients — they caused scroll
 * ghosting and black bands), weather condition on its own line,
 * panchangam sunrise/sunset grid that shrinks instead of clipping in
 * Telugu, more clearance above the bottom nav, inline-SVG product art
 * on offer cards, calmer carousel headline, darker muted text, the
 * header date follows the SELECTED language, Quick Services now open
 * real bottom sheets (Recharge / Exchange / Repair) that send a
 * prefilled WhatsApp message, and Ask Teja no longer duplicates a
 * repeated question.
 * v4 added: staggered load-in motion, skeleton shimmer while weather /
 * panchangam load, a sticky shrinking header, a Quick Services row
 * (Recharge / New Phones / Repair / Exchange), the featured banner as a
 * swipeable auto-advancing carousel, a slim trust strip (only verified
 * shop facts), icon suggestion chips and a typing indicator in Ask Teja.
 * All motion respects prefers-reduced-motion (CSS + a JS check).
 * Home layout (v8): solid blue retail header band with the idol badge,
 * EN | తెలుగు pill and search bar; combined weather+panchangam card;
 * category circles; white featured-offer carousel; centred Ask Teja
 * mic card; white bottom nav. (Earlier versions reproduced the v3
 * cream mock — superseded by the owner's retail-layout choice.)
 * Language: ONE language at a time — English (default, as in the mock) or
 * Telugu — via the header toggle. Choice persists in localStorage
 * ("ht_lang"). Every UI string lives in the I18N dictionary below; dynamic
 * sections render in the selected language only — including the header
 * date line (v6: it follows the selected language).
 *
 * Real: Open-Meteo weather, fatcalendar panchangam (fetched per language,
 *       location-verified), offers/catalog from data.js, WhatsApp links.
 * Demo: OTP login is simulated (MSG91 not yet connected) — labelled DEMO.
 * Ask Teja: rule-based over data.js by default; real Gemini AI when
 *       ASK_AI_ENDPOINT is configured (v9, see backend/SETUP.md).
 * News: Google News RSS headlines (Telugu edition) fetched in-browser via
 *       public relays (rss2json, then allorigins). LEGAL-SAFE display:
 *       headline + publisher name + relative time ONLY — no article text,
 *       no summaries, no images; every headline links out to the story.
 *       The link-out cards below the list remain as the fallback.
 */
(function () {
  "use strict";
  const D = window.HELLO_TEJA;
  const SHOP = D.shop;
  const $ = (id) => document.getElementById(id);

  /* Ask Teja AI (v9): URL of the ask-teja Supabase Edge Function
   * (backend/supabase/functions/ask-teja). EMPTY string = AI off and
   * Ask Teja uses the rule-based engine only. The Gemini API key lives
   * ONLY in the function's Supabase secrets — never in this file.
   * Go-live steps: backend/SETUP.md. */
  const ASK_AI_ENDPOINT = "https://cpxzhvdcacrllmnnhcbd.supabase.co/functions/v1/ask-teja";
  const ASK_AI_TIMEOUT_MS = 12000;

  /* Staff data backend (v13): the HelloTeja Supabase project.
   * SUPABASE_ANON_KEY is the project's PUBLIC anon key — safe to
   * embed here: row-level security lets it only SELECT rows from
   * the products/businesses tables. It can never write. All writes
   * go through the staff-save Edge Function, which checks the
   * staff PIN server-side (the PIN and the service-role key are
   * Supabase secrets — never in this file). Empty key = backend
   * off, the app runs purely on data.js. */
  const SUPABASE_URL = "https://cpxzhvdcacrllmnnhcbd.supabase.co";
  const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNweHpodmRjYWNybGxtbm5oY2JkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg3ODE2ODEsImV4cCI6MjExNDM1NzY4MX0.GnuUL80UTfSDW3HaAxu-ovy5aLFUd8jRjinqMhCNpMY";
  const STAFF_SAVE_ENDPOINT = SUPABASE_URL + "/functions/v1/staff-save";
  // No active= filter on reads: the merge needs inactive rows too,
  // so active=false can act as a tombstone for its data.js twin and
  // the staff editor can list (and re-activate) hidden rows. If the
  // SELECT policy only exposes active rows, reads simply return
  // those and the merge degrades gracefully.
  const PRODUCTS_URL = SUPABASE_URL + "/rest/v1/products?select=*&order=sort.asc";
  const BUSINESSES_URL = SUPABASE_URL + "/rest/v1/businesses?select=*&order=sort.asc";
  const fmtINR = (n) => "₹" + n.toLocaleString("en-IN");
  const waLink = (text) => "https://wa.me/" + SHOP.whatsapp + "?text=" + encodeURIComponent(text);

  /* ================= i18n ================= */
  const I18N = {
    te: {
      shopName: "తేజా మొబైల్స్ అండ్ ఎలక్ట్రానిక్స్, చోడవరం",
      searchPlaceholder: "ఫోన్లు, TVలు, యాక్సెసరీలు వెతకండి…",
      searchLabel: "వెతకండి",
      namasteLine: "నమస్కారం,",
      idolName: "శ్రీ స్వయంభూ కార్య సిద్ధి వినాయక స్వామి",
      idolSub: "చోడవరం ప్రసిద్ధ వినాయక దేవాలయం",
      loadingWeather: "వాతావరణం లోడ్ అవుతోంది…",
      loadingPanchang: "పంచాంగం లోడ్ అవుతోంది…",
      srcNote: "వాతావరణం: Open-Meteo • పంచాంగం: fatcalendar.com",
      featuredBadge: "ప్రత్యేక ఆఫర్",
      viewOffers: "ఆఫర్లు చూడండి",
      grabOffer: "ఆఫర్ పొందండి",
      askWord1: "తేజాను", askWord2: "అడగండి",
      askTeLine: "ఏమి తెలుసుకోవాలి?",
      askSubHome: "మీ భాషలో ఏదైనా అడగండి",
      tapSpeak: "మాట్లాడడానికి నొక్కండి • Tap to speak",
      shopTitle: "దుకాణం",
      qsRecharge: "రీఛార్జ్", qsPhones: "కొత్త ఫోన్లు", qsRepair: "రిపేర్", qsExchange: "ఎక్స్ఛేంజ్",
      qsPhonesQ: "₹20,000 లోపు మంచి ఫోన్ ఏది?",
      qsExchangeQ: "పాత ఫోన్ ఎక్స్ఛేంజ్ చేయవచ్చా?",
      callShop: "దుకాణానికి కాల్ చేయండి",
      waRepairMsg: "నమస్కారం Teja Mobiles! నా ఫోన్‌కు రిపేర్ కావాలి. మోడల్: ",
      sheetClose: "మూసివేయండి",
      qsRechargeTitle: "మొబైల్ రీఛార్జ్",
      qsOperator: "ఆపరేటర్",
      qsMobileNum: "మొబైల్ నంబర్",
      qsAmount: "మొత్తం",
      qsOther: "ఇతర",
      qsOtherAmt: "ఇతర మొత్తం (₹)",
      qsAmountPh: "మొత్తం నమోదు చేయండి",
      qsSendWa: "WhatsApp లో పంపండి",
      qsErrOperator: "దయచేసి ఆపరేటర్ ఎంచుకోండి.",
      qsErrAmount: "దయచేసి మొత్తం ఎంచుకోండి.",
      rechargeMsg: (op, num, amt) => "నమస్కారం Teja Mobiles! దయచేసి రీఛార్జ్ చేయండి — ఆపరేటర్: " + op + ", నంబర్: " + num + ", మొత్తం: ₹" + amt + ".",
      qsExchangeTitle: "పాత ఫోన్ ఎక్స్ఛేంజ్",
      exModel: "పాత ఫోన్ మోడల్",
      exModelPh: "ఉదా: Redmi Note 10",
      exCondition: "ఫోన్ పరిస్థితి",
      exCondWorking: "బాగా పనిచేస్తోంది",
      exCondScreen: "స్క్రీన్ పగిలింది",
      exCondDead: "ఆన్ అవ్వడం లేదు",
      exErrModel: "దయచేసి పాత ఫోన్ మోడల్ రాయండి.",
      exErrCond: "దయచేసి ఫోన్ పరిస్థితి ఎంచుకోండి.",
      exchangeMsg: (model, cond) => "నమస్కారం Teja Mobiles! నా పాత ఫోన్ ఎక్స్ఛేంజ్ చేయాలనుకుంటున్నాను — మోడల్: " + model + ", పరిస్థితి: " + cond + ". దయచేసి ఎక్స్ఛేంజ్ విలువ చెప్పండి.",
      qsRepairTitle: "ఫోన్ రిపేర్",
      rpModel: "ఫోన్ మోడల్",
      rpModelPh: "ఉదా: Redmi Note 14",
      rpProblem: "సమస్య ఏమిటి?",
      rpProblemPh: "ఉదా: స్క్రీన్ పగిలింది, బ్యాటరీ త్వరగా అయిపోతోంది",
      repairMsg: (model, problem) => "నమస్కారం Teja Mobiles! నా ఫోన్‌కు రిపేర్ కావాలి." +
        (model ? " మోడల్: " + model + "." : "") + (problem ? " సమస్య: " + problem + "." : "") +
        " దయచేసి ఖర్చు, సమయం చెప్పండి.",
      demoNote: "డెమో — వివరాలకు README చూడండి.",
      install: "యాప్ ఇన్‌స్టాల్ చేయండి",
      installTitle: "Hello Teja! ఇన్‌స్టాల్ చేయండి!",
      installSub: "పూర్తి స్క్రీన్ యాప్ పొందండి — Play Store అవసరం లేదు, కొన్ని సెకన్లే పడుతుంది.",
      installIos1: "క్రింద ఉన్న Share (↑) బటన్ నొక్కండి",
      installIos2: "“Add to Home Screen” ఎంచుకోండి",
      installIos3: "“Add” నొక్కండి — Hello Teja! మీ హోమ్ స్క్రీన్‌పై వస్తుంది",
      installStripBtn: "హోమ్ స్క్రీన్‌కు జోడించండి",
      installDismiss: "మూసివేయండి",
      offersTitle: "ఈ రోజు ఆఫర్లు",
      confirmPrices: "దయచేసి ధరలు దుకాణంలో నిర్ధారించండి.",
      askTitle: "తేజాను అడగండి",
      askSub: "ఫోన్లు, TVల గురించి అడగండి. మాట్లాడటానికి మైక్ నొక్కండి.",
      askPlaceholder: "ఉదా: 15000 లోపు మంచి ఫోన్?",
      askBtn: "అడగండి",
      askAiNote: "Teja సమాధానాలు Google Gemini AI ద్వారా · ధరలు ఎప్పుడూ మా దుకాణ జాబితా నుండే",
      newsTitle: "చోడవరం వార్తలు",
      newsSub: "వార్త చదవడానికి నొక్కండి — అసలు వార్తా సైట్‌లోనే తెరుచుకుంటుంది.",
      newsLocal: "చోడవరం వార్తలు — Google News",
      newsDistrict: "అనకాపల్లి జిల్లా వార్తలు — Google News",
      newsCredit: "శీర్షికలు Google News ద్వారా — పూర్తి వార్త చదవడానికి శీర్షికను నొక్కండి, ప్రచురణకర్త సైట్‌లో తెరుచుకుంటుంది.",
      newsLoading: "శీర్షికలు లోడ్ అవుతున్నాయి…",
      newsFail: "ప్రస్తుతం శీర్షికలు లోడ్ కాలేదు — క్రింది లింకుల నుండి వార్తలు చదవండి.",
      newsUpdated: (x) => "అప్‌డేట్: " + x,
      newsRefresh: "వార్తలు రిఫ్రెష్ చేయండి",
      newsViewSlides: "స్లైడ్‌లు",
      newsViewList: "జాబితా",
      newsReadFull: "పూర్తి వార్త చదవండి",
      newsPrev: "మునుపటి వార్త",
      newsNext: "తదుపరి వార్త",
      newsCounter: (i, n) => i + " / " + n,
      relNow: "ఇప్పుడే",
      relMin: (n) => n + " నిమి. క్రితం",
      relHour: (n) => n + " గం. క్రితం",
      relDay: (n) => n + (n === 1 ? " రోజు క్రితం" : " రోజుల క్రితం"),
      navHome: "హోమ్", navOffers: "ఆఫర్లు", navAsk: "అడగండి", navNews: "వార్తలు", navBiz: "వ్యాపారాలు",
      bizTitle: "చోడవరం వ్యాపారాలు",
      bizSub: "మన ఊరి దుకాణాలు, సేవలు — కాల్ చేయండి లేదా దారి చూడండి.",
      bizSearchPh: "వ్యాపారం పేరు వెతకండి…",
      bizFeatured: "మన దుకాణం",
      bizCall: "కాల్ చేయండి",
      bizDirections: "దారి చూడండి",
      bizNoResults: "సరిపోయే వ్యాపారాలు లేవు. వెతుకులాట లేదా విభాగం మార్చండి.",
      bizAddTitle: "మీ వ్యాపారం చేర్చండి — ఉచిత లిస్టింగ్",
      bizAddSub: "చోడవరంలో మీ దుకాణం లేదా సేవ ఉందా? ఈ జాబితాలో ఉచితంగా చేర్చుకోండి.",
      bizAddBtn: "WhatsApp లో అడగండి",
      bizAddMsg: "నమస్కారం Teja Mobiles! నా వ్యాపారాన్ని Hello Teja! డైరెక్టరీలో చేర్చాలనుకుంటున్నాను. వ్యాపారం పేరు: , విభాగం: ",
      bizCatAll: "అన్నీ",
      bizCat_food: "భోజనం", bizCat_health: "ఆసుపత్రులు", bizCat_pharmacy: "మెడికల్ షాపులు",
      bizCat_banks: "బ్యాంకులు / ATM", bizCat_grocery: "కిరాణా", bizCat_electronics: "మొబైల్ / ఎలక్ట్రానిక్స్",
      bizCat_lodging: "లాడ్జింగ్", bizCat_salon: "సెలూన్", bizCat_petrol: "పెట్రోల్ బంకులు",
      bizCat_travel: "బస్సు / ప్రయాణం",
      bizCat_temples: "దేవాలయాలు", bizCat_schools: "పాఠశాలలు & కళాశాలలు",
      bizCat_halls: "ఫంక్షన్ హాళ్లు",
      catToday: "ఈ రోజు", catOffers: "ఆఫర్లు", catAsk: "తేజాను అడగండి",
      catNews: "వార్తలు", catBiz: "వ్యాపారాలు", catBus: "బస్సు సమయాలు",
      catMovies: "సినిమాలు", catEmergency: "అత్యవసరం",
      catGridShop: "షాపు", catGridBiz: "డైరెక్టరీ",
      busTitle: "బస్సు సమయాలు",
      busSub: "చోడవరం నుండి APSRTC బస్సులు — గమ్యం ఎంచుకోండి.",
      busFrom: "చోడవరం నుండి",
      busFirst: "మొదటి బస్సు", busLast: "చివరి బస్సు", busFreq: "సర్వీసులు",
      busMainTimes: "ప్రధాన బయలుదేరు సమయాలు",
      busNote: "సమయాలు సూచన మాత్రమే — పండుగ రోజుల్లో మారవచ్చు. దయచేసి APSRTC వెబ్‌సైట్‌లో లేదా బస్టాండ్‌లో నిర్ధారించండి.",
      busApsrtcBtn: "APSRTC వెబ్‌సైట్",
      busUpdated: "డేటా అప్‌డేట్: జనవరి 2027 · తదుపరి రిఫ్రెష్: జనవరి 2028",
      busSource: (s) => "మూలం: " + s,
      movTitle: "సినిమాలు",
      movSub: "చోడవరంలో ప్రస్తుత సినిమాలు — థియేటర్ ఎంచుకోండి.",
      movNowShowing: "ఇప్పుడు ప్రదర్శితం",
      movBook: "టిక్కెట్లు బుక్ చేయండి",
      movNoShows: "ఈ థియేటర్‌కు ఈ వారం సినిమాలు & సమయాలు ఆన్‌లైన్‌లో ఇంకా లేవు — దయచేసి District / BookMyShow లో లేదా థియేటర్ వద్ద చూడండి.",
      movUpdated: (d) => "షో డేటా అప్‌డేట్: " + d + " · సమయాలు ప్రతి వారం మారుతాయి",
      bizGoBusT: "బస్సు సమయాలు", bizGoBusS: "చోడవరం నుండి APSRTC బస్సులు",
      bizGoMovT: "సినిమాలు", bizGoMovS: "చోడవరం థియేటర్లలో ప్రస్తుత సినిమాలు",
      bizFamous: "ప్రసిద్ధి చెందినది",
      emgTitle: "అత్యవసర & ముఖ్య నంబర్లు",
      emgPolice: "పోలీస్", emgAmbulance: "అంబులెన్స్", emgFire: "అగ్నిమాపక",
      emgChild: "పిల్లల హెల్ప్‌లైన్", emgWomen: "మహిళా హెల్ప్‌లైన్",
      loginTitle: "లాగిన్",
      loginDemoNote: "ఇది డెమో OTP మాత్రమే — MSG91 ఇంకా సెటప్ కాలేదు, అసలు SMS రాదు.",
      phoneLabel: "మొబైల్ నంబర్",
      phonePlaceholder: "10 అంకెల నంబర్",
      sendOtp: "OTP పంపండి",
      otpLabel: "OTP నమోదు చేయండి",
      otpPlaceholder: "4 అంకెలు",
      verifyOtp: "నిర్ధారించండి",
      logout: "లాగౌట్",
      invalidPhone: "సరైన 10 అంకెల మొబైల్ నంబర్ ఇవ్వండి.",
      wrongOtp: "తప్పు OTP. పైన చూపిన DEMO OTP నమోదు చేయండి.",
      demoOtpLine: (otp) => "DEMO OTP: " + otp,
      helloUser: (ph) => "నమస్కారం! +91 " + ph + " (డెమో లాగిన్)",
      wHumidity: "తేమ", wSunrise: "సూర్యోదయం", wSunset: "సూర్యాస్తమయం",
      weatherFail: "వాతావరణం ఇప్పుడు లోడ్ కాలేదు. ఇంటర్నెట్ చూసి మళ్ళీ ప్రయత్నించండి.",
      panchTitle: "PANCHANGAM",
      pTithi: "తిథి", pNakshatra: "నక్షత్రం", pRahu: "రాహుకాలం",
      panchSoon: "పంచాంగం వివరాలు త్వరలో వస్తాయి.",
      panchVerify: "ముద్రిత పంచాంగంతో సరిచూసుకోండి.",
      save: "ఆదా", perMonth: "/నెల", months: "నెలలు",
      reserve: "WhatsApp లో రిజర్వ్ చేయండి",
      welcome: "నమస్కారం! నేను తేజా. ఫోన్ / TV గురించి ఏదైనా అడగండి.",
      waReserveMsg: (name, price) => "నమస్కారం Teja Mobiles! Hello Teja! నుండి — నాకు " + name + " (" + price + ") రిజర్వ్ చేయండి.",
      waShopMsg: "నమస్కారం Teja Mobiles! Hello Teja! నుండి మెసేజ్ చేస్తున్నాను.",
      staffTitle: "సిబ్బంది",
      staffSub: "దుకాణ సిబ్బంది మాత్రమే — ధరలు & వ్యాపారాలు ఇక్కడ మార్చండి.",
      staffOffNote: "సిబ్బంది సేవ్ ఇంకా ఆన్ కాలేదు — జాబితా చూడవచ్చు, కానీ మార్పులు సేవ్ అవ్వవు. అప్పటివరకు WhatsApp ద్వారా మార్పు పంపండి.",
      staffPinLabel: "సిబ్బంది PIN",
      staffPinPh: "PIN నమోదు చేయండి",
      staffVerifyBtn: "నిర్ధారించండి",
      staffPinWrong: "తప్పు PIN. మళ్ళీ ప్రయత్నించండి.",
      staffPinOk: "PIN సరైనది ✓",
      staffWaTitle: "WhatsApp లో ధర మార్పు పంపండి",
      staffWaSub: "బటన్ నొక్కండి — ఖాళీలు నింపి పంపండి, మేము యాప్‌లో అప్‌డేట్ చేస్తాము.",
      staffWaPrice: "ధర మార్పు",
      staffWaNew: "కొత్త వస్తువు",
      staffWaRemove: "వస్తువు తీసేయండి",
      staffWaPriceMsg: "ధర మార్పు: వస్తువు ___, కొత్త ధర ₹___",
      staffWaNewMsg: "కొత్త వస్తువు: పేరు ___, బ్రాండ్ ___, ధర ₹___, వివరం ___",
      staffWaRemoveMsg: "వస్తువు తీసేయండి: పేరు ___",
      staffProductsTitle: "వస్తువులు & ధరలు",
      staffBizTitle: "వ్యాపారాలు",
      staffName: "పేరు",
      staffBrand: "బ్రాండ్",
      staffType: "రకం",
      staffPrice: "ధర ₹",
      staffOldPrice: "పాత ధర ₹",
      staffNote: "గమనిక",
      staffActive: "యాప్‌లో చూపించు",
      staffSaveBtn: "సేవ్ చేయండి",
      staffDeleteBtn: "తీసేయండి",
      staffAddBtn: "జోడించండి",
      staffSavedToast: "సేవ్ అయింది ✓ — యాప్‌లో లైవ్",
      staffDeletedToast: "తీసేశాము ✓",
      staffSaveFail: "సేవ్ కాలేదు. మళ్ళీ ప్రయత్నించండి.",
      staffDeleteConfirm: (n) => "“" + n + "” తీసేయాలా?",
      staffCat: "విభాగం",
      staffPhone: "ఫోన్",
      staffArea: "ప్రాంతం",
      staffFeatured: "ప్రధానంగా చూపించు (Featured)",
      staffTypePhone: "ఫోన్",
      staffTypeTv: "TV",
      staffTypeEarbuds: "ఇయర్‌బడ్స్",
      staffTypeCharger: "ఛార్జర్",
      staffTypeAccessory: "యాక్సెసరీ",
      staffAddProductTitle: "కొత్త వస్తువు జోడించండి",
      staffAddBizTitle: "కొత్త వ్యాపారం జోడించండి",
      staffEmpty: "జాబితా ఖాళీగా ఉంది.",
      staffNameRequired: "ముందు పేరు రాయండి.",
      staffPhoto: "ఫోటో",
      staffUploadPhoto: "ఫోటో అప్‌లోడ్ చేయండి",
      staffRemovePhoto: "ఫోటో తీసేయండి",
      staffPhotoSaved: "ఫోటో సేవ్ అయింది ✓",
      staffPhotoTooLarge: "ఫోటో చాలా పెద్దది. చిన్న ఫోటో ప్రయత్నించండి.",
      staffPhotoFail: "ఫోటో అప్‌లోడ్ కాలేదు. మళ్ళీ ప్రయత్నించండి.",
      staffPhotoNameFirst: "ఫోటో కోసం ముందు పేరు రాయండి.",
      staffPhotoUploading: "ఫోటో అప్‌లోడ్ అవుతోంది…",
    },
    en: {
      shopName: "Teja Mobiles and Electronics, Chodavaram",
      searchPlaceholder: "Search phones, TVs, accessories…",
      searchLabel: "Search",
      namasteLine: "Namaste,",
      idolName: "Sri Swayambhu Karya Siddhi Vinayaka Swamy",
      idolSub: "Chodavaram's famous Vinayaka temple",
      loadingWeather: "Loading weather…",
      loadingPanchang: "Loading panchangam…",
      srcNote: "Weather: Open-Meteo • Panchangam: fatcalendar.com",
      featuredBadge: "FEATURED OFFER",
      viewOffers: "View Offers",
      grabOffer: "Grab Offer",
      askWord1: "Ask", askWord2: "Teja",
      askTeLine: "ఏమి తెలుసుకోవాలి?",
      askSubHome: "Ask anything in your language",
      tapSpeak: "Tap to speak • మాట్లాడండి",
      shopTitle: "Visit the shop",
      qsRecharge: "Recharge", qsPhones: "New Phones", qsRepair: "Repair", qsExchange: "Exchange",
      qsPhonesQ: "Best phone under 20000?",
      qsExchangeQ: "Can I exchange my old phone?",
      callShop: "Call the shop",
      waRepairMsg: "Hello Teja Mobiles! I need a repair. My phone model is: ",
      sheetClose: "Close",
      qsRechargeTitle: "Mobile Recharge",
      qsOperator: "Operator",
      qsMobileNum: "Mobile number",
      qsAmount: "Amount",
      qsOther: "Other",
      qsOtherAmt: "Other amount (₹)",
      qsAmountPh: "Enter amount",
      qsSendWa: "Send on WhatsApp",
      qsErrOperator: "Please choose your operator.",
      qsErrAmount: "Please choose an amount.",
      rechargeMsg: (op, num, amt) => "Hello Teja Mobiles! Please do a recharge — Operator: " + op + ", Number: " + num + ", Amount: ₹" + amt + ".",
      qsExchangeTitle: "Exchange Old Phone",
      exModel: "Old phone model",
      exModelPh: "e.g. Redmi Note 10",
      exCondition: "Phone condition",
      exCondWorking: "Working well",
      exCondScreen: "Screen damage",
      exCondDead: "Not switching on",
      exErrModel: "Please type your old phone model.",
      exErrCond: "Please choose the phone condition.",
      exchangeMsg: (model, cond) => "Hello Teja Mobiles! I want to exchange my old phone — Model: " + model + ", Condition: " + cond + ". Please tell me its exchange value.",
      qsRepairTitle: "Phone Repair",
      rpModel: "Phone model",
      rpModelPh: "e.g. Redmi Note 14",
      rpProblem: "What is the problem?",
      rpProblemPh: "e.g. Screen broken, battery draining fast",
      repairMsg: (model, problem) => "Hello Teja Mobiles! I need a repair." +
        (model ? " Model: " + model + "." : "") + (problem ? " Problem: " + problem + "." : "") +
        " Please tell me the cost and time.",
      demoNote: "Demo — see README for what is live vs demo.",
      install: "Install app",
      installTitle: "Install Hello Teja!",
      installSub: "Get the full-screen app — no Play Store needed, takes seconds.",
      installIos1: "Tap the Share (↑) button",
      installIos2: "Choose “Add to Home Screen”",
      installIos3: "Tap “Add” — Hello Teja! appears on your home screen",
      installStripBtn: "Add to Home Screen",
      installDismiss: "Dismiss",
      offersTitle: "Today's Offers",
      confirmPrices: "Please confirm prices in the shop.",
      askTitle: "Ask Teja",
      askSub: "Ask about phones & TVs. Tap the mic to speak.",
      askPlaceholder: "e.g. Best phone under 15000?",
      askBtn: "Ask",
      askAiNote: "Teja AI answers by Google Gemini · Prices always from our shop list",
      newsTitle: "Chodavaram News",
      newsSub: "Tap to read — stories open on the original news site.",
      newsLocal: "Chodavaram news — Google News",
      newsDistrict: "Anakapalli district news — Google News",
      newsCredit: "Headlines via Google News — tap a headline to read the full story on the publisher's site.",
      newsLoading: "Loading headlines…",
      newsFail: "Couldn't load headlines right now — read the news from the links below.",
      newsUpdated: (x) => "Updated " + x,
      newsRefresh: "Refresh headlines",
      newsViewSlides: "Slides",
      newsViewList: "List",
      newsReadFull: "Read full story",
      newsPrev: "Previous story",
      newsNext: "Next story",
      newsCounter: (i, n) => i + " / " + n,
      relNow: "Just now",
      relMin: (n) => n + " min ago",
      relHour: (n) => n + " hr ago",
      relDay: (n) => n + (n === 1 ? " day ago" : " days ago"),
      navHome: "Home", navOffers: "Offers", navAsk: "Ask", navNews: "News", navBiz: "Businesses",
      bizTitle: "Chodavaram Businesses",
      bizSub: "Local shops & services in our town — tap to call or get directions.",
      bizSearchPh: "Search a business name…",
      bizFeatured: "Our shop",
      bizCall: "Call",
      bizDirections: "Directions",
      bizNoResults: "No businesses match. Try another search or category.",
      bizAddTitle: "Add your business — free listing",
      bizAddSub: "Run a shop or service in Chodavaram? Get listed in this directory for free.",
      bizAddBtn: "Ask on WhatsApp",
      bizAddMsg: "Hello Teja Mobiles! I want to add my business to the Hello Teja! directory. Business name: , Category: ",
      bizCatAll: "All",
      bizCat_food: "Food", bizCat_health: "Hospitals", bizCat_pharmacy: "Pharmacy",
      bizCat_banks: "Banks & ATMs", bizCat_grocery: "Grocery", bizCat_electronics: "Mobiles & Electronics",
      bizCat_lodging: "Lodging", bizCat_salon: "Salons", bizCat_petrol: "Petrol Bunks",
      bizCat_travel: "Bus & Travel",
      bizCat_temples: "Temples", bizCat_schools: "Schools & Colleges",
      bizCat_halls: "Function Halls",
      catToday: "Today", catOffers: "Offers", catAsk: "Ask Teja",
      catNews: "News", catBiz: "Businesses", catBus: "Bus Timings",
      catMovies: "Movies", catEmergency: "Emergency",
      catGridShop: "Shop", catGridBiz: "Directory",
      busTitle: "Bus Timings",
      busSub: "APSRTC buses from Chodavaram — pick a destination.",
      busFrom: "From Chodavaram",
      busFirst: "First bus", busLast: "Last bus", busFreq: "Services",
      busMainTimes: "Main departures",
      busNote: "Timings are indicative — festival days may differ. Please confirm on the APSRTC website or at the bus stand.",
      busApsrtcBtn: "APSRTC website",
      busUpdated: "Data updated: January 2027 · Next refresh: January 2028",
      busSource: (s) => "Source: " + s,
      movTitle: "Movies",
      movSub: "Now showing in Chodavaram — pick a theatre.",
      movNowShowing: "Now showing",
      movBook: "Book tickets",
      movNoShows: "This week's movies & show times are not listed online for this theatre yet — please check on District / BookMyShow or at the theatre.",
      movUpdated: (d) => "Show data updated: " + d + " · Timings change weekly",
      bizGoBusT: "Bus Timings", bizGoBusS: "APSRTC buses from Chodavaram",
      bizGoMovT: "Movies", bizGoMovS: "Now showing in Chodavaram theatres",
      bizFamous: "Famous",
      emgTitle: "Emergency & Important Numbers",
      emgPolice: "Police", emgAmbulance: "Ambulance", emgFire: "Fire",
      emgChild: "Child Helpline", emgWomen: "Women's Helpline",
      loginTitle: "Login",
      loginDemoNote: "Demo OTP only — MSG91 is not connected yet, no real SMS is sent.",
      phoneLabel: "Mobile number",
      phonePlaceholder: "10-digit number",
      sendOtp: "Send OTP",
      otpLabel: "Enter OTP",
      otpPlaceholder: "4 digits",
      verifyOtp: "Verify",
      logout: "Logout",
      invalidPhone: "Enter a valid 10-digit mobile number.",
      wrongOtp: "Wrong OTP. Enter the DEMO OTP shown above.",
      demoOtpLine: (otp) => "DEMO OTP: " + otp,
      helloUser: (ph) => "Hello! +91 " + ph + " (Demo login)",
      wHumidity: "Humidity", wSunrise: "Sunrise", wSunset: "Sunset",
      weatherFail: "Weather could not load — check your connection and reopen.",
      panchTitle: "PANCHANGAM",
      pTithi: "Tithi", pNakshatra: "Nakshatra", pRahu: "Rahu Kalam",
      panchSoon: "Panchangam details coming soon.",
      panchVerify: "Please cross-check with a printed panchangam.",
      save: "Save", perMonth: "/month", months: "months",
      reserve: "Reserve on WhatsApp",
      welcome: "Hello! I'm Teja. Ask me anything about phones & TVs.",
      waReserveMsg: (name, price) => "Hello Teja Mobiles! From Hello Teja! — please reserve " + name + " (" + price + ") for me.",
      waShopMsg: "Hello Teja Mobiles! Messaging from Hello Teja!",
      staffTitle: "Staff",
      staffSub: "Shop staff only — update prices & businesses here.",
      staffOffNote: "Staff saving is not switched on yet — you can view the lists, but changes won't save. Until then, send changes on WhatsApp.",
      staffPinLabel: "Staff PIN",
      staffPinPh: "Enter PIN",
      staffVerifyBtn: "Verify",
      staffPinWrong: "Wrong PIN. Please try again.",
      staffPinOk: "PIN verified ✓",
      staffWaTitle: "Send a price change on WhatsApp",
      staffWaSub: "Tap a button, fill in the blanks and send — we update the app for you.",
      staffWaPrice: "Price change",
      staffWaNew: "New product",
      staffWaRemove: "Remove product",
      staffWaPriceMsg: "Price change: item ___, new price ₹___",
      staffWaNewMsg: "New product: name ___, brand ___, price ₹___, details ___",
      staffWaRemoveMsg: "Please remove this product: name ___",
      staffProductsTitle: "Products & prices",
      staffBizTitle: "Businesses",
      staffName: "Name",
      staffBrand: "Brand",
      staffType: "Type",
      staffPrice: "Price ₹",
      staffOldPrice: "Old price ₹",
      staffNote: "Note",
      staffActive: "Show in app",
      staffSaveBtn: "Save",
      staffDeleteBtn: "Delete",
      staffAddBtn: "Add",
      staffSavedToast: "Saved ✓ — live in the app",
      staffDeletedToast: "Deleted ✓",
      staffSaveFail: "Could not save. Please try again.",
      staffDeleteConfirm: (n) => "Delete “" + n + "”?",
      staffCat: "Category",
      staffPhone: "Phone",
      staffArea: "Area",
      staffFeatured: "Featured (pinned card)",
      staffTypePhone: "Phone",
      staffTypeTv: "TV",
      staffTypeEarbuds: "Earbuds",
      staffTypeCharger: "Charger",
      staffTypeAccessory: "Accessory",
      staffAddProductTitle: "Add a new product",
      staffAddBizTitle: "Add a new business",
      staffEmpty: "The list is empty.",
      staffNameRequired: "Enter a name first.",
      staffPhoto: "Photo",
      staffUploadPhoto: "Upload photo",
      staffRemovePhoto: "Remove photo",
      staffPhotoSaved: "Photo saved ✓",
      staffPhotoTooLarge: "Photo is too large. Try a smaller photo.",
      staffPhotoFail: "Photo upload failed. Please try again.",
      staffPhotoNameFirst: "Enter the name first, then add a photo.",
      staffPhotoUploading: "Uploading photo…",
    },
  };
  let lang = localStorage.getItem("ht_lang") === "te" ? "te" : "en"; // EN default (mock)
  const t = (k) => I18N[lang][k];

  /* ================= Tabs ================= */
  const VIEWS = ["home", "offers", "ask", "news", "biz", "bus", "movies", "staff"];
  let currentView = "home";
  function switchTab(name) {
    currentView = name;
    VIEWS.forEach((n) => {
      $("view-" + n).classList.toggle("hidden", n !== name);
    });
    document.querySelectorAll(".nav-btn").forEach((b) =>
      b.classList.toggle("active", b.dataset.tab === name));
    window.scrollTo({ top: 0 });
    // Soft fade/slide on every tab switch (re-trigger the CSS animation).
    const v = $("view-" + name);
    v.classList.remove("view-enter"); void v.offsetWidth; v.classList.add("view-enter");
    if (name === "news") loadNews(false); // fresh headlines when the tab opens (30-min cache)
    if (name === "bus") renderBus();
    if (name === "movies") renderMovies();
    if (name === "staff") renderStaff();
    syncCatBar();
  }
  document.querySelectorAll(".nav-btn").forEach((b) =>
    b.addEventListener("click", () => switchTab(b.dataset.tab)));
  $("bellBtn").addEventListener("click", () => switchTab("offers"));

  /* ================= Category selector bar (v12) =================
   * The owner's model: a list of categories in the header; tapping
   * one shows the corresponding data. CAT_CATS is the chip order,
   * CAT_VIEWS maps each chip to the view it opens (Emergency lands
   * on the Businesses view, scrolled to the emergency card).
   * The bar is rendered by JS so labels follow the language toggle,
   * and syncCatBar() keeps the active chip in step with the current
   * view however the user got there (chips, bottom nav, buttons). */
  const CAT_CATS = ["today", "offers", "ask", "news", "biz", "bus", "movies", "emergency"];
  const CAT_VIEWS = {
    today: "home", offers: "offers", ask: "ask", news: "news",
    biz: "biz", bus: "bus", movies: "movies", emergency: "biz",
  };
  const CAT_LABEL_KEYS = {
    today: "catToday", offers: "catOffers", ask: "catAsk", news: "catNews",
    biz: "catBiz", bus: "catBus", movies: "catMovies", emergency: "catEmergency",
  };
  /* v15.1: the GRID uses two owner-approved labels that differ
   * from the slim chip bar — Shop / Directory instead of Today /
   * Businesses (from the owner's screenshot). Every other grid
   * label reuses the bar's key; the bar itself is unchanged. */
  const CAT_GRID_LABEL_KEYS = { today: "catGridShop", biz: "catGridBiz" };
  /* v15.1: images for the Home category GRID — the owner's 3D
   * colour icons, each already inside its pastel disc (assets/
   * cat-*.png, 200×200, shown as a circle via .cat-img in
   * styles.css). Presentation only — the grid and the slim header
   * bar render the same CAT_CATS entries, share catActive, and
   * wire every button to the same goCat(). */
  const CAT_IMGS = {
    today: "assets/cat-shop.png", offers: "assets/cat-offers.png",
    ask: "assets/cat-ask.png", news: "assets/cat-news.png",
    biz: "assets/cat-directory.png", bus: "assets/cat-bus.png",
    movies: "assets/cat-movies.png", emergency: "assets/cat-emergency.png",
  };
  let catActive = "today";
  function renderCatBar() {
    const host = $("catBar");
    host.innerHTML = CAT_CATS.map((c) =>
      `<button class="cat-chip${catActive === c ? " active" : ""}" type="button" data-cat="${c}" aria-pressed="${catActive === c}">${esc(t(CAT_LABEL_KEYS[c]))}</button>`).join("");
    host.querySelectorAll("[data-cat]").forEach((b) =>
      b.addEventListener("click", () => goCat(b.dataset.cat)));
    const act = host.querySelector(".cat-chip.active");
    if (act) act.scrollIntoView({ block: "nearest", inline: "nearest" });
    // v15: on Home the round icon grid (below) carries the
    // categories, so the slim header bar steps aside there.
    host.classList.toggle("hidden", currentView === "home");
    renderCatGrid();
  }
  function renderCatGrid() {
    const grid = $("catGrid");
    if (!grid) return;
    grid.innerHTML = CAT_CATS.map((c) =>
      `<button class="cat-cell${catActive === c ? " active" : ""}" type="button" data-cat="${c}" aria-pressed="${catActive === c}">` +
      `<img class="cat-img" src="${CAT_IMGS[c]}" alt="" width="64" height="64">` +
      `<span class="cat-lbl">${esc(t(CAT_GRID_LABEL_KEYS[c] || CAT_LABEL_KEYS[c]))}</span></button>`).join("");
    grid.querySelectorAll("[data-cat]").forEach((b) =>
      b.addEventListener("click", () => goCat(b.dataset.cat)));
  }
  function syncCatBar(forceCat) {
    // The Staff view is not a category — keep whatever chip was
    // active instead of snapping back to Today.
    catActive = forceCat ||
      (currentView === "staff" ? catActive :
        CAT_CATS.find((c) => c !== "emergency" && CAT_VIEWS[c] === currentView) || "today");
    renderCatBar();
  }
  function goCat(cat) {
    const view = CAT_VIEWS[cat];
    if (!view) return;
    switchTab(view);
    if (cat === "emergency") {
      syncCatBar("emergency");
      // switchTab scrolled to top; now bring the emergency card into view.
      setTimeout(() => {
        const el = $("bizEmergency");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 90);
    }
  }

  /* ================= Search bar (v8, retail header) =================
   * The header search field is a shortcut into Ask Teja: submitting a
   * query (Enter or the go button) switches to the Ask tab and asks it
   * as a question, in the current language. Empty queries do nothing. */
  function submitSearch() {
    const q = $("searchInput").value.trim();
    if (!q) { $("searchInput").focus(); return; }
    $("searchInput").value = "";
    switchTab("ask");
    ask(q);
  }
  $("searchGo").addEventListener("click", submitSearch);
  $("searchInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); submitSearch(); }
  });

  /* ================= Quick services (Home row) =================
   * v6: Recharge / Exchange / Repair open bottom sheets (same styling
   * as the login sheet) that collect a few details and send them as a
   * prefilled WhatsApp message in the current language. No login is
   * needed — WhatsApp is the channel. New Phones still goes to Ask. */
  function openSheet(title, buildFn) {
    $("sheetTitle").textContent = title;
    const body = $("sheetBody");
    body.innerHTML = "";
    buildFn(body);
    $("sheetModal").classList.remove("hidden");
  }
  function closeSheet() { $("sheetModal").classList.add("hidden"); }
  $("sheetClose").addEventListener("click", closeSheet);
  $("sheetModal").addEventListener("click", (e) => { if (e.target === $("sheetModal")) closeSheet(); });

  function chipGroup(items, onPick) {
    const wrap = document.createElement("div");
    wrap.className = "chip-row";
    let val = null;
    items.forEach((it) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "chip"; b.textContent = it.label;
      b.addEventListener("click", () => {
        wrap.querySelectorAll(".chip").forEach((c) => c.classList.remove("sel"));
        b.classList.add("sel"); val = it.value;
        if (onPick) onPick(it.value);
      });
      wrap.appendChild(b);
    });
    wrap.getValue = () => val;
    return wrap;
  }
  function sheetField(labelText, inner) {
    const d = document.createElement("div");
    const l = document.createElement("span");
    l.className = "sheet-lbl"; l.textContent = labelText;
    d.appendChild(l); d.appendChild(inner);
    return d;
  }
  function sheetLabelInput(labelText, input) {
    const l = document.createElement("label");
    const s = document.createElement("span");
    s.textContent = labelText;
    l.appendChild(s); l.appendChild(input);
    return l;
  }
  function sheetTextInput(ph, mode) {
    const i = document.createElement("input");
    i.type = mode === "number" ? "number" : (mode === "tel" ? "tel" : "text");
    if (ph) i.placeholder = ph;
    if (mode === "tel" || mode === "number") i.inputMode = "numeric";
    return i;
  }
  function sheetActions(body, onSend) {
    const msg = document.createElement("p");
    msg.className = "login-msg"; msg.setAttribute("role", "alert");
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "btn btn-wa wide"; btn.textContent = t("qsSendWa");
    btn.addEventListener("click", () => {
      msg.textContent = "";
      onSend((m) => { msg.textContent = m; });
    });
    body.appendChild(msg); body.appendChild(btn);
  }

  function openRechargeSheet() {
    openSheet(t("qsRechargeTitle"), (body) => {
      const opGroup = chipGroup(["Jio", "Airtel", "Vi", "BSNL"].map((o) => ({ label: o, value: o })));
      body.appendChild(sheetField(t("qsOperator"), opGroup));
      const num = sheetTextInput(t("phonePlaceholder"), "tel");
      num.maxLength = 10;
      body.appendChild(sheetLabelInput(t("qsMobileNum"), num));
      const custom = sheetTextInput(t("qsAmountPh"), "number");
      custom.min = "1";
      const customWrap = sheetLabelInput(t("qsOtherAmt"), custom);
      customWrap.classList.add("hidden");
      const amtGroup = chipGroup(
        [99, 199, 299, 479].map((a) => ({ label: "₹" + a, value: String(a) }))
          .concat([{ label: t("qsOther"), value: "other" }]),
        (v) => customWrap.classList.toggle("hidden", v !== "other"));
      body.appendChild(sheetField(t("qsAmount"), amtGroup));
      body.appendChild(customWrap);
      sheetActions(body, (fail) => {
        const op = opGroup.getValue();
        if (!op) return fail(t("qsErrOperator"));
        const n = num.value.replace(/\D/g, "");
        if (!/^[6-9]\d{9}$/.test(n)) return fail(t("invalidPhone"));
        let amt = amtGroup.getValue();
        if (amt === "other") amt = String(parseInt(custom.value, 10) || "");
        if (!amt || !(parseInt(amt, 10) > 0)) return fail(t("qsErrAmount"));
        closeSheet();
        window.open(waLink(t("rechargeMsg")(op, n, amt)), "_blank");
      });
    });
  }
  function openExchangeSheet() {
    openSheet(t("qsExchangeTitle"), (body) => {
      const model = sheetTextInput(t("exModelPh"));
      body.appendChild(sheetLabelInput(t("exModel"), model));
      const condGroup = chipGroup([
        { label: t("exCondWorking"), value: t("exCondWorking") },
        { label: t("exCondScreen"), value: t("exCondScreen") },
        { label: t("exCondDead"), value: t("exCondDead") },
      ]);
      body.appendChild(sheetField(t("exCondition"), condGroup));
      sheetActions(body, (fail) => {
        const m = model.value.trim();
        if (!m) return fail(t("exErrModel"));
        const c = condGroup.getValue();
        if (!c) return fail(t("exErrCond"));
        closeSheet();
        window.open(waLink(t("exchangeMsg")(m, c)), "_blank");
      });
    });
  }
  function openRepairSheet() {
    openSheet(t("qsRepairTitle"), (body) => {
      const model = sheetTextInput(t("rpModelPh"));
      body.appendChild(sheetLabelInput(t("rpModel"), model));
      const prob = sheetTextInput(t("rpProblemPh"));
      body.appendChild(sheetLabelInput(t("rpProblem"), prob));
      sheetActions(body, () => {
        closeSheet();
        window.open(waLink(t("repairMsg")(model.value.trim(), prob.value.trim())), "_blank");
      });
    });
  }

  $("qsRecharge").addEventListener("click", openRechargeSheet);
  $("qsPhones").addEventListener("click", () => { switchTab("ask"); ask(t("qsPhonesQ")); });
  $("qsRepair").addEventListener("click", openRepairSheet);
  $("qsExchange").addEventListener("click", openExchangeSheet);

  /* ================= Sticky slim header ================= */
  const headerEl = $("appHeader");
  const onScroll = () => headerEl.classList.toggle("scrolled", window.scrollY > 24);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ================= Login state (DEMO OTP) ================= */
  const getUser = () => { try { return JSON.parse(localStorage.getItem("ht_user") || "null"); } catch (e) { return null; } };
  function refreshUserUI() {
    const u = getUser();
    $("loginBtn").classList.toggle("logged-in", !!u);
    $("loginBtn").title = u ? "+91 " + u.phone : t("loginTitle");
    $("userLine").classList.toggle("hidden", !u);
    if (u) $("userLine").textContent = t("helloUser")(u.phone);
    $("logoutBtn").classList.toggle("hidden", !u);
    $("phoneStep").classList.toggle("hidden", !!u);
  }
  let pendingAction = null;
  function openLogin(after) {
    pendingAction = after || null;
    $("loginMsg").textContent = "";
    $("otpStep").classList.add("hidden");
    if (!getUser()) $("phoneStep").classList.remove("hidden");
    refreshUserUI();
    $("loginModal").classList.remove("hidden");
  }
  function closeLogin() { $("loginModal").classList.add("hidden"); }
  $("loginBtn").addEventListener("click", () => openLogin(null));
  $("loginClose").addEventListener("click", closeLogin);
  $("loginModal").addEventListener("click", (e) => { if (e.target === $("loginModal")) closeLogin(); });
  $("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("ht_user"); closeLogin(); refreshUserUI();
  });

  let demoOtp = null;
  $("sendOtpBtn").addEventListener("click", () => {
    const ph = $("phoneInput").value.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(ph)) { $("loginMsg").textContent = t("invalidPhone"); return; }
    demoOtp = String(Math.floor(1000 + Math.random() * 9000));
    $("demoOtpLine").textContent = t("demoOtpLine")(demoOtp);
    $("phoneInput").dataset.phone = ph;
    $("phoneStep").classList.add("hidden"); $("otpStep").classList.remove("hidden");
    $("loginMsg").textContent = "";
  });
  $("verifyOtpBtn").addEventListener("click", () => {
    if ($("otpInput").value.trim() !== demoOtp) { $("loginMsg").textContent = t("wrongOtp"); return; }
    localStorage.setItem("ht_user", JSON.stringify({ phone: $("phoneInput").dataset.phone, at: Date.now(), demo: true }));
    closeLogin(); refreshUserUI();
    $("otpInput").value = "";
    if (pendingAction) { const f = pendingAction; pendingAction = null; f(); }
  });
  function requireLogin(fn) { if (getUser()) fn(); else openLogin(fn); }

  /* ================= Offers ================= */
  const byId = (id) => D.catalog.find((c) => c.id === id);
  const pick = (obj, base) => lang === "te" ? obj[base + "Te"] : obj[base + "En"];
  /* v14: staff-uploaded photos. A photo is shown ONLY when the item
   * carries a valid http(s) imageUrl (from the Supabase tables via
   * the v13 merge, or data.js). The <img> is layered OVER the SVG
   * illustration inside the same fixed-size tile, so the layout can
   * never jump; if the photo fails to load it removes itself and
   * the illustration underneath shows — no broken-image icons. */
  const validImgUrl = (u) =>
    typeof u === "string" && /^https?:\/\/\S+$/i.test(u.trim());
  function photoImg(url, alt) {
    return `<img class="prod-photo" src="${esc(url)}" alt="${esc(alt || "")}" loading="lazy" onerror="this.remove()">`;
  }
  function artOrPhoto(p) {
    return artFor(p) + (validImgUrl(p.imageUrl) ? photoImg(p.imageUrl, p.name) : "");
  }
  /* v6: clean inline-SVG product illustrations in the brand palette on
   * soft tints — drawn simply, one consistent style (96×96 viewBox,
   * rounded tile). NO external photos, NO fake product photography.
   * v8: recoloured to the Royal Sea Blue family (brand-dark bodies,
   * brand screens/accents, brand-tint tile backgrounds). */
  function artFor(p) {
    const open = `<svg viewBox="0 0 96 96" aria-hidden="true">`;
    if (p.type === "tv") return open +
      `<rect width="96" height="96" fill="#FFF1E2"/><circle cx="83" cy="13" r="18" fill="#F07013" opacity=".14"/>` +
      `<rect x="13" y="22" width="70" height="44" rx="7" fill="#C2570A"/><rect x="18" y="27" width="60" height="34" rx="4" fill="#F07013"/>` +
      `<path d="M43 36l16 8-16 8z" fill="#FFB25E"/>` +
      `<path d="M48 66v6M36 77h24" stroke="#C2570A" stroke-width="4" stroke-linecap="round" fill="none"/></svg>`;
    if (p.type === "accessory" && /airdopes|earbud/i.test(p.id + " " + p.name)) return open +
      `<rect width="96" height="96" fill="#FFF1E2"/><circle cx="84" cy="82" r="18" fill="#F07013" opacity=".14"/>` +
      `<path d="M37 41c-6-2-10-8-9-14 5-1 11 2 13 7 1 4-1 7-4 7z" fill="#C2570A"/>` +
      `<path d="M59 41c6-2 10-8 9-14-5-1-11 2-13 7-1 4 1 7 4 7z" fill="#C2570A"/>` +
      `<path d="M38 39l-2 7M58 39l2 7" stroke="#C2570A" stroke-width="4" stroke-linecap="round" fill="none"/>` +
      `<rect x="26" y="46" width="44" height="34" rx="11" fill="#F07013"/><path d="M27 58h42" stroke="#C2570A" stroke-width="3"/>` +
      `<circle cx="48" cy="69" r="3.5" fill="#FFB25E"/></svg>`;
    if (p.type === "accessory") return open + // charger
      `<rect width="96" height="96" fill="#FFF1E2"/><circle cx="14" cy="13" r="17" fill="#F07013" opacity=".12"/>` +
      `<path d="M43 31V21M53 31V21" stroke="#C2570A" stroke-width="4" stroke-linecap="round"/>` +
      `<rect x="35" y="31" width="26" height="25" rx="8" fill="#C2570A"/>` +
      `<path d="M51 37l-8 11h5l-2 7 9-12h-5l2-6z" fill="#FFB25E"/>` +
      `<path d="M48 56c0 11 15 7 15 17" stroke="#C2570A" stroke-width="4" stroke-linecap="round" fill="none"/></svg>`;
    return open + // phone (default)
      `<rect width="96" height="96" fill="#FFF1E2"/><circle cx="81" cy="15" r="17" fill="#F07013" opacity=".16"/>` +
      `<rect x="32" y="12" width="32" height="72" rx="9" fill="#C2570A"/><rect x="36" y="20" width="24" height="48" rx="3" fill="#FFE3C2"/>` +
      `<circle cx="41.5" cy="25.5" r="2" fill="#F07013"/>` +
      `<path d="M36 60l7-13 4 7 3-4 10 12v6H36z" fill="#F07013" opacity=".5"/>` +
      `<rect x="43" y="73" width="10" height="3.5" rx="1.75" fill="#FFB25E"/></svg>`;
  }
  function offerCard(o) {
    const p = byId(o.catalogId); if (!p) return "";
    const save = p.oldPrice ? p.oldPrice - p.price : 0;
    const emi = o.emiMonths
      ? `<div class="emi">EMI ${fmtINR(Math.round(p.price / o.emiMonths))}${t("perMonth")} × ${o.emiMonths} ${t("months")}</div>` : "";
    return `<article class="offer">
      <div class="offer-main">
        <div class="art-tile">${artOrPhoto(p)}</div>
        <div class="offer-body">
          <div class="offer-top"><span class="offer-name">${p.name}</span>
            <span class="badge">${pick(o, "badge")}</span></div>
          <div class="price-row"><span class="price">${fmtINR(p.price)}</span>
            ${p.oldPrice ? `<span class="old-price">${fmtINR(p.oldPrice)}</span><span class="save">${t("save")} ${fmtINR(save)}</span>` : ""}</div>
          ${emi}
        </div>
      </div>
      <p class="offer-note">${pick(p, "note")}</p>
      <p class="offer-meta">${pick(o, "validity")}</p>
      <button class="btn btn-wa" data-reserve="${p.id}">${t("reserve")}</button>
    </article>`;
  }
  function wireReserve(scope) {
    scope.querySelectorAll("[data-reserve]").forEach((b) =>
      b.addEventListener("click", () => {
        const p = byId(b.dataset.reserve);
        requireLogin(() => window.open(waLink(t("waReserveMsg")(p.name, fmtINR(p.price))), "_blank"));
      }));
  }
  /* Featured banner — v4: a swipeable carousel over ALL offers
   * (when 2+), auto-advancing every 5s, pausing on touch, with dot
   * indicators. Slide 1's button goes to the Offers tab; other
   * slides carry their own Reserve button.
   * v7 restructure (phone-width hunt): ONE message per slide — badge
   * row (offer tag + % OFF badge) → heading → one subline (the
   * product note only) → price row → one button — plus a small 72px
   * art tile in a fixed corner slot. The old slide-1 CSS phone is
   * gone: it ate the heading's width and clipped it with an
   * ellipsis, and its floating OFF badge crowded the subline. The
   * heading is never line-clamped; the text block always wins. */
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let carIdx = 0, carTimer = null;
  function featuredSlide(o, isFirst, gradClass) {
    const p = byId(o.catalogId); if (!p) return "";
    const save = p.oldPrice ? p.oldPrice - p.price : 0;
    const pct = p.oldPrice ? Math.round((save / p.oldPrice) * 100) : 0;
    const head = o["headlineA" + (lang === "te" ? "Te" : "En")]
      ? `${pick(o, "headlineA")}<span class="hl">${pick(o, "headlineB")}</span>${pick(o, "headlineC")}`
      : p.name;
    const tagTxt = isFirst ? t("featuredBadge") : pick(o, "badge");
    const actionBtn = isFirst
      ? `<button class="btn btn-teal" id="bannerGo" type="button">${t("viewOffers")}
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </button>`
      : `<button class="btn btn-teal" data-reserve="${p.id}" type="button">${t("reserve")}</button>`;
    return `<div class="car-slide">
    <div class="banner ${gradClass}">
      <div class="banner-left">
        <div class="banner-badge-row">
          <span class="banner-badge">${tagTxt}
            <svg viewBox="0 0 24 24" width="13" height="13" fill="#F07013" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>
          </span>
          ${pct ? `<span class="banner-off">${pct}% OFF</span>` : ""}
        </div>
        <h2 class="banner-head">${head}</h2>
        <p class="banner-sub">${pick(p, "note")}</p>
        <div class="banner-price"><span class="bp-price">${fmtINR(p.price)}</span>
          ${p.oldPrice ? `<span class="bp-old">${fmtINR(p.oldPrice)}</span><span class="bp-save">${t("save")} ${fmtINR(save)}</span>` : ""}</div>
        ${actionBtn}
      </div>
      <div class="banner-art">${artOrPhoto(p)}</div>
    </div></div>`;
  }
  function carGo(i) {
    const track = $("carTrack"); if (!track) return;
    const n = track.children.length;
    carIdx = ((i % n) + n) % n;
    track.style.transform = `translateX(-${carIdx * 100}%)`;
    document.querySelectorAll(".car-dot").forEach((d, j) =>
      d.classList.toggle("active", j === carIdx));
  }
  function carStart() {
    carStop();
    if (reducedMotion || D.offers.length < 2) return;
    carTimer = setInterval(() => {
      if (document.hidden || $("view-home").classList.contains("hidden")) return;
      carGo(carIdx + 1);
    }, 5000);
  }
  function carStop() { if (carTimer) { clearInterval(carTimer); carTimer = null; } }
  function renderFeatured() {
    const host = $("featuredOffer");
    const valid = D.offers.filter((o) => byId(o.catalogId));
    if (!valid.length) { host.innerHTML = ""; return; }
    carIdx = 0;
    const grads = ["", "alt-mint", "alt-sky", "alt-rose"];
    const slides = valid.map((o, i) => featuredSlide(o, i === 0, grads[i % grads.length])).join("");
    const dots = valid.length > 1
      ? `<div class="car-dots">${valid.map((o, i) =>
          `<button class="car-dot${i === 0 ? " active" : ""}" type="button" data-car="${i}" aria-label="Offer ${i + 1}"></button>`).join("")}</div>`
      : "";
    host.innerHTML = `<div class="carousel" id="carBox">
      <div class="car-viewport"><div class="car-track" id="carTrack">${slides}</div></div>
      ${dots}</div>`;
    const go = $("bannerGo");
    if (go) go.addEventListener("click", () => switchTab("offers"));
    wireReserve(host);
    host.querySelectorAll(".car-dot").forEach((d) =>
      d.addEventListener("click", () => { carGo(parseInt(d.dataset.car, 10)); carStart(); }));
    const box = $("carBox");
    box.addEventListener("pointerdown", carStop);
    box.addEventListener("pointerup", () => setTimeout(carStart, 3000));
    box.addEventListener("pointerleave", carStart);
    carStart();
  }
  function renderOffers() {
    $("offersList").innerHTML = D.offers.map(offerCard).join("");
    wireReserve($("offersList"));
    renderFeatured();
  }

  /* ================= Weather (REAL — Open-Meteo) ================= */
  const WMO = {
    0: { te: "ఎండగా", en: "Sunny", dTe: "స్పష్టంగా, ఆహ్లాదంగా", dEn: "Clear & pleasant" },
    1: { te: "దాదాపు ఎండగా", en: "Mostly sunny", dTe: "దాదాపు స్పష్టంగా", dEn: "Mainly clear & pleasant" },
    2: { te: "కొంత మేఘం", en: "Partly cloudy", dTe: "అక్కడక్కడ మేఘాలు", dEn: "Partly cloudy skies" },
    3: { te: "మేఘావృతం", en: "Overcast", dTe: "ఆకాశం మేఘాలతో", dEn: "Cloudy skies" },
    45: { te: "పొగమంచు", en: "Fog", dTe: "పొగమంచు", dEn: "Foggy" }, 48: { te: "పొగమంచు", en: "Fog", dTe: "పొగమంచు", dEn: "Foggy" },
    51: { te: "చినుకులు", en: "Light drizzle", dTe: "చినుకులు పడవచ్చు", dEn: "Light drizzle" },
    53: { te: "చినుకులు", en: "Drizzle", dTe: "చినుకులు", dEn: "Drizzle" }, 55: { te: "చినుకులు", en: "Drizzle", dTe: "చినుకులు", dEn: "Drizzle" },
    61: { te: "తేలికపాటి వర్షం", en: "Light rain", dTe: "తేలికపాటి వర్షం", dEn: "Light rain" },
    63: { te: "వర్షం", en: "Rain", dTe: "వర్షం పడవచ్చు", dEn: "Rain expected" },
    65: { te: "భారీ వర్షం", en: "Heavy rain", dTe: "భారీ వర్షం", dEn: "Heavy rain" },
    80: { te: "జల్లులు", en: "Showers", dTe: "జల్లులు", dEn: "Rain showers" },
    81: { te: "జల్లులు", en: "Showers", dTe: "జల్లులు", dEn: "Rain showers" },
    82: { te: "భారీ జల్లులు", en: "Violent showers", dTe: "భారీ జల్లులు", dEn: "Violent showers" },
    95: { te: "ఉరుములతో వర్షం", en: "Thunderstorm", dTe: "ఉరుములు, మెరుపులతో వర్షం", dEn: "Thunderstorms" },
  };
  const hhmm = (iso) => iso ? iso.slice(11, 16) : "—";
  const PIN_SVG = `<svg viewBox="0 0 24 24" width="17" height="17" fill="#F07013" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>`;
  const SUN_SVG = `<svg viewBox="0 0 64 64" class="w-icon" aria-hidden="true">
      <g stroke="#FFB25E" stroke-width="3.4" stroke-linecap="round"><path d="M25 5v4M8 22h4M12 9l2.8 2.8M38 9l-2.8 2.8"/></g>
      <circle cx="25" cy="23" r="10.5" fill="#FFB25E"/>
      <path d="M19 47a9 9 0 0 1-.9-17.9A11.5 11.5 0 0 1 40.6 31 8.5 8.5 0 0 1 39 47H19z" fill="#FFD9AE"/>
    </svg>`;
  const DROP_SVG = `<svg viewBox="0 0 24 24" width="14" height="14" fill="#F07013" aria-hidden="true"><path d="M12 2.7S5.8 10.4 5.8 14.5a6.2 6.2 0 0 0 12.4 0C18.2 10.4 12 2.7 12 2.7z"/></svg>`;
  const WIND_SVG = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#F07013" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><path d="M3 8h9.5a2.5 2.5 0 1 0-2.4-3.2M2 12.5h13.5a2.5 2.5 0 1 1-2.4 3.2M3 17h6"/></svg>`;
  const SKEL_WEATHER = `<div class="skel" aria-hidden="true"><span class="skel-line w40"></span><span class="skel-circle"></span><span class="skel-line w70"></span><span class="skel-line w55"></span></div>`;
  const SKEL_PANCH = `<div class="skel" aria-hidden="true"><span class="skel-line w55"></span><span class="skel-line w70"></span><span class="skel-line w60"></span><span class="skel-line w45"></span></div>`;
  let weatherData = null, weatherFailed = false;
  function renderWeather() {
    if (weatherFailed) { $("weatherBox").innerHTML = `<p class="muted">${t("weatherFail")}</p>`; return; }
    if (!weatherData) { $("weatherBox").innerHTML = SKEL_WEATHER; return; }
    const c = weatherData.current, d = weatherData.daily;
    const w = WMO[c.weather_code] || { te: "", en: "", dTe: "", dEn: "" };
    const cond = w[lang], detail = lang === "te" ? w.dTe : w.dEn;
    $("weatherBox").innerHTML = `
      <div class="w-loc">${PIN_SVG}<span>${lang === "te" ? SHOP.townTe : SHOP.town}</span></div>
      <div class="w-row">${SUN_SVG}
        <span class="w-temp">${Math.round(c.temperature_2m)}°<sup>C</sup></span></div>
      <p class="w-cond">${cond}</p>
      <p class="w-detail">${detail}</p>
      <p class="w-maxmin">${Math.round(d.temperature_2m_max[0])}° / ${Math.round(d.temperature_2m_min[0])}°C</p>
      <div class="w-chips">
        <span class="chip-soft">${DROP_SVG}${t("wHumidity")} ${Math.round(c.relative_humidity_2m)}%</span>
        <span class="chip-soft mint">${WIND_SVG}${Math.round(c.wind_speed_10m)} km/h</span>
      </div>`;
  }
  async function loadWeather() {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${SHOP.lat}&longitude=${SHOP.lon}` +
      `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m` +
      `&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset` +
      `&timezone=${encodeURIComponent(SHOP.timezone)}&forecast_days=3`;
    try {
      const r = await fetch(url); if (!r.ok) throw new Error(r.status);
      weatherData = await r.json();
      window.__htSun = { sunrise: hhmm(weatherData.daily.sunrise[0]), sunset: hhmm(weatherData.daily.sunset[0]) };
    } catch (e) { weatherFailed = true; }
    renderWeather();
  }

  /* ================= Panchangam (REAL — fatcalendar, per language) ================= */
  const fmt12 = (s) => {
    if (!s) return "—";
    const parts = s.split(":"); const h = parseInt(parts[0], 10), m = parts[1] || "00";
    if (isNaN(h)) return s;
    return (h % 12 || 12) + ":" + String(m).padStart(2, "0") + " " + (h < 12 ? "AM" : "PM");
  };
  const range12 = (w) => {
    if (!w) return "";
    const a = w.start.local, b = w.end.local;
    const ha = parseInt(a.split(":")[0], 10), hb = parseInt(b.split(":")[0], 10);
    if ((ha < 12) === (hb < 12)) return fmt12(a).replace(/ (AM|PM)$/, "") + " – " + fmt12(b);
    return fmt12(a) + " – " + fmt12(b);
  };
  const LOTUS_SVG = `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="#F07013" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5c-4.2 0-7.3-2.6-8.3-6.3 2.6-.1 4.8.9 6.4 2.6C10.4 13.6 11 10.4 12 7c1 3.4 1.6 6.6 1.9 9.8 1.6-1.7 3.8-2.7 6.4-2.6-1 3.7-4.1 6.3-8.3 6.3z"/><path d="M5 20.5h14"/></svg>`;
  const MOON_SVG = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20.2 13.6A8.5 8.5 0 1 1 10.4 3.8a7 7 0 0 0 9.8 9.8z" fill="#F07013"/></svg>`;
  const STAR_SVG = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" fill="#F07013"/></svg>`;
  const RISE_SVG = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#F07013" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18a6 6 0 0 1 12 0M12 4V2.5M4.9 6.9l1 1M19.1 6.9l-1 1M2 21h20M8 21h8M12 9V4.5M9.5 6.5 12 4l2.5 2.5"/></svg>`;
  const SET_SVG = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#F07013" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18a6 6 0 0 1 12 0M12 4V2.5M4.9 6.9l1 1M19.1 6.9l-1 1M2 21h20M8 21h8M12 4.5V9M9.5 6.5 12 9l2.5-2.5"/></svg>`;
  const CLOCK_SVG = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>`;
  const panchCache = {}; // lang -> data or "fail"
  function renderPanchangam() {
    const box = $("panchangBox");
    const cached = panchCache[lang];
    if (!cached) { box.innerHTML = SKEL_PANCH; return; }
    const head = `<div class="p-head">${LOTUS_SVG}<span>${t("panchTitle")}</span></div>`;
    const pDate = new Intl.DateTimeFormat(lang === "te" ? "te-IN" : "en-IN",
      { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: SHOP.timezone }).format(new Date());
    // v6: label (small inline icon + text) stacked ABOVE the time, so
    // long Telugu labels and "5:29 PM" fit their grid half — no clip.
    const sunRow = (icon, k, v) =>
      `<div class="p-sun-item"><span class="p-k sun-k"><span class="sun-ic">${icon}</span>${k}</span><span class="p-v2">${v}</span></div>`;
    if (cached === "fail") {
      const s = window.__htSun;
      box.innerHTML = head + `<p class="p-date">${pDate}</p>
        <p class="muted small">${t("panchSoon")}</p>` +
        (s ? `<div class="p-sun">
          ${sunRow(RISE_SVG, t("wSunrise"), fmt12(s.sunrise))}
          ${sunRow(SET_SVG, t("wSunset"), fmt12(s.sunset))}
        </div>` : "");
      return;
    }
    const j = cached, p = j.panchang || {};
    const win = (id) => (j.windows || []).filter((w) => w.id === id)[0];
    const name = (o) => o ? o.value : "";
    box.innerHTML = head + `
      <p class="p-date">${pDate}</p>
      <div class="p-row">${MOON_SVG}<span><span class="p-k">${t("pTithi")}</span><span class="p-v">${name(p.tithi)}</span></span></div>
      <div class="p-row">${STAR_SVG}<span><span class="p-k">${t("pNakshatra")}</span><span class="p-v">${name(p.nakshatra)}</span></span></div>
      <div class="p-sun">
        ${sunRow(RISE_SVG, t("wSunrise"), j.sun ? fmt12(j.sun.sunrise.local) : "—")}
        ${sunRow(SET_SVG, t("wSunset"), j.sun ? fmt12(j.sun.sunset.local) : "—")}
      </div>
      ${win("rahu_kalam") ? `<div class="p-rahu">${CLOCK_SVG}<span class="p-rahu-k">${t("pRahu")}</span><span>${range12(win("rahu_kalam"))}</span></div>` : ""}
      <p class="p-verify">${t("panchVerify")}</p>`;
  }
  async function loadPanchangam() {
    if (panchCache[lang]) { renderPanchangam(); return; }
    renderPanchangam();
    const today = new Date().toLocaleDateString("en-CA", { timeZone: SHOP.timezone });
    const url = `https://fatcalendar.com/api/v1/calendar/day?tradition=telugu&lang=${lang}&date=${today}` +
      `&lat=${SHOP.lat}&lon=${SHOP.lon}&tz=${encodeURIComponent(SHOP.timezone)}`;
    try {
      const r = await fetch(url); if (!r.ok) throw new Error(r.status);
      const j = await r.json();
      // Safety: only trust it if the API resolved OUR location.
      if (!j.location || Math.abs(j.location.lat - SHOP.lat) > 0.2 || Math.abs(j.location.lon - SHOP.lon) > 0.2)
        throw new Error("location mismatch");
      panchCache[lang] = j;
    } catch (e) { panchCache[lang] = "fail"; }
    renderPanchangam();
  }

  /* ================= Ask Teja (rule-based, selected language only) ================= */
  const AT = {
    te: {
      compareHead: "రెండింటి పోలిక:",
      cameraWin: (n) => "కెమెరా: " + n + " మెరుగు", batteryWin: (n) => "బ్యాటరీ: " + n + " మెరుగు",
      cheaper: (n) => "ధర తక్కువ: " + n, compareTail: "దుకాణంలో రెండూ చూసి ఎంచుకోండి!",
      tvHead: "మా దగ్గర ఉన్న TVలు:",
      tvTail: "రిజర్వ్ చేయాలంటే ఆఫర్లలో నొక్కండి, లేదా WhatsApp చేయండి.",
      tvNone: "ఆ సైజు TV ప్రస్తుత జాబితాలో లేదు. సిబ్బంది నిర్ధారిస్తారు — WhatsApp: ",
      accHead: "యాక్సెసరీలు:",
      exHead: "అవును! ఎక్స్ఛేంజ్ ఆఫర్ ఉంది:",
      exTail: "మీ పాత ఫోన్ పరిస్థితిని బట్టి తుది విలువ దుకాణంలో నిర్ణయిస్తారు. వివరాలకు WhatsApp చేయండి: ",
      whyCamera: "కెమెరా కోసం", whyGaming: "గేమింగ్ కోసం", whyBattery: "బ్యాటరీ కోసం", whyGeneral: "మీ కోసం",
      recos: (why) => why + " నా సూచనలు (మా ధరలతో):",
      recoTail: "నచ్చితే ఆఫర్లలో Reserve నొక్కండి.",
      noBudget: (ph) => "ఆ బడ్జెట్‌లో ప్రస్తుత జాబితాలో ఫోన్ లేదు. సిబ్బంది నిర్ధారిస్తారు — WhatsApp " + ph + " కు మెసేజ్ చేయండి.",
      fallback: (ph) => "నమస్కారం! నేను ఫోన్లు, TVల గురించి చెప్పగలను. ఉదా: \"15000 లోపు మంచి ఫోన్?\", \"కెమెరా ఫోన్ ఏది?\", \"43 inch TV ధర?\" అని అడగండి. ఖచ్చితమైన స్టాక్ కోసం సిబ్బంది నిర్ధారిస్తారు: " + ph,
      oldPrice: (p) => " (పాత ధర " + p + ")",
      save: (s) => "ఆదా " + s,
      brandHead: (b) => "మా దుకాణంలో " + b + ":",
      brandTail: (ph) => "ఒకటి రిజర్వ్ చేయాలా? WhatsApp చేయండి: " + ph,
      brandNone: (b) => "క్షమించండి, ప్రస్తుత జాబితాలో " + b + " లేదు. దగ్గరి ప్రత్యామ్నాయాలు:",
      staffConfirm: (ph) => "ఖచ్చితమైన స్టాక్ కోసం సిబ్బంది నిర్ధారిస్తారు — WhatsApp: " + ph,
      emiHead: "EMI సౌకర్యం ఉంది — నెలవారీ వాయిదాల్లో చెల్లించవచ్చు. ఉదాహరణలు:",
      emiLine: (name, price, per, n) => "• " + name + " — " + price + " → " + per + "/నెల × " + n,
      emiTail: (ph) => "వివరాలకు దుకాణంలో అడగండి లేదా WhatsApp చేయండి: " + ph,
      repairAns: (ph) => "మేము ఫోన్ రిపేర్లు చేస్తాము — స్క్రీన్, బ్యాటరీ, సాఫ్ట్‌వేర్ మొదలైనవి. పైన Quick Services లో Repair నొక్కండి, లేదా మీ మోడల్ + సమస్య WhatsApp చేయండి: " + ph,
      rechargeAns: (ph) => "మేము మొబైల్ రీఛార్జ్‌లు చేస్తాము (Jio, Airtel, Vi, BSNL). పైన Quick Services లో Recharge నొక్కండి, లేదా మీ నంబర్ + మొత్తం WhatsApp చేయండి: " + ph,
    },
    en: {
      compareHead: "Comparing the two:",
      cameraWin: (n) => "Camera: " + n + " is better", batteryWin: (n) => "Battery: " + n + " is better",
      cheaper: (n) => "Cheaper: " + n, compareTail: "See both in the shop and choose!",
      tvHead: "TVs we have:",
      tvTail: "To reserve, tap an offer above or message us on WhatsApp.",
      tvNone: "That TV size is not in the current list. Staff will confirm — WhatsApp: ",
      accHead: "Accessories:",
      exHead: "Yes! We have an exchange offer:",
      exTail: "Final value depends on your old phone's condition — the shop team will check it in store. For details, WhatsApp: ",
      whyCamera: "For camera", whyGaming: "For gaming", whyBattery: "For battery", whyGeneral: "For you",
      recos: (why) => why + " — my suggestions (at our prices):",
      recoTail: "Like one? Tap Reserve in Offers.",
      noBudget: (ph) => "No phone in the current list at that budget. Staff will confirm — message WhatsApp " + ph + ".",
      fallback: (ph) => "Hello! I can help with phones & TVs. Try: \"Best phone under 15000?\", \"Which camera phone?\", \"43 inch TV price?\". For exact stock, staff will confirm: " + ph,
      oldPrice: (p) => " (was " + p + ")",
      save: (s) => "Save " + s,
      brandHead: (b) => b + " at our shop:",
      brandTail: (ph) => "Want to reserve one? WhatsApp us: " + ph,
      brandNone: (b) => "Sorry, no " + b + " in the current list. Closest alternatives:",
      staffConfirm: (ph) => "For exact stock, staff will confirm — WhatsApp: " + ph,
      emiHead: "EMI is available — pay in monthly instalments. Examples:",
      emiLine: (name, price, per, n) => "• " + name + " — " + price + " → " + per + "/month × " + n,
      emiTail: (ph) => "For details, ask in the shop or WhatsApp: " + ph,
      repairAns: (ph) => "We do phone repairs — screen, battery, software and more. Tap Repair in Quick Services above, or WhatsApp us your model + problem: " + ph,
      rechargeAns: (ph) => "We do mobile recharges (Jio, Airtel, Vi, BSNL). Tap Recharge in Quick Services above, or WhatsApp your number + amount: " + ph,
    },
  };
  const phones = () => D.catalog.filter((c) => c.type === "phone");
  const priceLine = (p) => `${p.name} — ${fmtINR(p.price)}${p.oldPrice ? AT[lang].oldPrice(fmtINR(p.oldPrice)) : ""} • ${p.camera} • ${p.batteryMah ? p.batteryMah + "mAh" : ""}`;
  // v8.1: one catalog line for brand/type answers — name, price,
  // old price + saving when present, and the item's note.
  const catLine = (p) => {
    const A = AT[lang];
    return `• ${p.name} — ${fmtINR(p.price)}${p.oldPrice ? `${A.oldPrice(fmtINR(p.oldPrice))} • ${A.save(fmtINR(p.oldPrice - p.price))}` : ""} • ${pick(p, "note")}`;
  };
  // v8.1: brand matching. `brands` are the catalog `brand` values to
  // list; an empty list means we honestly say we don't stock it yet
  // and offer alternatives. Order matters: Redmi before Mi ("mi" is a
  // substring of "redmi"), so longer/specific names come first.
  const BRAND_DEFS = [
    { label: "Redmi", brands: ["Redmi"], words: ["redmi", "రెడ్‌మీ", "రెడ్మీ"] },
    { label: "Xiaomi / Mi", brands: ["Xiaomi", "Redmi"], words: ["xiaomi", "షియోమీ", "mi"] },
    { label: "Samsung", brands: ["Samsung"], words: ["samsung", "శాంసంగ్", "శామ్‌సంగ్"] },
    { label: "Realme", brands: ["Realme"], words: ["realme", "రియల్‌మీ", "రియల్మీ"] },
    { label: "boAt", brands: ["boAt"], words: ["boat", "బోట్"] },
    { label: "Vivo", brands: ["Vivo"], words: ["vivo", "వివో"] },
    { label: "iQOO", brands: ["iQOO"], words: ["iqoo", "ఐకూ"] },
    { label: "LG", brands: ["LG"], words: ["lg", "ఎల్‌జీ", "ఎల్జీ"] },
    { label: "Oppo", brands: [], words: ["oppo", "ఒప్పో"] },
    { label: "Apple / iPhone", brands: [], words: ["iphone", "apple", "ఐఫోన్", "ఆపిల్"] },
    { label: "OnePlus", brands: [], words: ["oneplus", "one plus", "వన్‌ప్లస్", "వన్ ప్లస్"] },
    { label: "Nokia", brands: [], words: ["nokia", "నోకియా"] },
    { label: "Jio", brands: [], words: ["jio", "జియో"] },
  ];
  // v8.1: product-type matching for accessories (TVs keep their own
  // branch below). A type with no catalog match gets the honest
  // brandNone-style answer with alternatives.
  const TYPE_DEFS = [
    { labelEn: "Earbuds & headphones", labelTe: "ఇయర్‌బడ్స్ & హెడ్‌ఫోన్స్",
      words: ["earbud", "earphone", "headphone", "airdopes", "audipodes", "airpodes", "ఇయర్‌బడ్స్", "ఇయర్‌ఫోన్", "హెడ్‌ఫోన్"],
      match: (c) => c.type === "accessory" && (c.tags.includes("audio") || /airdopes|earbud/i.test(c.name)) },
    { labelEn: "Chargers", labelTe: "ఛార్జర్లు",
      words: ["charger", "ఛార్జర్"],
      match: (c) => c.type === "accessory" && (c.tags.includes("charging") || /charger/i.test(c.name)) },
    { labelEn: "Smartwatches", labelTe: "స్మార్ట్‌వాచ్‌లు",
      words: ["smartwatch", "smart watch", "watch", "స్మార్ట్‌వాచ్", "వాచ్"],
      match: (c) => /watch/i.test(c.name) },
  ];
  function answer(qRaw) {
    const A = AT[lang];
    const q = (qRaw || "").toLowerCase();
    const num = (q.match(/(\d[\d,]{3,})/) || [])[1];
    const budget = num ? parseInt(num.replace(/,/g, ""), 10) : null;
    // v8.1: word matcher — short aliases ("mi", "lg", "emi") match
    // whole tokens only, so "mi" never fires inside "redmi"/"mobile";
    // longer words and Telugu words match as substrings.
    const qTokens = q.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    const hasWord = (w) => w.length <= 2 ? qTokens.includes(w) : (q.includes(w) || qTokens.includes(w));

    if (q.includes(" vs ") || q.includes(" versus ")) {
      const found = phones().filter((p) =>
        q.includes(p.brand.toLowerCase()) || q.split(/\s+/).some((tok) => tok.length > 3 && p.name.toLowerCase().includes(tok)));
      const named = [...new Set(found)];
      if (named.length >= 2) {
        const [a, b] = named;
        return `${A.compareHead}\n• ${priceLine(a)}\n• ${priceLine(b)}\n` +
          `${A.cameraWin(a.cameraScore >= b.cameraScore ? a.name : b.name)} • ${A.batteryWin(a.batteryMah >= b.batteryMah ? a.name : b.name)} • ${A.cheaper(a.price <= b.price ? a.name : b.name)}.\n${A.compareTail}`;
      }
    }
    if (q.includes("exchange") || q.includes("ఎక్స్ఛేంజ్") || q.includes("పాత ఫోన్")) {
      const xo = D.offers.find((o) => (o.badgeEn || "").toLowerCase().includes("exchange"));
      if (xo) {
        const xp = byId(xo.catalogId);
        return `${A.exHead}\n• ${xp.name} — ${fmtINR(xp.price)} — ${pick(xo, "validity")}\n${A.exTail}${SHOP.phoneDisplay}`;
      }
      return A.exTail + SHOP.phoneDisplay;
    }
    // v8.1: service intents — point at the matching Quick Service
    // sheet / WhatsApp instead of falling through to the fallback.
    if (q.includes("repair") || q.includes("రిపేర్") || q.includes("మరమ్మతు")) {
      return A.repairAns(SHOP.phoneDisplay);
    }
    if (q.includes("recharge") || q.includes("రీఛార్జ్")) {
      return A.rechargeAns(SHOP.phoneDisplay);
    }
    if (hasWord("emi") || q.includes("ఈఎంఐ") || q.includes("వాయిదా") ||
        q.includes("installment") || q.includes("instalment")) {
      const lines = D.offers.filter((o) => o.emiMonths > 0 && byId(o.catalogId)).map((o) => {
        const p = byId(o.catalogId);
        return A.emiLine(p.name, fmtINR(p.price), fmtINR(Math.round(p.price / o.emiMonths)), o.emiMonths);
      });
      if (lines.length) return A.emiHead + "\n" + lines.join("\n") + "\n" + A.emiTail(SHOP.phoneDisplay);
      return A.emiTail(SHOP.phoneDisplay);
    }
    if (q.includes("tv") || q.includes("television") || q.includes("టివి") || q.includes("టీవీ")) {
      const size = (q.match(/(\d{2})\s*(inch|అంగుళ|")/) || [])[1];
      let tvs = D.catalog.filter((c) => c.type === "tv");
      if (size) tvs = tvs.filter((x) => x.sizeInch === parseInt(size, 10));
      if (budget) tvs = tvs.filter((x) => x.price <= budget);
      if (tvs.length) return A.tvHead + "\n" + tvs.map((x) =>
        `• ${x.name} — ${fmtINR(x.price)} — ${pick(x, "note")}`).join("\n") + "\n" + A.tvTail;
      return A.tvNone + SHOP.phoneDisplay;
    }
    // v8.1: brand match — a bare brand name ("redmi", "samsung",
    // "రెడ్‌మీ") must list that brand's catalog items, never the
    // generic fallback. A budget in the same query still applies.
    const bd = BRAND_DEFS.find((d) => d.words.some(hasWord));
    if (bd) {
      let items = D.catalog.filter((c) => bd.brands.includes(c.brand));
      if (budget) items = items.filter((c) => c.price <= budget);
      if (items.length)
        return A.brandHead(bd.label) + "\n" + items.map(catLine).join("\n") + "\n" + A.brandTail(SHOP.phoneDisplay);
      const alts = [...phones()].sort((a, b) => a.price - b.price).slice(0, 3);
      return A.brandNone(bd.label) + "\n" + alts.map(catLine).join("\n") + "\n" + A.staffConfirm(SHOP.phoneDisplay);
    }
    // v8.1: product-type match — earbuds / charger / watch.
    const td = TYPE_DEFS.find((d) => d.words.some(hasWord));
    if (td) {
      let items = D.catalog.filter(td.match);
      if (budget) items = items.filter((c) => c.price <= budget);
      const label = lang === "te" ? td.labelTe : td.labelEn;
      if (items.length)
        return A.brandHead(label) + "\n" + items.map(catLine).join("\n") + "\n" + A.brandTail(SHOP.phoneDisplay);
      const alts = [...phones()].sort((a, b) => a.price - b.price).slice(0, 3);
      return A.brandNone(label) + "\n" + alts.map(catLine).join("\n") + "\n" + A.staffConfirm(SHOP.phoneDisplay);
    }
    let list = phones(), why = A.whyGeneral;
    if (q.includes("camera") || q.includes("కెమెరా")) { list = [...list].sort((a, b) => b.cameraScore - a.cameraScore); why = A.whyCamera; }
    else if (q.includes("gaming") || q.includes("గేమింగ్") || q.includes("game")) { list = [...list].sort((a, b) => b.gamingScore - a.gamingScore); why = A.whyGaming; }
    else if (q.includes("battery") || q.includes("బ్యాటరీ")) { list = [...list].sort((a, b) => b.batteryMah - a.batteryMah); why = A.whyBattery; }
    else if (q.includes("phone") || q.includes("ఫోన్") || q.includes("mobile") || q.includes("మొబైల్") || budget) { list = [...list].sort((a, b) => a.price - b.price); }
    else {
      return A.fallback(SHOP.phoneDisplay);
    }
    if (budget) list = list.filter((p) => p.price <= budget);
    if (!list.length) return A.noBudget(SHOP.phoneDisplay);
    return A.recos(why) + "\n" + list.slice(0, 3).map((p) => `• ${priceLine(p)} — ${pick(p, "note")}`).join("\n") +
      "\n" + A.recoTail;
  }
  function addMsg(text, who) {
    const div = document.createElement("div");
    div.className = "msg " + who; div.textContent = text;
    $("chatLog").appendChild(div); $("chatLog").scrollTop = $("chatLog").scrollHeight;
  }
  // v6: only the welcome bubble is pre-seeded (never a full Q&A), and
  // asking the SAME question as the immediately previous one does not
  // append a duplicate pair — the input is focused instead.
  // v9: chatHistory feeds the AI backend (last 3 Q&A are sent along);
  // sends are throttled to one per 1.5s.
  let lastQ = "";
  const chatHistory = []; // [{q, a}] — most recent last, capped at 10
  let lastAskAt = 0;
  function resetChat() {
    lastQ = ""; chatHistory.length = 0;
    $("chatLog").innerHTML = ""; addMsg(t("welcome"), "bot");
  }
  // Compact catalog for the AI backend: only the fields the backend's
  // system instruction allows prices from (note in the current language).
  function compactCatalog() {
    return D.catalog.slice(0, 40).map((p) => ({
      name: p.name,
      price: p.price,
      oldPrice: p.oldPrice || null,
      note: pick(p, "note"),
      brand: p.brand,
      type: p.type,
    }));
  }
  // POST the question to the ask-teja Edge Function. Resolves with the
  // AI answer text; rejects on network error, timeout, bad status or an
  // empty answer — ask() treats every rejection the same way (fallback).
  async function askAI(q) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ASK_AI_TIMEOUT_MS);
    try {
      const res = await fetch(ASK_AI_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          q: q,
          lang: lang,
          catalog: compactCatalog(),
          history: chatHistory.slice(-3),
        }),
      });
      if (!res.ok) throw new Error("ask-ai http " + res.status);
      const data = await res.json();
      if (!data || typeof data.answer !== "string" || !data.answer.trim())
        throw new Error("ask-ai empty answer");
      return data.answer.trim();
    } finally {
      clearTimeout(timer);
    }
  }
  function ask(q) {
    const norm = (q || "").trim().toLowerCase().replace(/\s+/g, " ");
    if (!norm) return;
    if (norm === lastQ) { // duplicate guard first (v6 behaviour)
      $("askInput").focus();
      $("chatLog").scrollTop = $("chatLog").scrollHeight;
      return;
    }
    const now = Date.now();
    if (now - lastAskAt < 1500) return; // throttle: ignore rapid re-sends
    lastAskAt = now;
    lastQ = norm;
    addMsg(q, "user");
    // Typing indicator while the answer is prepared (AI or rules).
    const typing = document.createElement("div");
    typing.className = "msg bot typing";
    typing.innerHTML = "<span></span><span></span><span></span>";
    typing.setAttribute("aria-hidden", "true");
    $("chatLog").appendChild(typing); $("chatLog").scrollTop = $("chatLog").scrollHeight;
    const finish = (text) => {
      typing.remove();
      addMsg(text, "bot"); // addMsg uses textContent: AI text is shown escaped, line breaks via pre-wrap
      chatHistory.push({ q: q, a: text });
      if (chatHistory.length > 10) chatHistory.shift();
      $("askSendBtn").disabled = false;
    };
    if (!ASK_AI_ENDPOINT) {
      // Rules only — the original 300–600ms typing feel.
      const delay = reducedMotion ? 60 : 300 + Math.random() * 300;
      setTimeout(() => finish(answer(q)), delay);
      return;
    }
    $("askSendBtn").disabled = true; // one AI request at a time
    askAI(q).then(finish).catch(() => {
      // Silent fallback: any AI failure becomes a rule-based answer.
      const delay = reducedMotion ? 60 : 300;
      setTimeout(() => finish(answer(q)), delay);
    });
  }
  function submitAsk() { ask($("askInput").value); $("askInput").value = ""; }
  $("askSendBtn").addEventListener("click", submitAsk);
  $("askInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); submitAsk(); }
  });
  const CHIP_ICONS = [
    `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M20.6 13.4 12 22 2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.4"/></svg>`,
    `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
    `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 12h4l2-7 2 14 2-7h2"/></svg>`,
    `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 22h8"/></svg>`,
    `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>`,
  ];
  function renderChips() {
    $("quickQ").innerHTML = D.quickQuestions.map((x, i) =>
      `<button class="chip" type="button">${CHIP_ICONS[i % CHIP_ICONS.length]}<span>${x[lang]}</span></button>`).join("");
    $("quickQ").querySelectorAll(".chip").forEach((ch, i) =>
      ch.addEventListener("click", () => ask(D.quickQuestions[i][lang])));
  }

  /* Voice input (Web Speech API) — shared by Ask-view mic and Home mic */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function startVoice(btn) {
    if (!SR) { switchTab("ask"); return; }
    const rec = new SR(); rec.lang = lang === "te" ? "te-IN" : "en-IN"; rec.interimResults = false;
    const wrap = btn.closest(".mic-wrap"); // home card: animate the waveform bars
    btn.classList.add("listening"); if (wrap) wrap.classList.add("live");
    const stopUi = () => { btn.classList.remove("listening"); if (wrap) wrap.classList.remove("live"); };
    rec.onresult = (ev) => { const txt = ev.results[0][0].transcript; $("askInput").value = txt; ask(txt); };
    rec.onend = rec.onerror = stopUi;
    try { rec.start(); } catch (e) { stopUi(); }
  }
  if (!SR) { $("micBtn").disabled = true; }
  else $("micBtn").addEventListener("click", () => startVoice($("micBtn")));
  $("homeMicBtn").addEventListener("click", () => { switchTab("ask"); startVoice($("homeMicBtn")); });

  /* ================= News — Google News headlines (legal-safe) =================
   * Source: Google News RSS search, Telugu edition (Chodavaram / Anakapalli,
   * last 7 days). Browsers cannot fetch Google News RSS directly (CORS), so
   * the feed is read through public relays, in order:
   *   1) rss2json (RSS -> JSON)   2) allorigins (raw XML, parsed here)
   * Display rule (the legal-safe part): ONLY the headline text, the
   * publisher/source name and a relative time are shown. No article body,
   * no description/summary, no images/thumbnails — and every item links
   * OUT to the story. Headlines are never fabricated: if both relays fail,
   * the link-out cards under the list stay and a short notice is shown.
   * Cache: in-memory + guarded browser storage, 30 minutes. */
  const NEWS_QUERY = "చోడవరం OR Chodavaram OR అనకాపల్లి when:7d";
  const NEWS_RSS = "https://news.google.com/rss/search?q=" + encodeURIComponent(NEWS_QUERY) +
    "&hl=te&gl=IN&ceid=IN:te";
  const NEWS_TTL = 30 * 60 * 1000;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let newsMem = null;     // { at, items:[{title, source, link, ts}] }
  let newsFailed = false; // last load failed with nothing cached to show
  let newsBusy = false;

  /* v8.3 — Slides | List view modes (owner asked for a Way2News-style
   * slides view). Slides is the default; the choice persists in the
   * real PWA ("ht_news_view") and is session-only in the preview's
   * in-memory store. Both modes render from the SAME newsMem data and
   * the same legal-safe fields — title, source, link, ts — only. */
  let newsMode = "slides"; // "slides" | "list"
  try { if (localStorage.getItem("ht_news_view") === "list") newsMode = "list"; }
  catch (e) { /* storage blocked — slides default for this session */ }
  let newsIdx = 0;  // current slide (slides mode)
  let newsDir = 1;  // last step direction, picks the slide-in animation side
  // Pure navigation math (unit-tested in node): clamp a slide index
  // into [0, len-1]; an empty list always yields 0.
  function newsClampIdx(idx, len) {
    if (!len || len < 1) return 0;
    return Math.min(len - 1, Math.max(0, idx | 0));
  }
  function newsStepIdx(idx, delta, len) { return newsClampIdx(idx + delta, len); }

  function newsCacheRead() {
    try {
      const raw = localStorage.getItem("ht_news_v1");
      if (!raw) return null;
      const c = JSON.parse(raw);
      if (!c || !Array.isArray(c.items) || !c.at) return null;
      return c;
    } catch (e) { return null; }
  }
  function newsCacheWrite(items) {
    try { localStorage.setItem("ht_news_v1", JSON.stringify({ at: Date.now(), items })); } catch (e) { /* storage full/blocked — in-memory cache still works */ }
  }
  // Google News titles arrive as "Headline - Publisher". Split the two so
  // the publisher can be shown as the source, never as part of the headline.
  function splitHeadline(rawTitle, knownSource) {
    let title = String(rawTitle || "").trim();
    let source = String(knownSource || "").trim();
    const idx = title.lastIndexOf(" - ");
    if (idx > 0) {
      const suffix = title.slice(idx + 3).trim();
      if (!source) source = suffix;
      if (suffix && (suffix === source || (!knownSource && suffix.length <= 40))) title = title.slice(0, idx).trim();
    }
    return { title, source };
  }
  function newsDedupe(items) {
    const seen = new Set(), out = [];
    items
      .filter((it) => it && it.title && it.link && /^https?:\/\//i.test(it.link))
      .sort((a, b) => (b.ts || 0) - (a.ts || 0))
      .forEach((it) => {
        const key = it.title.toLowerCase().replace(/\s+/g, " ");
        if (seen.has(key)) return;
        seen.add(key); out.push(it);
      });
    return out.slice(0, 20); // newest first, max 20
  }
  function relTime(ts) {
    if (!ts) return "";
    const s = Math.max(0, (Date.now() - ts) / 1000);
    if (s < 90) return t("relNow");
    const m = Math.floor(s / 60); if (m < 60) return t("relMin")(m);
    const h = Math.floor(m / 60); if (h < 24) return t("relHour")(h);
    return t("relDay")(Math.floor(h / 24));
  }
  const updClock = (ts) => new Intl.DateTimeFormat(lang === "te" ? "te-IN" : "en-IN",
    { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: SHOP.timezone }).format(new Date(ts));
  function renderNewsList(items) { // the original v5 list rendering, unchanged
    return `<div class="stack">` + items.map((it) => {
      const meta = [it.source, relTime(it.ts)].filter(Boolean).join(" • ");
      return `<a class="news-item" target="_blank" rel="noopener" href="${esc(it.link)}"><b>${esc(it.title)}</b>` +
        (meta ? `<span>${esc(meta)}</span>` : "") + `</a>`;
    }).join("") + `</div>`;
  }
  /* Slides mode: one big card per headline (Way2News-style). Only the
   * legal-safe fields are used — publisher chip, headline, relative
   * time, and the link out. Prev/Next buttons + horizontal swipe;
   * tapping the card itself does NOT advance (avoids accidental opens). */
  function renderNewsSlides(items) {
    newsIdx = newsClampIdx(newsIdx, items.length);
    const it = items[newsIdx], n = items.length;
    const pct = n ? Math.round(((newsIdx + 1) / n) * 100) : 0;
    const time = relTime(it.ts);
    return `<div class="news-deck">` +
      `<article class="news-slide ${newsDir < 0 ? "from-left" : "from-right"}">` +
        (it.source ? `<span class="news-chip">${esc(it.source)}</span>` : "") +
        `<h2 class="news-slide-title">${esc(it.title)}</h2>` +
        (time ? `<p class="news-slide-time">${esc(time)}</p>` : "") +
        `<div class="news-slide-foot">` +
          `<a class="btn btn-primary" target="_blank" rel="noopener" href="${esc(it.link)}">${t("newsReadFull")} →</a>` +
          `<span class="news-counter">${t("newsCounter")(newsIdx + 1, n)}</span>` +
        `</div>` +
      `</article>` +
      `<div class="news-progress" aria-hidden="true"><i style="width:${pct}%"></i></div>` +
      `<div class="news-navrow">` +
        `<button class="btn btn-outline news-nav-btn" type="button" id="newsPrevBtn" aria-label="${esc(t("newsPrev"))}"${newsIdx <= 0 ? " disabled" : ""}>‹</button>` +
        `<button class="btn btn-outline news-nav-btn" type="button" id="newsNextBtn" aria-label="${esc(t("newsNext"))}"${newsIdx >= n - 1 ? " disabled" : ""}>›</button>` +
      `</div>` +
    `</div>`;
  }
  function bindNewsDeck() {
    const prev = $("newsPrevBtn"), next = $("newsNextBtn"), deck = document.querySelector(".news-deck");
    if (prev) prev.addEventListener("click", () => newsGo(-1));
    if (next) next.addEventListener("click", () => newsGo(1));
    if (!deck) return;
    let tx = null, ty = null;
    deck.addEventListener("touchstart", (e) => {
      const c = e.changedTouches[0]; tx = c.clientX; ty = c.clientY;
    }, { passive: true });
    deck.addEventListener("touchend", (e) => {
      if (tx === null) return;
      const c = e.changedTouches[0];
      const dx = c.clientX - tx, dy = c.clientY - ty;
      tx = null;
      // Horizontal swipe only — vertical page scroll must keep working.
      if (Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      newsGo(dx < 0 ? 1 : -1);
    }, { passive: true });
  }
  function newsGo(delta) {
    if (!newsMem || !newsMem.items.length) return;
    const target = newsStepIdx(newsIdx, delta, newsMem.items.length);
    if (target === newsIdx) return; // clamped at either end — stay put
    newsDir = delta < 0 ? -1 : 1;
    newsIdx = target;
    renderNews(newsMem.items, newsMem.at);
  }
  function renderNews(items, at) {
    $("newsList").innerHTML = newsMode === "list" ? renderNewsList(items) : renderNewsSlides(items);
    if (newsMode !== "list") bindNewsDeck();
    $("newsUpdated").textContent = at ? t("newsUpdated")(updClock(at)) : "";
  }
  function renderNewsState() { // re-render on language switch, without fetching
    if (newsMem) renderNews(newsMem.items, newsMem.at);
    else if (newsFailed) {
      $("newsList").innerHTML = `<p class="muted">${t("newsFail")}</p>`;
      $("newsUpdated").textContent = "";
    }
  }
  async function fetchWithTimeout(url, ms) {
    const ctl = new AbortController();
    const tm = setTimeout(() => ctl.abort(), ms || 9000);
    try { return await fetch(url, { signal: ctl.signal }); }
    finally { clearTimeout(tm); }
  }
  async function newsViaRss2Json() {
    const u = "https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(NEWS_RSS);
    const r = await fetchWithTimeout(u); if (!r.ok) throw new Error("rss2json " + r.status);
    const j = await r.json();
    if (!j || j.status !== "ok" || !Array.isArray(j.items) || !j.items.length) throw new Error("rss2json empty");
    return j.items.map((it) => {
      const sp = splitHeadline(it.title, it.author);
      let ts = Date.parse(String(it.pubDate || "").replace(" ", "T") + (/Z$|[+-]\d{2}:?\d{2}$/.test(it.pubDate || "") ? "" : "Z"));
      return { title: sp.title, source: sp.source, link: it.link, ts: isNaN(ts) ? 0 : ts };
    });
  }
  async function newsViaAllOrigins() {
    const u = "https://api.allorigins.win/raw?url=" + encodeURIComponent(NEWS_RSS);
    const r = await fetchWithTimeout(u); if (!r.ok) throw new Error("allorigins " + r.status);
    const xml = new DOMParser().parseFromString(await r.text(), "text/xml");
    const items = [...xml.querySelectorAll("item")];
    if (!items.length) throw new Error("allorigins empty");
    return items.map((it) => {
      const srcEl = it.querySelector("source");
      const sp = splitHeadline(it.querySelector("title")?.textContent, srcEl ? srcEl.textContent : "");
      const ts = Date.parse(it.querySelector("pubDate")?.textContent || "");
      return { title: sp.title, source: sp.source, link: it.querySelector("link")?.textContent || "", ts: isNaN(ts) ? 0 : ts };
    });
  }
  async function loadNews(force) {
    const cached = newsMem || newsCacheRead();
    if (cached && cached.items && cached.items.length) newsMem = cached;
    if (!force && newsMem && Date.now() - newsMem.at < NEWS_TTL) { renderNews(newsMem.items, newsMem.at); return; }
    if (newsBusy) return;
    if (newsMem) renderNews(newsMem.items, newsMem.at); // stale-while-revalidate
    else $("newsList").innerHTML = `<p class="muted">${t("newsLoading")}</p>`;
    newsBusy = true;
    try {
      let items = null;
      try { items = await newsViaRss2Json(); } catch (e) { /* fall through to relay 2 */ }
      if (!items || !items.length) { try { items = await newsViaAllOrigins(); } catch (e) { /* both relays failed */ } }
      items = items ? newsDedupe(items) : [];
      if (!items.length) throw new Error("no headlines");
      newsMem = { at: Date.now(), items };
      newsFailed = false;
      newsIdx = 0; newsDir = 1; // fresh headlines restart at the first slide
      newsCacheWrite(items);
      renderNews(items, newsMem.at);
    } catch (e) {
      if (!newsMem) { newsFailed = true; renderNewsState(); }
      // with stale items on screen, keep them — never blank the tab
    } finally { newsBusy = false; }
  }
  $("newsRefreshBtn").addEventListener("click", () => loadNews(true));

  /* Slides | List segmented toggle (v8.3) */
  function syncNewsToggle() {
    $("newsModeSlides").classList.toggle("active", newsMode === "slides");
    $("newsModeList").classList.toggle("active", newsMode === "list");
    $("newsModeSlides").setAttribute("aria-pressed", newsMode === "slides" ? "true" : "false");
    $("newsModeList").setAttribute("aria-pressed", newsMode === "list" ? "true" : "false");
  }
  function setNewsMode(mode) {
    const m = mode === "list" ? "list" : "slides";
    if (m !== newsMode) {
      newsMode = m;
      try { localStorage.setItem("ht_news_view", newsMode); }
      catch (e) { /* storage blocked — the choice lasts for this session */ }
    }
    syncNewsToggle();
    renderNewsState(); // re-render from the same data — no refetch
  }
  $("newsModeSlides").addEventListener("click", () => setNewsMode("slides"));
  $("newsModeList").addEventListener("click", () => setNewsMode("list"));

  /* ================= Businesses directory (v10, v11) =================
   * Chodavaram local directory from D.businesses (data.js — Places
   * search, 1 Jan 2027; only tool-returned facts are stored, so a
   * business without a phone simply gets no Call button, and the
   * rating chip renders only when a listing actually has one).
   * v11: an Emergency & Important Numbers card (national constants
   * + D.emergencyLocal) renders above the featured shop card, and
   * the directory gained temples / schools / halls categories.
   * Teja Mobiles (featured:true) renders as the pinned card on top
   * and is excluded from the rows. Rows filter by category chip +
   * name search, both purely client-side. Directions always works:
   * a Google Maps search link for "<name>, Chodavaram". */
  const BIZ_CAT_ORDER = ["food", "health", "pharmacy", "banks", "grocery",
    "electronics", "lodging", "salon", "petrol", "travel",
    "temples", "schools", "halls"];
  let bizCat = "all", bizQuery = "";
  const bizCatLabel = (c) => t("bizCat_" + c) || c;
  const mapsLink = (name) =>
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(name + ", " + SHOP.town);

  function renderBizFeatured() {
    const host = $("bizFeatured");
    const feat = (D.businesses || []).find((b) => b.featured);
    if (!feat) { host.innerHTML = ""; return; }
    host.innerHTML = `<article class="card biz-featured">
        ${validImgUrl(feat.imageUrl) ? `<div class="biz-feat-photo">${photoImg(feat.imageUrl, feat.name)}</div>` : ""}
        <span class="banner-badge">${esc(t("bizFeatured"))}</span>
        <h2 class="biz-feat-name">${esc(lang === "te" ? SHOP.nameTe || feat.name : SHOP.name)}</h2>
        <p class="biz-feat-addr">${esc(lang === "te" ? SHOP.addressTe : SHOP.addressEn)}, ${esc(lang === "te" ? SHOP.townTe : SHOP.town)}</p>
        <p class="biz-feat-phone">${esc(SHOP.phoneDisplay)}</p>
        <div class="biz-actions">
          <a class="btn btn-primary" href="tel:+${SHOP.whatsapp}">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z"/></svg>
            ${esc(t("bizCall"))}</a>
          <a class="btn btn-wa" target="_blank" rel="noopener" href="${waLink(t("waShopMsg"))}">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5s.8 1.9.8 2c.1.1.1.3 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2 .9c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z"/></svg>
            WhatsApp</a>
        </div>
      </article>`;
  }

  /* ---------- Emergency & important numbers (v11) ----------
   * National numbers are standard public facts (India-wide), kept
   * here as a constant. Local offices come from D.emergencyLocal
   * (data.js — Places search, 1 Jan 2027; only tool-returned
   * entries, so a local office without a phone gets Directions
   * only, exactly like a business row). National rows are whole-row
   * tel: links — in an emergency nobody should hunt for a button. */
  const NATIONAL_EMERGENCY = [
    { num: "112", labelKey: "emgPolice" },
    { num: "108", labelKey: "emgAmbulance" },
    { num: "101", labelKey: "emgFire" },
    { num: "1098", labelKey: "emgChild" },
    { num: "181", labelKey: "emgWomen" },
  ];
  const CALL_SVG = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z"/></svg>`;
  const NAV_SVG = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7 7 7z"/><path d="M12 8v8M9.5 10.5 12 8l2.5 2.5" opacity=".65"/></svg>`;

  function emgLocalRow(b) {
    const sub = [b.area, SHOP.town].filter(Boolean).join(" · ");
    const call = b.phone
      ? `<a class="biz-act emg-act" href="tel:${esc(b.phone)}" aria-label="${esc(t("bizCall"))}: ${esc(b.name)}">${CALL_SVG}</a>` : "";
    return `<article class="biz-row emg-local-row">
        <div class="biz-row-main">
          <p class="biz-name">${esc(b.name)}</p>
          <p class="biz-sub">${esc(sub)}</p>
        </div>
        <div class="biz-row-actions">${call}
          <a class="biz-act emg-act" target="_blank" rel="noopener" href="${mapsLink(b.name)}" aria-label="${esc(t("bizDirections"))}: ${esc(b.name)}">${NAV_SVG}</a>
        </div>
      </article>`;
  }

  function renderBizEmergency() {
    const host = $("bizEmergency");
    const nat = NATIONAL_EMERGENCY.map((e) =>
      `<a class="emg-call-row" href="tel:${e.num}">
         <span class="emg-num">${e.num}</span>
         <span class="emg-label">${esc(t(e.labelKey))}</span>
         <span class="emg-call-ic">${CALL_SVG}</span>
       </a>`).join("");
    const locals = (D.emergencyLocal || []).map(emgLocalRow).join("");
    host.innerHTML = `<section class="card biz-emergency">
        <h2 class="card-title emg-title">${esc(t("emgTitle"))}</h2>
        <div class="emg-nat">${nat}</div>
        ${locals ? `<div class="emg-locals">${locals}</div>` : ""}
      </section>`;
  }

  function renderBizChips() {
    const host = $("bizChips");
    const present = BIZ_CAT_ORDER.filter((c) =>
      (D.businesses || []).some((b) => !b.featured && b.cat === c));
    const mk = (key, label) =>
      `<button class="chip${bizCat === key ? " sel" : ""}" type="button" data-bizcat="${key}" aria-pressed="${bizCat === key}">${esc(label)}</button>`;
    host.innerHTML = mk("all", t("bizCatAll")) + present.map((c) => mk(c, bizCatLabel(c))).join("");
    host.querySelectorAll("[data-bizcat]").forEach((b) =>
      b.addEventListener("click", () => { bizCat = b.dataset.bizcat; renderBiz(); }));
  }

  function bizRow(b) {
    const sub = [bizCatLabel(b.cat), b.area, SHOP.town].filter(Boolean).join(" · ");
    const rating = (typeof b.rating === "number")
      ? `<span class="biz-rating">★ ${b.rating.toFixed(1)}</span>` : "";
    const famous = b.highlight
      ? `<span class="biz-famous">★ ${esc(t("bizFamous"))}</span>` : "";
    const call = b.phone
      ? `<a class="biz-act" href="tel:${esc(b.phone)}" aria-label="${esc(t("bizCall"))}: ${esc(b.name)}">
           <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z"/></svg>
         </a>` : "";
    const thumb = validImgUrl(b.imageUrl)
      ? `<span class="biz-thumb"><span class="biz-thumb-ph">${NAV_SVG}</span>${photoImg(b.imageUrl, b.name)}</span>` : "";
    return `<article class="biz-row${b.highlight ? " biz-row-hl" : ""}">
        ${thumb}
        <div class="biz-row-main">
          <p class="biz-name">${esc(b.name)}${rating}${famous}</p>
          <p class="biz-sub">${esc(sub)}</p>
        </div>
        <div class="biz-row-actions">${call}
          <a class="biz-act" target="_blank" rel="noopener" href="${mapsLink(b.name)}" aria-label="${esc(t("bizDirections"))}: ${esc(b.name)}">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7 7 7z"/><path d="M12 8v8M9.5 10.5 12 8l2.5 2.5" opacity=".65"/></svg>
          </a>
        </div>
      </article>`;
  }

  function renderBizList() {
    const host = $("bizList");
    const q = bizQuery.trim().toLowerCase();
    const rows = (D.businesses || []).filter((b) => !b.featured)
      .filter((b) => bizCat === "all" || b.cat === bizCat)
      .filter((b) => !q || b.name.toLowerCase().includes(q));
    host.innerHTML = rows.length
      ? rows.map(bizRow).join("")
      : `<p class="muted biz-empty">${esc(t("bizNoResults"))}</p>`;
  }

  function renderBiz() {
    renderBizEmergency();
    renderBizFeatured();
    renderBizChips();
    renderBizList();
    $("bizAddBtn").href = waLink(t("bizAddMsg"));
  }
  $("bizSearchInput").addEventListener("input", (e) => {
    bizQuery = e.target.value; renderBizList();
  });

  /* ================= Bus Timings (v12) =================
   * Destination chips + one route card, from D.busRoutes (data.js).
   * Fields a source didn't support (first/last/times) are omitted
   * from the card — never filled in by guesswork. Every card ends
   * with the indicative-timings note, the per-route source and the
   * official APSRTC link (D.apsrtcUrl, verified live 1 Jan 2027). */
  let busDest = 0;
  function renderBusChips() {
    const host = $("busDestChips");
    host.innerHTML = (D.busRoutes || []).map((r, i) =>
      `<button class="chip${busDest === i ? " sel" : ""}" type="button" data-busdest="${i}" aria-pressed="${busDest === i}">${esc(lang === "te" ? r.toTe || r.to : r.to)}</button>`).join("");
    host.querySelectorAll("[data-busdest]").forEach((b) =>
      b.addEventListener("click", () => { busDest = Number(b.dataset.busdest); renderBus(); }));
  }
  function renderBusCard() {
    const host = $("busCard");
    const r = (D.busRoutes || [])[busDest];
    if (!r) { host.innerHTML = ""; return; }
    const kv = (label, val) => val
      ? `<div class="bus-kv"><span class="bus-k">${esc(label)}</span><span class="bus-v">${esc(val)}</span></div>` : "";
    const times = (r.times || []).length
      ? `<p class="bus-times-label">${esc(t("busMainTimes"))}</p>
         <div class="time-chips">${r.times.map((x) => `<span class="time-chip">${esc(x)}</span>`).join("")}</div>` : "";
    host.innerHTML = `<article class="card bus-card">
        <h2 class="card-title">${esc(t("busFrom"))} → ${esc(lang === "te" ? r.toTe || r.to : r.to)}</h2>
        ${kv(t("busFirst"), r.first)}${kv(t("busLast"), r.last)}
        ${kv(t("busFreq"), lang === "te" ? r.freqTe || r.freq : r.freq)}
        ${times}
        <p class="muted small bus-note">${esc(t("busNote"))}</p>
        <p class="muted small bus-src">${esc(t("busSource")(r.source))}</p>
        <a class="btn btn-outline wide" target="_blank" rel="noopener" href="${esc(D.apsrtcUrl || "https://apsrtc.ap.gov.in")}">${esc(t("busApsrtcBtn"))}</a>
      </article>`;
  }
  function renderBus() { renderBusChips(); renderBusCard(); }

  /* ================= Movies (v12) =================
   * Theatre chips + one theatre card, from D.theatres (data.js).
   * A theatre with verified shows lists them with their times and
   * (when a real booking page was verified) a Book tickets button.
   * A theatre without a verified listing shows the honest fallback
   * line instead — show times are never invented. */
  let movTheatre = 0;
  function renderMovChips() {
    const host = $("movTheatreChips");
    host.innerHTML = (D.theatres || []).map((th, i) =>
      `<button class="chip${movTheatre === i ? " sel" : ""}" type="button" data-movth="${i}" aria-pressed="${movTheatre === i}">${esc(th.name)}</button>`).join("");
    host.querySelectorAll("[data-movth]").forEach((b) =>
      b.addEventListener("click", () => { movTheatre = Number(b.dataset.movth); renderMovies(); }));
  }
  function renderMovCard() {
    const host = $("movCard");
    const th = (D.theatres || [])[movTheatre];
    if (!th) { host.innerHTML = ""; return; }
    const sub = [th.area, SHOP.town].filter(Boolean).join(" · ");
    const shows = (th.shows || []).length
      ? `<p class="bus-times-label">${esc(t("movNowShowing"))}</p>` +
        th.shows.map((s) => `<div class="mov-show">
            <p class="mov-show-title">${esc(s.title)}</p>
            <div class="time-chips">${(s.times || []).map((x) => `<span class="time-chip">${esc(x)}</span>`).join("")}</div>
          </div>`).join("")
      : `<p class="muted mov-noshows">${esc(t("movNoShows"))}</p>`;
    const book = th.bookUrl
      ? `<a class="btn btn-primary wide" target="_blank" rel="noopener" href="${esc(th.bookUrl)}">${esc(t("movBook"))}</a>` : "";
    const call = th.phone
      ? `<a class="biz-act" href="tel:${esc(th.phone)}" aria-label="${esc(t("bizCall"))}: ${esc(th.name)}">${CALL_SVG}</a>` : "";
    host.innerHTML = `<article class="card mov-card">
        <div class="biz-row mov-head">
          <div class="biz-row-main">
            <h2 class="card-title">${esc(th.name)}</h2>
            <p class="biz-sub">${esc(sub)}</p>
          </div>
          <div class="biz-row-actions">${call}
            <a class="biz-act" target="_blank" rel="noopener" href="${mapsLink(th.name)}" aria-label="${esc(t("bizDirections"))}: ${esc(th.name)}">${NAV_SVG}</a>
          </div>
        </div>
        ${shows}
        ${book}
      </article>`;
    $("movUpdated").textContent = t("movUpdated")(D.moviesUpdated || "");
  }
  function renderMovies() { renderMovChips(); renderMovCard(); }

  /* Businesses-view entry cards → Bus / Movies views (v12) */
  $("bizGoBus").addEventListener("click", () => goCat("bus"));
  $("bizGoMovies").addEventListener("click", () => goCat("movies"));

  /* ================= v13: live catalog merge + Staff view =================
   * READ PATH (products + businesses): the data.js arrays are the
   * BASE. On boot (and after every staff save) the Supabase tables
   * are fetched with the anon key and MERGED over the base:
   *  - name match (case-insensitive) → the table row wins for the
   *    fields the table owns (products: price / oldPrice / noteEn /
   *    imageUrl; businesses: cat / phone / area / featured /
   *    imageUrl); every other
   *    field (camera, scores, tags, noteTe, highlight…) stays from
   *    data.js, because the table simply doesn't carry them.
   *  - a row with active=false HIDES its data.js twin (tombstone)
   *    — that is how staff take something off the app.
   *  - a row with no data.js twin is APPENDED (products get
   *    sensible defaults: empty tags, null scores, note → noteEn).
   *  - data.js entries with no table row stay visible — the table
   *    is an overlay, not a replacement.
   *  - empty table / any fetch failure → data.js exactly as-is.
   * The staff editor edits this merged list (plus tombstoned rows,
   * so staff can re-activate them). */
  const BASE_CATALOG = D.catalog;
  const BASE_BUSINESSES = D.businesses || [];
  let liveProducts = null;   // raw products rows, null = not loaded
  let liveBusinesses = null; // raw businesses rows, null = not loaded

  function normProductType(ty) {
    if (ty === "earbuds" || ty === "charger") return "accessory";
    return ty || "phone";
  }
  function newProductFromRow(r) {
    const tags = r.type === "earbuds" ? ["audio"] : r.type === "charger" ? ["charging"] : [];
    return {
      id: "sb-" + r.id, type: normProductType(r.type), brand: r.brand || "",
      name: r.name,
      price: typeof r.price === "number" ? r.price : 0,
      oldPrice: typeof r.old_price === "number" ? r.old_price : null,
      camera: "", cameraScore: null, batteryMah: null, gamingScore: null,
      tags: tags, noteTe: "", noteEn: r.note || "",
      imageUrl: r.image_url || "",
      _sbId: r.id, _sbSort: r.sort || 0,
    };
  }
  function mergeProducts(base, rows) {
    if (!rows || !rows.length) return base;
    const byName = new Map(rows.map((r) => [String(r.name || "").toLowerCase(), r]));
    const used = new Set();
    const out = [];
    for (const p of base) {
      const r = byName.get(String(p.name).toLowerCase());
      if (!r) { out.push(p); continue; }
      used.add(r);
      if (r.active === false) continue; // tombstone: staff hid it
      const c = Object.assign({}, p);
      if (typeof r.price === "number") c.price = r.price;
      c.oldPrice = typeof r.old_price === "number" ? r.old_price : null;
      if (r.note) c.noteEn = r.note; // noteTe stays from data.js
      // v14: the table owns the photo too — a present column wins
      // ("" clears a data.js photo); an absent column leaves it be.
      if ("image_url" in r) c.imageUrl = r.image_url || "";
      c._sbId = r.id; c._sbSort = r.sort || 0;
      out.push(c);
    }
    for (const r of rows) {
      if (used.has(r) || r.active === false) continue;
      out.push(newProductFromRow(r));
    }
    return out;
  }
  function mergeBusinesses(base, rows) {
    if (!rows || !rows.length) return base;
    const byName = new Map(rows.map((r) => [String(r.name || "").toLowerCase(), r]));
    const used = new Set();
    const out = [];
    for (const b of base) {
      const r = byName.get(String(b.name).toLowerCase());
      if (!r) { out.push(b); continue; }
      used.add(r);
      if (r.active === false) continue; // tombstone
      const c = Object.assign({}, b);
      if (r.cat) c.cat = r.cat;
      if ("phone" in r) c.phone = r.phone || undefined;
      if (r.area) c.area = r.area;
      c.featured = r.featured === true;
      if ("image_url" in r) c.imageUrl = r.image_url || ""; // v14 photo
      c._sbId = r.id; c._sbSort = r.sort || 0;
      out.push(c);
    }
    for (const r of rows) {
      if (used.has(r) || r.active === false) continue;
      const nb = { name: r.name, cat: r.cat || "food", _sbId: r.id, _sbSort: r.sort || 0 };
      if (r.phone) nb.phone = r.phone;
      if (r.area) nb.area = r.area;
      if (r.featured === true) nb.featured = true;
      if (r.image_url) nb.imageUrl = r.image_url;
      out.push(nb);
    }
    return out;
  }

  async function fetchTable(url) {
    const ctl = new AbortController();
    const tm = setTimeout(() => ctl.abort(), 5000);
    try {
      const res = await fetch(url, {
        headers: { apikey: SUPABASE_ANON_KEY, Authorization: "Bearer " + SUPABASE_ANON_KEY },
        signal: ctl.signal,
      });
      if (!res.ok) return null;
      const rows = await res.json();
      return Array.isArray(rows) ? rows : null;
    } catch (e) { return null; }
    finally { clearTimeout(tm); }
  }
  async function loadLiveData() {
    if (!SUPABASE_ANON_KEY) return;
    const both = await Promise.all([fetchTable(PRODUCTS_URL), fetchTable(BUSINESSES_URL)]);
    if (both[0]) { liveProducts = both[0]; D.catalog = mergeProducts(BASE_CATALOG, both[0]); }
    if (both[1]) { liveBusinesses = both[1]; D.businesses = mergeBusinesses(BASE_BUSINESSES, both[1]); }
    if (both[0] || both[1]) { renderOffers(); renderBiz(); renderStaff(); }
  }
  async function refreshLive(entity) {
    if (entity === "business") {
      const rows = await fetchTable(BUSINESSES_URL);
      if (rows) { liveBusinesses = rows; D.businesses = mergeBusinesses(BASE_BUSINESSES, rows); renderBiz(); }
    } else {
      const rows = await fetchTable(PRODUCTS_URL);
      if (rows) { liveProducts = rows; D.catalog = mergeProducts(BASE_CATALOG, rows); renderOffers(); }
    }
    renderStaff();
  }

  /* ---------- Staff view ----------
   * Entry: the small "Staff · సిబ్బంది" link in the Home footer —
   * footer only, deliberately discreet (not a tab, not a chip).
   * The PIN lives in a JS variable ONLY (in-memory; a page reload
   * asks again). Nothing about the PIN is persisted anywhere.
   * PIN check: staff-save tests the PIN before anything else, so a
   * delete with an empty id answers 401 bad_pin for a wrong PIN and
   * 400 missing_id for the right one — that IS the verify call.
   * Saves stay disabled until the PIN verifies; if the backend is
   * off or unreachable the lists remain viewable with a notice. */
  let staffPin = "";
  let staffVerified = false;
  let staffBusy = false;
  let staffOffState = !SUPABASE_ANON_KEY;
  const staffCanSave = () => staffVerified && !staffOffState;
  const STAFF_TYPES = ["phone", "tv", "earbuds", "charger", "accessory"];
  const staffTypeKey = (ty) => "staffType" + ty.charAt(0).toUpperCase() + ty.slice(1);
  const numOrNull = (v) => {
    const s = String(v == null ? "" : v).trim();
    if (!s) return null;
    const n = Number(s);
    return Number.isFinite(n) && n >= 0 ? Math.round(n) : null;
  };
  // Pure PIN-verify classification (unit-tested in node).
  function classifyPinResult(status, err) {
    if (status === 401) return "bad";
    if (status === 400 && err === "missing_id") return "ok";
    return "off";
  }
  async function staffPost(body) {
    const ctl = new AbortController();
    const tm = setTimeout(() => ctl.abort(), 10000);
    try {
      const res = await fetch(STAFF_SAVE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: ctl.signal,
      });
      let data = null;
      try { data = await res.json(); } catch (e) { /* non-JSON error page */ }
      return { status: res.status, data: data };
    } finally { clearTimeout(tm); }
  }
  let staffToastTimer = null;
  function staffToast(msg) {
    const el = $("staffToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    if (staffToastTimer) clearTimeout(staffToastTimer);
    staffToastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
  }
  async function staffVerify() {
    if (staffBusy) return;
    const pin = $("staffPinInput").value.trim();
    const msg = $("staffGateMsg");
    if (!pin) { msg.textContent = t("staffPinWrong"); return; }
    staffBusy = true;
    $("staffVerifyBtn").disabled = true;
    try {
      const r = await staffPost({ pin: pin, action: "delete", id: "" });
      const cls = classifyPinResult(r.status, r.data && r.data.error);
      if (cls === "ok") {
        staffPin = pin; staffVerified = true; msg.textContent = "";
        staffToast(t("staffPinOk"));
        renderStaff();
      } else if (cls === "bad") {
        msg.textContent = t("staffPinWrong");
      } else { // server_not_configured / unexpected — saving is off
        staffOffState = true; msg.textContent = "";
        renderStaff();
      }
    } catch (e) {
      staffOffState = true; // unreachable — lists stay viewable, saves off
      renderStaff();
    } finally {
      staffBusy = false;
      const b = $("staffVerifyBtn");
      if (b) b.disabled = false;
    }
  }
  function staffHandleWriteResult(r, entity, okMsg) {
    if (r.data && r.data.ok) {
      staffToast(okMsg);
      refreshLive(entity);
      return true;
    }
    if (r.status === 401) { // PIN stopped working — lock the editor again
      staffVerified = false; staffPin = "";
      renderStaff();
    }
    staffToast(t("staffSaveFail"));
    return false;
  }
  async function staffSaveRow(entity, row, fields, okMsg) {
    const payload = Object.assign({}, fields);
    if (row.sbId) payload.id = row.sbId;
    payload.sort = row.sort || 0;
    const body = { pin: staffPin, entity: entity, action: "upsert" };
    body[entity === "business" ? "business" : "product"] = payload;
    try {
      const r = await staffPost(body);
      return staffHandleWriteResult(r, entity, okMsg || t("staffSavedToast"));
    } catch (e) { staffToast(t("staffSaveFail")); return false; }
  }
  async function staffDeleteRow(entity, row) {
    if (!row.sbId) return;
    if (!window.confirm(t("staffDeleteConfirm")(row.name))) return;
    try {
      const r = await staffPost({ pin: staffPin, entity: entity, action: "delete", id: row.sbId });
      staffHandleWriteResult(r, entity, t("staffDeletedToast"));
    } catch (e) { staffToast(t("staffSaveFail")); }
  }

  /* ---------- v14: staff photo upload ----------
   * Flow: pick a photo → downscale in the browser (canvas, max
   * 900px long edge, JPEG q0.82 — always JPEG, so the stored file
   * stays small and every phone can show it) → base64 → staff-save
   * action "upload_image" (PIN-checked; the service key stays
   * server-side) → the returned public Storage URL is put on the
   * row and the row is auto-saved through the normal upsert, so
   * the photo persists and goes live like any other field. The
   * server caps uploads at ~1.5MB (413 image_too_large). */
  const IMG_MAX_EDGE = 900;
  const IMG_JPEG_QUALITY = 0.82;
  // Pure helpers (unit-tested in node).
  function imgTargetSize(w, h, maxEdge) {
    const m = Math.max(w || 0, h || 0);
    if (!m || m <= maxEdge) return { w: w, h: h };
    const s = maxEdge / m;
    return { w: Math.max(1, Math.round(w * s)), h: Math.max(1, Math.round(h * s)) };
  }
  function b64FromDataUrl(u) {
    const s = String(u == null ? "" : u);
    const i = s.indexOf(",");
    return i < 0 ? "" : s.slice(i + 1);
  }
  function buildUploadBody(pin, kind, slugName, dataUrl) {
    return {
      pin: pin, action: "upload_image",
      kind: kind === "business" ? "business" : "product",
      slug: slugName || "item", ext: "jpg",
      dataBase64: b64FromDataUrl(dataUrl),
    };
  }
  function classifyUploadResult(status, data) {
    if (data && data.ok && data.url) return "ok";
    if (status === 413 || (data && data.error === "image_too_large")) return "too_large";
    if (status === 401) return "bad_pin";
    return "fail";
  }
  function imageFileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          const sz = imgTargetSize(img.naturalWidth || img.width,
            img.naturalHeight || img.height, IMG_MAX_EDGE);
          const cv = document.createElement("canvas");
          cv.width = sz.w; cv.height = sz.h;
          const ctx = cv.getContext("2d");
          ctx.fillStyle = "#ffffff"; // JPEG has no alpha — matte on white
          ctx.fillRect(0, 0, sz.w, sz.h);
          ctx.drawImage(img, 0, 0, sz.w, sz.h);
          URL.revokeObjectURL(url);
          resolve(cv.toDataURL("image/jpeg", IMG_JPEG_QUALITY));
        } catch (e) { URL.revokeObjectURL(url); reject(e); }
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("bad_image")); };
      img.src = url;
    });
  }
  async function staffUploadImage(file, kind, slugName) {
    const dataUrl = await imageFileToDataUrl(file);
    const r = await staffPost(buildUploadBody(staffPin, kind, slugName, dataUrl));
    const cls = classifyUploadResult(r.status, r.data);
    if (cls === "ok") return r.data.url;
    const err = new Error(cls);
    err.code = cls;
    throw err;
  }
  function staffPhotoError(e) {
    if (e && e.code === "too_large") staffToast(t("staffPhotoTooLarge"));
    else if (e && e.code === "bad_pin") { // PIN stopped working — re-lock
      staffVerified = false; staffPin = "";
      staffToast(t("staffPinWrong"));
      renderStaff();
    } else staffToast(t("staffPhotoFail"));
  }
  const STAFF_IMG_PH_SVG = `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`;
  function staffThumbInner(url, name) {
    return validImgUrl(url)
      ? `<img src="${esc(url)}" alt="${esc(name || "")}" loading="lazy" onerror="this.remove()">`
      : `<span class="staff-img-ph">${STAFF_IMG_PH_SVG}</span>`;
  }
  function staffImgHTML(r) {
    const dis = staffCanSave() ? "" : " disabled";
    return `<div class="staff-img">
      <div class="staff-img-thumb" data-imgthumb>${staffThumbInner(r.imageUrl, r.name)}</div>
      <div class="staff-img-btns">
        <label class="btn btn-outline staff-up-btn${staffCanSave() ? "" : " is-disabled"}">${esc(t("staffUploadPhoto"))}<input type="file" accept="image/*" data-imgfile hidden${dis}></label>
        <button class="btn btn-outline" type="button" data-imgremove${dis}>${esc(t("staffRemovePhoto"))}</button>
      </div>
    </div>`;
  }
  // Field collectors shared by Save, photo auto-save and Remove.
  function prodFieldsFrom(rowEl) {
    const f = readRowFields(rowEl);
    return {
      name: f.name, brand: f.brand, type: f.type,
      price: numOrNull(f.price), oldPrice: numOrNull(f.oldPrice),
      note: f.note, active: !!f.active, imageUrl: rowEl.dataset.imgurl || "",
    };
  }
  function bizFieldsFrom(rowEl) {
    const f = readRowFields(rowEl);
    return {
      name: f.name, cat: f.cat, phone: f.phone, area: f.area,
      featured: !!f.featured, active: !!f.active,
      imageUrl: rowEl.dataset.imgurl || "",
    };
  }
  let staffUploadBusy = false;
  async function staffPhotoPicked(entity, rowEl, row, file) {
    if (!file || staffUploadBusy) return;
    const nameInput = rowEl.querySelector('[data-f="name"]');
    const slugName = (nameInput && nameInput.value.trim()) || row.name || "";
    if (!slugName) { staffToast(t("staffPhotoNameFirst")); return; }
    staffUploadBusy = true;
    staffToast(t("staffPhotoUploading"));
    try {
      const url = await staffUploadImage(file, entity, slugName);
      rowEl.dataset.imgurl = url;
      const thumb = rowEl.querySelector("[data-imgthumb]");
      if (thumb) thumb.innerHTML = staffThumbInner(url, slugName);
      // Persist immediately through the row's normal upsert.
      const fields = entity === "business" ? bizFieldsFrom(rowEl) : prodFieldsFrom(rowEl);
      if (!fields.name) { staffToast(t("staffNameRequired")); return; }
      await staffSaveRow(entity, row, fields, t("staffPhotoSaved"));
    } catch (e) { staffPhotoError(e); }
    finally { staffUploadBusy = false; }
  }
  async function staffPhotoRemove(entity, rowEl, row) {
    rowEl.dataset.imgurl = "";
    const thumb = rowEl.querySelector("[data-imgthumb]");
    if (thumb) thumb.innerHTML = staffThumbInner("", row.name);
    const fields = entity === "business" ? bizFieldsFrom(rowEl) : prodFieldsFrom(rowEl);
    if (!fields.name) { staffToast(t("staffNameRequired")); return; }
    await staffSaveRow(entity, row, fields);
  }
  /* Add-form photos: uploaded first (the row doesn't exist yet);
   * the URL is kept here and attached when staff tap Add. */
  const staffAddImgUrl = { product: "", business: "" };
  function setAddThumb(kind, url, name) {
    const host = $(kind === "business" ? "sbImgThumb" : "spImgThumb");
    if (host) host.innerHTML = staffThumbInner(url, name);
  }
  async function staffAddPhotoPicked(kind, file) {
    if (!file || staffUploadBusy) return;
    const name = $(kind === "business" ? "sbName" : "spName").value.trim();
    if (!name) {
      staffToast(t("staffPhotoNameFirst"));
      $(kind === "business" ? "sbName" : "spName").focus();
      return;
    }
    staffUploadBusy = true;
    staffToast(t("staffPhotoUploading"));
    try {
      const url = await staffUploadImage(file, kind, name);
      staffAddImgUrl[kind] = url;
      setAddThumb(kind, url, name);
      staffToast(t("staffPhotoSaved"));
    } catch (e) { staffPhotoError(e); }
    finally { staffUploadBusy = false; }
  }

  /* Editor rows: the MERGED lists, plus tombstoned table rows (so a
   * hidden item can be switched back on). Local-only rows have no
   * sbId — saving one creates its table row; it can't be deleted
   * until it has one. */
  let staffProdRowsCache = [];
  let staffBizRowsCache = [];
  function staffProductRows() {
    const out = D.catalog.map((p, i) => ({
      sbId: p._sbId || null, name: p.name, brand: p.brand || "", type: p.type || "phone",
      price: p.price, oldPrice: p.oldPrice, note: p.noteEn || "",
      imageUrl: p.imageUrl || "",
      active: true, sort: p._sbSort != null ? p._sbSort : i,
    }));
    const seen = new Set(out.map((r) => r.name.toLowerCase()));
    for (const r of liveProducts || []) {
      if (r.active === false && !seen.has(String(r.name || "").toLowerCase())) {
        out.push({
          sbId: r.id, name: r.name, brand: r.brand || "", type: r.type || "phone",
          price: r.price, oldPrice: r.old_price, note: r.note || "",
          imageUrl: r.image_url || "",
          active: false, sort: r.sort || 0,
        });
      }
    }
    return out;
  }
  function staffBusinessRows() {
    const out = (D.businesses || []).map((b, i) => ({
      sbId: b._sbId || null, name: b.name, cat: b.cat || "food",
      phone: b.phone || "", area: b.area || "", featured: !!b.featured,
      imageUrl: b.imageUrl || "",
      active: true, sort: b._sbSort != null ? b._sbSort : i,
    }));
    const seen = new Set(out.map((r) => r.name.toLowerCase()));
    for (const r of liveBusinesses || []) {
      if (r.active === false && !seen.has(String(r.name || "").toLowerCase())) {
        out.push({
          sbId: r.id, name: r.name, cat: r.cat || "food",
          phone: r.phone || "", area: r.area || "", featured: r.featured === true,
          imageUrl: r.image_url || "",
          active: false, sort: r.sort || 0,
        });
      }
    }
    return out;
  }

  function staffField(label, inner) {
    return `<label class="staff-f"><span>${esc(label)}</span>${inner}</label>`;
  }
  function staffTextInput(f, val, mode) {
    return `<input type="${mode || "text"}" data-f="${f}" value="${esc(val == null ? "" : val)}">`;
  }
  function staffCheck(f, on, label) {
    return `<label class="staff-check"><input type="checkbox" data-f="${f}"${on ? " checked" : ""}> ${esc(label)}</label>`;
  }
  function staffProdRowHTML(r, i) {
    const dis = staffCanSave() ? "" : " disabled";
    const typeOpts = STAFF_TYPES.map((ty) =>
      `<option value="${ty}"${r.type === ty ? " selected" : ""}>${esc(t(staffTypeKey(ty)))}</option>`).join("");
    return `<div class="card staff-row" data-prow="${i}" data-imgurl="${esc(r.imageUrl || "")}">
      ${staffImgHTML(r)}
      ${staffField(t("staffName"), staffTextInput("name", r.name))}
      <div class="staff-2col">
        ${staffField(t("staffBrand"), staffTextInput("brand", r.brand))}
        ${staffField(t("staffType"), `<select data-f="type">${typeOpts}</select>`)}
      </div>
      <div class="staff-2col">
        ${staffField(t("staffPrice"), staffTextInput("price", r.price, "number"))}
        ${staffField(t("staffOldPrice"), staffTextInput("oldPrice", r.oldPrice, "number"))}
      </div>
      ${staffField(t("staffNote"), staffTextInput("note", r.note))}
      ${staffCheck("active", r.active, t("staffActive"))}
      <div class="staff-row-btns">
        <button class="btn btn-primary" type="button" data-act="save"${dis}>${esc(t("staffSaveBtn"))}</button>
        <button class="btn btn-outline" type="button" data-act="del"${dis || !r.sbId ? " disabled" : ""}>${esc(t("staffDeleteBtn"))}</button>
      </div>
    </div>`;
  }
  function staffBizRowHTML(r, i) {
    const dis = staffCanSave() ? "" : " disabled";
    const catOpts = BIZ_CAT_ORDER.map((c) =>
      `<option value="${c}"${r.cat === c ? " selected" : ""}>${esc(bizCatLabel(c))}</option>`).join("");
    return `<div class="card staff-row" data-brow="${i}" data-imgurl="${esc(r.imageUrl || "")}">
      ${staffImgHTML(r)}
      ${staffField(t("staffName"), staffTextInput("name", r.name))}
      <div class="staff-2col">
        ${staffField(t("staffCat"), `<select data-f="cat">${catOpts}</select>`)}
        ${staffField(t("staffPhone"), staffTextInput("phone", r.phone, "tel"))}
      </div>
      ${staffField(t("staffArea"), staffTextInput("area", r.area))}
      <div class="staff-checks">
        ${staffCheck("featured", r.featured, t("staffFeatured"))}
        ${staffCheck("active", r.active, t("staffActive"))}
      </div>
      <div class="staff-row-btns">
        <button class="btn btn-primary" type="button" data-act="save"${dis}>${esc(t("staffSaveBtn"))}</button>
        <button class="btn btn-outline" type="button" data-act="del"${dis || !r.sbId ? " disabled" : ""}>${esc(t("staffDeleteBtn"))}</button>
      </div>
    </div>`;
  }
  function renderStaffProducts() {
    staffProdRowsCache = staffProductRows();
    $("staffProdList").innerHTML = staffProdRowsCache.length
      ? staffProdRowsCache.map(staffProdRowHTML).join("")
      : `<p class="muted">${esc(t("staffEmpty"))}</p>`;
  }
  function renderStaffBusinesses() {
    // Grouped by category, in the directory's category order.
    staffBizRowsCache = staffBusinessRows();
    const order = (r) => {
      const ix = BIZ_CAT_ORDER.indexOf(r.cat);
      return ix < 0 ? BIZ_CAT_ORDER.length : ix;
    };
    const idxs = staffBizRowsCache.map((r, i) => i)
      .sort((a, b) => order(staffBizRowsCache[a]) - order(staffBizRowsCache[b]));
    let lastCat = null;
    let html = "";
    for (const i of idxs) {
      const r = staffBizRowsCache[i];
      if (r.cat !== lastCat) {
        lastCat = r.cat;
        html += `<h3 class="staff-cat-h">${esc(bizCatLabel(r.cat))}</h3>`;
      }
      html += staffBizRowHTML(r, i);
    }
    $("staffBizList").innerHTML = html || `<p class="muted">${esc(t("staffEmpty"))}</p>`;
  }
  let staffAddLang = null;
  function renderStaffAddForms() {
    if (staffAddLang !== lang) {
      staffAddLang = lang;
      $("spType").innerHTML = STAFF_TYPES.map((ty) =>
        `<option value="${ty}">${esc(t(staffTypeKey(ty)))}</option>`).join("");
      $("sbCat").innerHTML = BIZ_CAT_ORDER.map((c) =>
        `<option value="${c}">${esc(bizCatLabel(c))}</option>`).join("");
    }
    const dis = !staffCanSave();
    $("staffProdAddBtn").disabled = dis;
    $("staffBizAddBtn").disabled = dis;
    // v14: the add-form photo controls follow the same gating.
    $("spImgFile").disabled = dis;
    $("sbImgFile").disabled = dis;
    $("spImgRemove").disabled = dis;
    $("sbImgRemove").disabled = dis;
    $("spImgLabel").classList.toggle("is-disabled", dis);
    $("sbImgLabel").classList.toggle("is-disabled", dis);
  }
  function renderStaffWa() {
    $("staffWaPrice").href = waLink(t("staffWaPriceMsg"));
    $("staffWaNew").href = waLink(t("staffWaNewMsg"));
    $("staffWaRemove").href = waLink(t("staffWaRemoveMsg"));
  }
  function renderStaff() {
    if (!$("staffGate")) return;
    $("staffOff").classList.toggle("hidden", !staffOffState);
    $("staffGate").classList.toggle("hidden", staffOffState || staffVerified);
    renderStaffWa();
    renderStaffProducts();
    renderStaffBusinesses();
    renderStaffAddForms();
  }
  function readRowFields(rowEl) {
    const out = {};
    rowEl.querySelectorAll("[data-f]").forEach((el) => {
      out[el.dataset.f] = el.type === "checkbox" ? el.checked : el.value.trim();
    });
    return out;
  }
  $("staffLink").addEventListener("click", () => switchTab("staff"));
  $("staffVerifyBtn").addEventListener("click", staffVerify);
  $("staffPinInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); staffVerify(); }
  });
  $("staffProdList").addEventListener("click", (e) => {
    const rm = e.target.closest("[data-imgremove]");
    if (rm && !rm.disabled) {
      const rowEl = rm.closest("[data-prow]");
      const row = staffProdRowsCache[Number(rowEl.dataset.prow)];
      if (row) staffPhotoRemove("product", rowEl, row);
      return;
    }
    const btn = e.target.closest("[data-act]");
    if (!btn || btn.disabled) return;
    const rowEl = btn.closest("[data-prow]");
    const row = staffProdRowsCache[Number(rowEl.dataset.prow)];
    if (!row) return;
    if (btn.dataset.act === "del") { staffDeleteRow("product", row); return; }
    const f = prodFieldsFrom(rowEl);
    if (!f.name) { staffToast(t("staffNameRequired")); return; }
    staffSaveRow("product", row, f);
  });
  $("staffProdList").addEventListener("change", (e) => {
    const inp = e.target.closest("[data-imgfile]");
    if (!inp) return;
    const file = inp.files && inp.files[0];
    inp.value = "";
    if (!file) return;
    const rowEl = inp.closest("[data-prow]");
    const row = staffProdRowsCache[Number(rowEl.dataset.prow)];
    if (row) staffPhotoPicked("product", rowEl, row, file);
  });
  $("staffBizList").addEventListener("click", (e) => {
    const rm = e.target.closest("[data-imgremove]");
    if (rm && !rm.disabled) {
      const rowEl = rm.closest("[data-brow]");
      const row = staffBizRowsCache[Number(rowEl.dataset.brow)];
      if (row) staffPhotoRemove("business", rowEl, row);
      return;
    }
    const btn = e.target.closest("[data-act]");
    if (!btn || btn.disabled) return;
    const rowEl = btn.closest("[data-brow]");
    const row = staffBizRowsCache[Number(rowEl.dataset.brow)];
    if (!row) return;
    if (btn.dataset.act === "del") { staffDeleteRow("business", row); return; }
    const f = bizFieldsFrom(rowEl);
    if (!f.name) { staffToast(t("staffNameRequired")); return; }
    staffSaveRow("business", row, f);
  });
  $("staffBizList").addEventListener("change", (e) => {
    const inp = e.target.closest("[data-imgfile]");
    if (!inp) return;
    const file = inp.files && inp.files[0];
    inp.value = "";
    if (!file) return;
    const rowEl = inp.closest("[data-brow]");
    const row = staffBizRowsCache[Number(rowEl.dataset.brow)];
    if (row) staffPhotoPicked("business", rowEl, row, file);
  });
  $("staffProdAddBtn").addEventListener("click", () => {
    const name = $("spName").value.trim();
    if (!name) { staffToast(t("staffNameRequired")); return; }
    staffSaveRow("product", { sbId: null, sort: staffProdRowsCache.length }, {
      name: name, brand: $("spBrand").value.trim(), type: $("spType").value,
      price: numOrNull($("spPrice").value), oldPrice: numOrNull($("spOld").value),
      note: $("spNote").value.trim(), active: $("spActive").checked,
      imageUrl: staffAddImgUrl.product,
    }).then((ok) => {
      if (ok) {
        $("spName").value = ""; $("spBrand").value = ""; $("spPrice").value = ""; $("spOld").value = ""; $("spNote").value = "";
        staffAddImgUrl.product = ""; setAddThumb("product", "", "");
      }
    });
  });
  $("staffBizAddBtn").addEventListener("click", () => {
    const name = $("sbName").value.trim();
    if (!name) { staffToast(t("staffNameRequired")); return; }
    staffSaveRow("business", { sbId: null, sort: staffBizRowsCache.length }, {
      name: name, cat: $("sbCat").value, phone: $("sbPhone").value.trim(),
      area: $("sbArea").value.trim(), featured: $("sbFeatured").checked,
      active: $("sbActive").checked,
      imageUrl: staffAddImgUrl.business,
    }).then((ok) => {
      if (ok) {
        $("sbName").value = ""; $("sbPhone").value = ""; $("sbArea").value = "";
        staffAddImgUrl.business = ""; setAddThumb("business", "", "");
      }
    });
  });
  $("spImgFile").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (file) staffAddPhotoPicked("product", file);
  });
  $("sbImgFile").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (file) staffAddPhotoPicked("business", file);
  });
  $("spImgRemove").addEventListener("click", () => {
    staffAddImgUrl.product = ""; setAddThumb("product", "", "");
  });
  $("sbImgRemove").addEventListener("click", () => {
    staffAddImgUrl.business = ""; setAddThumb("business", "", "");
  });

  /* ================= Language apply / toggle ================= */
  function renderDate() {
    // v6: the header date follows the SELECTED language (the v3 rule
    // "always Telugu" is removed). EN: "Thu, 31 Dec 2026"; TE: Telugu.
    try {
      $("todayLine").textContent = lang === "te"
        ? new Intl.DateTimeFormat("te-IN", { weekday: "long", day: "numeric", month: "long" }).format(new Date())
        : new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(new Date());
    } catch (e) { $("todayLine").textContent = new Date().toDateString(); }
  }
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    $("townName").textContent = lang === "te" ? SHOP.townTe : SHOP.town;
    $("trustAddr").textContent = lang === "te" ? SHOP.addressTe : SHOP.addressEn;
    $("installBtn").textContent = t("install");
    $("askInput").placeholder = t("askPlaceholder");
    $("searchInput").placeholder = t("searchPlaceholder");
    $("bizSearchInput").placeholder = t("bizSearchPh");
    $("phoneInput").placeholder = t("phonePlaceholder");
    $("otpInput").placeholder = t("otpPlaceholder");
    $("staffPinInput").placeholder = t("staffPinPh");
    $("langTe").classList.toggle("active", lang === "te");
    $("langEn").classList.toggle("active", lang === "en");
    $("waShopBtn").href = waLink(t("waShopMsg"));
    refreshInstallUI();
    renderDate(); refreshUserUI(); renderOffers(); renderWeather(); renderPanchangam(); renderChips(); resetChat(); syncNewsToggle(); renderNewsState(); renderBiz();
    renderCatBar(); renderBus(); renderMovies(); renderStaff();
    loadPanchangam(); // fetch in the newly selected language if not cached
  }
  function setLang(l) {
    if (l === lang) return;
    lang = l; localStorage.setItem("ht_lang", l); applyLang();
  }
  $("langTe").addEventListener("click", () => setLang("te"));
  $("langEn").addEventListener("click", () => setLang("en"));

  /* ================= PWA install helper (v8.2) =================
   * Reality check: scanning the shop QR (or opening the link) only
   * OPENS this website — no phone auto-installs a PWA. Android Chrome
   * can offer a real install via beforeinstallprompt; iPhone Safari
   * has no install API at all, so the card shows the 3 manual steps
   * (Share → Add to Home Screen → Add) with no fake button. Desktop
   * browsers get no card. The decision is a pure function of
   * (userAgent, standalone, hasPrompt) so it can be unit-tested in
   * node with simulated user agents — see decideInstallCard. */
  function decideInstallCard(ua, isStandalone, hasPrompt) {
    if (isStandalone) return "installed";
    ua = ua || "";
    if (hasPrompt && /Android/i.test(ua)) return "android";
    if (/iPhone|iPad|iPod/i.test(ua) && /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS/i.test(ua)) return "ios";
    return "none";
  }
  const INSTALL_HIDE_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
  let deferredPrompt = null;
  let installSessionHide = false; // × pressed this session
  let installForceShow = false;   // trust-strip button re-opened the card
  const isStandalone = () =>
    (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
    window.navigator.standalone === true;
  function installDismissedLong() {
    try {
      const until = parseInt(localStorage.getItem("ht_install_hide_until") || "0", 10);
      return Date.now() < until;
    } catch (e) { return false; } // storage blocked — treat as not dismissed
  }
  function installRememberDismissal() {
    try { localStorage.setItem("ht_install_hide_until", String(Date.now() + INSTALL_HIDE_MS)); }
    catch (e) { /* storage blocked — the session hide still applies */ }
  }
  function refreshInstallUI() {
    const state = decideInstallCard(navigator.userAgent, isStandalone(), !!deferredPrompt);
    // Trust-strip re-entry point: visible whenever the app is NOT installed.
    $("installStripBtn").classList.toggle("hidden", state === "installed");
    let show = state === "android" || state === "ios";
    if (state === "installed") show = false;
    if (installSessionHide && !installForceShow) show = false;
    if (installDismissedLong() && !installForceShow) show = false;
    $("installCard").classList.toggle("hidden", !show);
    $("installBtn").classList.toggle("hidden", state !== "android");
    $("installIosSteps").classList.toggle("hidden", state !== "ios");
  }
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault(); deferredPrompt = e; refreshInstallUI();
  });
  window.addEventListener("appinstalled", () => {
    deferredPrompt = null; installForceShow = false; installSessionHide = true;
    installRememberDismissal(); refreshInstallUI();
  });
  async function runInstallPrompt() {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    try { await deferredPrompt.userChoice; } catch (e) { /* prompt closed */ }
    deferredPrompt = null; refreshInstallUI();
  }
  $("installBtn").addEventListener("click", runInstallPrompt);
  $("installClose").addEventListener("click", () => {
    installSessionHide = true; installForceShow = false;
    installRememberDismissal(); refreshInstallUI();
  });
  $("installStripBtn").addEventListener("click", async () => {
    if (deferredPrompt) { await runInstallPrompt(); return; }
    // iPhone (or Android with no captured prompt): re-show the card with
    // the manual steps — even if it was dismissed earlier — and scroll to it.
    installForceShow = true; installSessionHide = false; refreshInstallUI();
    $("installCard").scrollIntoView({ behavior: "smooth", block: "center" });
  });
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

  /* ================= Go ================= */
  applyLang();
  loadWeather();
  loadPanchangam();
  loadLiveData(); // v13: merge Supabase products/businesses over data.js
  // News loads when the News tab is first opened (see switchTab) — not at startup.
})();
