# Hello Teja! — Locked Spec (29 Dec 2026)

Shop: Teja Mobiles and Electronics, Chodavaram (Anakapalli district, AP)
Business / WhatsApp number: +91 98857 77106

## Platform — LOCKED
- PWA only. One codebase, instant updates, no Play Store / App Store build to maintain.
- Distribution: QR in shop + on bills (VoxBill), WhatsApp link from shop number, link (domain TBD).
- iPhone: Safari → Add to Home Screen. Android: install prompt.
- Later option (no rebuild): wrap PWA as TWA for Play Store if needed. Apple App Store would need a separate native build and is NOT planned.

## Identity — LOCKED
- Name: Hello Teja!
- Icon / branding: Sri Swayambhu Karya Siddhi Vinayaka idol, Chodavaram — dark rounded swayambhu stone idol, marigold garlands, tilak, carved stone arch with lion/kirtimukha face on top. NOT generic Ganesha, NOT gopuram.
- Design: local Chodavaram/Andhra aesthetic pictures, marigold, local family/shop.
- Languages: Telugu first, English second. Voice + text.

## Login — LOCKED
- Phone number only, OTP.
- Provider: MSG91 — WhatsApp OTP first (~Rs 0.115), SMS OTP fallback (~Rs 0.25). NO Firebase.
- Browse without login; login only for Reserve / price-drop alert / repair booking.
- Long session: login once, repeat opens cost Rs 0.
- Setup needed: MSG91 account in shop name, DLT registration (entity/header/template), WhatsApp Business on +91 98857 77106, first recharge Rs 1,250 / 5,000 OTP pack.

## Home page — LOCKED order
1. Greeting + Vinayaka icon
2. Today in Chodavaram: Weather + Telugu Panchangam card
3. Today's Offers
4. Ask Teja (AI Q&A)
5. Chodavaram Telugu News

## Features
- AI Q&A for mobiles & electronics (Telugu + English, voice + text), comparisons, budget recommendations. Prices/stock ONLY from real shop catalog (VoxBill catalog) — AI must not invent prices; fallback = "staff will confirm" + lead to shop WhatsApp.
- Offers: staff post in Telugu in ~1 min; categories mobiles/TV/appliances/accessories; Reserve/Enquire button.
- Notifications: push (Android) + WhatsApp for important alerts (price drop on a product the customer asked about, back-in-stock, new offer, festival sale, repair ready, warranty expiry). Max 2-3/week, category opt-in.
- Repair: estimate, booking, status.
- News: Google News RSS (Chodavaram / Anakapalli, Telugu, when:7d) + publisher RSS (Sakshi, ABP Desam, NTV, V6) filtered locally; headline + thumbnail + source only, tap opens original. Plus staff-posted local news (temple events, power cuts, notices). Backend refresh 30 min, dedupe, cache in Supabase.
- Weather: Open-Meteo for Chodavaram (17.832, 82.935), verified live 29 Dec 2026. Free tier is non-commercial — switch to paid/other source if scale requires.
- Panchangam: free Telugu panchangam API (tithi, nakshatra, yoga, karana, Rahu Kalam, Yamagandam, Varjyam, sunrise/sunset, festival), fetched once daily and cached; verify timings against a printed Telugu calendar before launch.

## Admin (staff, Telugu, simple)
Post offer, post local news, view leads/reservations, update price/stock (or sync from VoxBill).

## Assets generated 29 Dec 2026
Images in ~/workspace/imagine_media/ — splash, login, AI chat, offers, home-with-news/weather/panchangam, Vinayaka icon + cute mascot versions based on the user-supplied idol screenshot (~/workspace/user/files/CAE48597-...jpg).
