# Hello Teja! — PWA v15.1 (local demo build)

## v15.1 — 3D colour category icons in the Home grid (2 Jan 2027)
**Presentation only — destinations and wiring unchanged.** The
owner supplied a screenshot of colourful 3D-style category icons
("use the color images like this or even better") and it was
sliced into 8 round icons (`assets/cat-shop.png`, `cat-offers`,
`cat-ask`, `cat-news`, `cat-directory`, `cat-bus`, `cat-movies`,
`cat-emergency` — each 200×200, the icon already inside its
pastel disc on white corners). The Home grid (`renderCatGrid`)
now shows each image as a circle (`.cat-img`, 64px,
`border-radius:50%` + `object-fit:cover`, so the white corners
crop away) instead of the v15 SVG glyph in a pastel CSS circle;
the v15 `.cat-circle`/`.cc-*` styles and the `CAT_ICONS` SVG
map are gone. Active state unchanged: orange ring around the
image + dark-orange label. Grid labels follow the owner's
screenshot for two entries — **Shop** (షాపు) and **Directory**
(డైరెక్టరీ), via new i18n keys `catGridShop`/`catGridBiz` —
while the other six reuse the existing labels; the slim chip
bar on other views keeps **Today / Businesses** (split via
`CAT_GRID_LABEL_KEYS`, grid-only). The 8 PNGs join the service
worker shell list. Footer label reads "Hello Teja! v15.1";
cache bumped to `hello-teja-v15.1`.

## v15 — Grab-style restyle in the mascot's orange (2 Jan 2027)
**Skin only — no behaviour changes.** The owner approved the
**Grab super-app layout** from the reference mock, then changed
the colour from Grab green to **the mascot logo's orange**. This
supersedes the v8 Royal Sea Blue skin (kept below as history);
the v14.1 mascot icon stays.

**Layout (Grab pattern)**: solid brand header band → **search
card overlapping the header's bottom edge** (white card, 14px
radius, soft shadow, negative bottom margin; it still submits to
Ask Teja exactly as before) → **round icon grid** for the 8
categories → soft-grey body (`#F7F7F5`), **white cards, 16px
radius, one soft warm shadow, no card borders**. The header now
carries the **mascot** (`assets/icon-192.png`) as a round avatar;
the **real idol stays on Home** as a clean white card (photo +
name, new i18n keys `idolName`/`idolSub`) under the grid.

**Category navigation**: the grid (`#catGrid` in Home,
`renderCatGrid` in app.js) renders the same `CAT_CATS` entries
with the same `CAT_VIEWS` wiring, `goCat()` handler and active
state as the header chip bar — pastel circles (warm family:
amber / orange / rose / gold / terracotta / pink / red; active =
orange ring). The slim chip bar remains in the header for all
other views and is hidden on Home, where the grid takes its
role. To let the search card overlap, the slim bar moved above
it inside the header; the scrolled-header height is unchanged
in effect, so `--anchor-offset` stays 180px (derivation updated
in styles.css).

**Colour tokens**: header gradient `#FF9E2C → #F07013` (the
logo's sampled background is `#F07013`); `--brand #F07013`,
`--brand-dark #C2570A` (buttons' active state, text accents,
prices), `--brand-tint #FFF1E2`, ink `#1C1C1E`, muted `#6B7280`.
Primary buttons, active states and icon accents are orange;
the SVG product/weather art palette in app.js was swapped to
the same warm family (presentation strings only). Bottom nav:
white, active tab = orange icon on a tint pill + orange label
(Ask keeps its filled circle). **WhatsApp buttons stay WhatsApp
green — the only green left.** Manifest `theme_color` is now
`#F07013`. Staff view keeps the same fonts/buttons in the new
tokens (plainer, but no clash).

Verified: `node --check` (app.js / data.js / sw.js); i18n
parity **238 te = 238 en** (2 new idol keys in both); a node
extraction smoke test (**107/107**) over the real functions —
all 8 `CAT_CATS` resolve through `CAT_VIEWS` to real views,
grid + slim bar render 8 entries with correct labels in both
languages, the slim bar hides on Home and returns off Home,
grid/bar clicks route through `goCat` (Bus → bus, Emergency →
biz + active chip, Movies → movies), all views and the staff
markup intact, `$()` ID parity (only the 5 known
runtime-generated IDs are non-static, same as v14); local
server returned HTTP 200 for every app file. Footer label
reads "Hello Teja! v15"; service-worker cache bumped to
`hello-teja-v15`. **Not visually verified** — there is no
headless screenshot tool on this machine; the first visual
check is opening v15 on a phone (header overlap, grid and
Telugu label fit at ~360–480px widths).

## v14 — Staff photo uploads for products & businesses (2 Jan 2027)
Staff can now put a **real photo** on any product or business, from
the same Staff page — no other tool needed.

**Storage & flow**: photos live in the public Supabase Storage
bucket **`images`** (public read; the URL shape is
`https://cpxzhvdcacrllmnnhcbd.supabase.co/storage/v1/object/public/images/<kind>/<slug>-<stamp>.jpg`).
Uploads go **only** through staff-save **v3**
(`backend/supabase/functions/staff-save/index.ts`): `POST {pin,
action: "upload_image", kind: "product"|"business", slug: <item
name>, ext: "jpg", dataBase64}` → `{ok: true, url}` or `{error}`
(**413 `image_too_large`** above ~1.5MB). The function writes with
the service-role key — the app never touches Storage directly.
Both tables gained an **`image_url`** column, and upsert payloads
now accept `imageUrl` on the product/business object, so the URL
persists through the row's normal save.

**Client-side sizing**: on pick, the photo is downscaled in the
browser (canvas, **max 900px on the long edge, JPEG quality
0.82** — always JPEG, so files stay small and every phone can
display them) and sent as base64. A normal phone photo lands far
under the server cap; the 413 path still exists and shows a clear
"photo too large" message (wrong PIN and network failures get
their own bilingual messages).

**Editor**: every product/business row — and both Add-new forms —
has a photo block: current thumbnail (or a camera placeholder),
**Upload photo** (file picker, `accept="image/*"`) and **Remove**.
Uploading sets the row's photo and **auto-saves the row** through
the normal upsert ("Photo saved ✓"); Remove clears it and saves
the same way. Add forms upload first using the entered name as the
slug (a name is required first — the control says so) and attach
the URL when staff tap Add. Controls follow the usual gating:
disabled until the PIN verifies / when the backend is off.

**Merge & display**: the v13 merge now also carries the table's
`image_url` → `imageUrl` (a present column wins — `""` clears a
data.js photo; an absent column leaves data.js untouched;
appended rows carry it too). Wherever a product shows its SVG
illustration (offer cards, the featured banner) or a business
appears in the directory (rows, and the featured business card as
a photo strip), a valid http(s) `imageUrl` is rendered as a photo
layered **over** the existing illustration inside the same
fixed-size tile: `object-fit: cover`, `loading="lazy"`, no layout
shift, and `onerror` removes the `<img>` so the illustration
underneath shows — never a broken-image icon. Items without a
photo look exactly as they did in v13.

Verified: `node --check`; i18n parity 236 te = 236 en (8 new photo
keys); a node extraction smoke test (59/59) over the real
functions — `validImgUrl` accept/reject cases, photo rendering in
offer card / featured slide / business row (and clean fallback
for empty or invalid URLs), merge carrying/clearing/preserving
`imageUrl` for both entities plus tombstones, the pure upload
helpers (`imgTargetSize`, `b64FromDataUrl`, `buildUploadBody`
contract shape, `classifyUploadResult` ok/too_large/bad_pin/fail),
`staffUploadImage` against a stub post + stubbed resize (payload
captured and checked; 413→too_large, 401→bad_pin), and the staff
editor rendering photo controls for both entities (thumb,
`data-imgurl`, disabled state when saves are off). Footer label
reads "Hello Teja! v14"; service-worker cache bumped to
`hello-teja-v14`.

## v13 — Staff data routes: sheet importer, in-app Staff admin (products + businesses), WhatsApp updates (1 Jan 2027)
Shop staff can now keep prices, products and the business directory
current **three ways**, and the app reads live data from Supabase:

**Backend contract** (Supabase project `cpxzhvdcacrllmnnhcbd`):
tables `products` (id uuid, name, brand, type, price, old_price,
note, active, sort, updated_at) and `businesses` (id uuid, name,
cat, phone, area, featured, active, sort, updated_at), both with
public anon SELECT. `app.js` embeds the project's **anon public
key** (read-only by RLS — safe in the client). All writes go
through the **staff-save** Edge Function (v2): `POST {pin,
entity: "product"|"business", action: "upsert"|"delete", product:
{…} | business: {…}, id}` — upsert takes the row `id` inside the
product/business object, delete takes a top-level `id`; responses
are `{ok: true, item}` or `{error}`. The staff PIN and the
service-role key are Supabase secrets, never in the app.

**Read path = MERGE, never replace.** data.js catalog items are
richer than the table (camera, cameraScore, batteryMah,
gamingScore, tags, noteTe/noteEn), so on boot the app fetches both
tables (anon key, `order=sort.asc`, no active filter — see below)
and merges them over data.js by case-insensitive name:
matched rows override only the fields the table owns (products:
price / oldPrice / note→noteEn, noteTe untouched; businesses:
cat / phone / area / featured); a row with `active=false` hides
its data.js twin (**tombstone** — that is how staff take something
off the app, and why the read is unfiltered: the editor also needs
inactive rows to list and re-activate them; if the SELECT policy
only exposes active rows the merge simply degrades); unmatched
rows append (products get defaults — earbuds/charger normalise to
accessory + audio/charging tags, empty tags otherwise, null
scores, note→noteEn); data.js entries with no table row stay
visible; an **empty table or any fetch failure leaves data.js
exactly as-is**. Offers keep working because matched products keep
their data.js `id`. The 3 emergency locals are NOT businesses —
`emergencyLocal` stays data.js-only.

**Route 1 — price sheet importer** (`staff/import-prices.mjs`,
offline tooling): `node staff/import-prices.mjs <sheet.csv>
[path/to/data.js]` (data.js defaults to `app/data.js`). Reads the
staff sheet (same columns as `staff/teja-price-list-template.csv`;
row 1 header always skipped; rows with an empty name or a
non-numeric price are skipped with reasons), merges by
case-insensitive name — price replaced, oldPrice replaced when the
sheet has one, note → noteEn (or noteTe when the note is Telugu) —
appends new products with slug ids and the same type mapping as
the app, writes `data.js.bak` first, and prints an updated/added/
skipped summary. Edits are surgical, so data.js comments and
formatting survive.

**Route 2 — Staff admin page**: a small "Staff · సిబ్బంది" link in
the Home footer (footer only — no tab, no category chip) opens the
Staff view. PIN gate: the PIN is kept **in memory only** (reload =
asked again, nothing persisted). Verify uses staff-save's own
ordering — a delete with an empty id returns 401 `bad_pin` for a
wrong PIN and 400 `missing_id` for the right one. Under it, two
editors over the **merged** lists (tombstoned rows included, so
they can be re-activated): **Products** (name, brand, type select
phone/tv/earbuds/charger/accessory, price, old price, note, active
toggle, per-row Save/Delete with confirm, Add-new form) and
**Businesses** (category-grouped; name, category select from the
existing directory keys, phone, area, featured + active toggles,
Save/Delete, Add-new form). A successful save refreshes that table
and re-renders the app in place — "Saved ✓ — live in the app".
If the anon key were empty or staff-save unreachable, the view
shows "Staff saving is not switched on yet" and disables saves
(lists stay viewable).

**Route 3 — WhatsApp updates**: the Staff view carries a card with
three prefilled buttons (Price change / New product / Remove
product) to `wa.me/919885777106` with Telugu-first templates
(e.g. "ధర మార్పు: వస్తువు ___, కొత్త ధర ₹___"). Staff-facing
instructions for all three routes: `staff/STAFF-GUIDE.md`
(Telugu first, English below).

Verified: `node --check`; i18n parity 228 te = 228 en (all HTML
`data-i18n` keys resolve); a node VM smoke test with stub fetch —
merge overrides price/oldPrice/noteEn while keeping camera/id,
tombstones hide, unmatched rows append (earbuds→accessory+audio),
staff lists render merged + tombstoned rows with saves disabled
pre-PIN, WhatsApp links well-formed; fetch failure and empty
tables leave data.js untouched; `classifyPinResult` unit checks
(401→bad, 400 missing_id→ok, 500→off). Importer tested on a copy
of data.js (1 updated, 1 added, 1 skipped, backup written, real
data.js untouched). Footer label reads "Hello Teja! v13";
service-worker cache bumped to `hello-teja-v13`.

## v12 — Category selector bar + Bus Timings + Movies (1 Jan 2027)
The owner's navigation model, made literal: **a list of categories;
tapping one shows the corresponding data.** A horizontally
scrollable **category bar** now sits inside the sticky header (below
the search row, single line — it can never wrap over header text)
with chips in this order: **Today · Offers · Ask Teja · News ·
Businesses · Bus Timings · Movies · Emergency**. Today/Offers/Ask/
News/Businesses open the existing views; Emergency opens Businesses
scrolled to the emergency card; Bus Timings and Movies open two new
views. The active chip stays in sync however the user navigates
(bottom nav included; Bus/Movies also have entry cards inside the
Businesses view). Bottom nav remains 5 tabs.

**Bus Timings** — destination chips (Visakhapatnam, Anakapalli,
Vijayawada, Narsipatnam, Madugula, Elamanchili, Pendurthi) + one
route card: first/last bus, service frequency, main departure
chips, per-route source, an "indicative — festival days may differ"
note and a button to the official APSRTC site
(`https://apsrtc.ap.gov.in`, verified live). Data approach, in
`D.busRoutes` in data.js: researched 1 Jan 2027 from redBus /
MakeMyTrip / Goibibo route pages and the BeInCareer APSRTC stop
timetable. **Only source-backed fields are stored** — e.g.
Narsipatnam has a full departure list (13–20+ services/day,
06:20–19:10), while Elamanchili and Pendurthi have no published
online timetable and their cards say exactly that. These are
booking-site listings, not every local ordinary service; treat as
indicative. **Refresh yearly** (the view footer reads "Data
updated: January 2027 · Next refresh: January 2028").

**Movies** — theatre chips + one theatre card. Theatres from the
Places connector (1 Jan 2027): **Lakshmi Theatre** (Nowdu Veedhi;
Places lists it as "Sri Sai Lakshmi AC") and **Poorna Theatre**
(Cheedikada Road). **Srinivasa Theatre** is included on the owner's
word (near SBI, Kandarpa Street) but Places did not return a
Chodavaram Srinivasa — **verify before public launch**. Shows are a
real, verified listing: the District (district.in) cinema page for
Lakshmi Theatre, checked 1 Jan 2027 — Reality (2D), Jumanji: Open
World (3D) and Veera Manikanta (2D) with show times for 2 Jan 2027,
plus a Book tickets button to that District page. Theatres without
a verified listing show an honest "check on District / BookMyShow
or at the theatre" fallback — **show times are never invented**.
Movie data goes stale fast: **refresh weekly** (`D.theatres` /
`D.moviesUpdated` in data.js).

All new strings are i18n (te + en). Footer label reads "Hello Teja!
v12"; service-worker cache bumped to `hello-teja-v12`.

**v12.1** — scroll-anchor fix: `--anchor-offset:180px` (sticky header 168px incl. category bar, + 12px breathing room) applied as `scroll-margin-top` on the emergency card, view sections and first content cards, so anchor jumps never hide a heading under the sticky header; cache `hello-teja-v12.1`.

**v12.2** — Ask Teja AI is LIVE. `ASK_AI_ENDPOINT` in app.js now points at the deployed `ask-teja` Supabase Edge Function (`https://cpxzhvdcacrllmnnhcbd.supabase.co/functions/v1/ask-teja`), verified working with correct catalog-only answers in English and Telugu before wiring. The model is governed by the function's `GEMINI_MODEL` Supabase secret (`gemini-3.5-flash-lite`): `gemini-2.0-flash` and `gemini-2.5-flash` return 404 for new users, and Google directs new users to `gemini-3.5-flash-lite`. Fallback behaviour unchanged — any AI error, timeout or empty answer silently falls back to the built-in rule-based answers. Footer label reads "Hello Teja! v12.2"; service-worker cache bumped to `hello-teja-v12.2`.

## v11 — Emergency numbers + Temples, Schools & Colleges, Function Halls (1 Jan 2027)
The Businesses tab grows in the two directions the owner picked
first from the expansion list: an emergency section and three new
directory categories. Everything else (v10 data/UI, the v9 Gemini
wiring) is untouched.

- **Emergency & Important Numbers card** — rendered at the very top
  of the Businesses view, above the featured Teja Mobiles card, in a
  soft red tint (the one deliberate non-blue accent in the app, so
  it reads "urgent" at a glance). National numbers are a constant
  in `app.js` (`NATIONAL_EMERGENCY`) — **Police 112, Ambulance 108,
  Fire 101, Child Helpline 1098, Women's Helpline 181** — each a
  big whole-row `tel:` link, because in an emergency nobody should
  hunt for a button. Below them, local offices from
  `emergencyLocal` in `data.js` in the same row style as business
  listings (Call only when a phone exists, Directions always).
- **Local emergency data:** Places search (`local-search` +
  `places details`), 1 Jan 2027 — **3 entries, 2 with phones**:
  Chodavaram Police Station (Venkannapalem, +91 61842 32750),
  Post Office (Kottur–S.Peta Road, +91 89342 45470), MRO Office
  (SH-38, Chodavaram Road — no phone returned, Directions only).
  Searched but **not returned by the tool, so deliberately absent**:
  the APEPDCL/electricity office and the Municipality office in
  Chodavaram. If staff verify a number for either, add it to
  `emergencyLocal` in the same format — never add from memory.
- **Three new categories** appended to `businesses` in `data.js`
  (same Places source and same rules — only tool-returned facts,
  no invented phones/ratings): **Temples 4** (1 with phone),
  **Schools & Colleges 9** (4 with phones), **Function Halls 8**
  (5 with phones). Directory total is now **57 entries, 39 with
  phones**. The category chips pick the new categories up
  automatically (they are data-driven from `BIZ_CAT_ORDER` +
  presence in the data); labels are the `bizCat_temples /
  bizCat_schools / bizCat_halls` i18n keys, te + en.
- **The Vinayaka temple leads the Temples list:** "Sri Swayambhu
  Karya Siddhi Vinayaka Swamy Temple" (Bazaar Street, no phone
  returned) carries `highlight: true`, which renders a gold
  "Famous" badge and a warm row tint. Note `highlight` is NOT the
  `featured` flag — `featured` stays unique to Teja Mobiles (it
  pins the shop card and excludes the row from the list).
- **Verify before public launch:** as with v10, listings are
  informational, sourced from a public places index on the date
  above; spot-check the emergency numbers and hospital/bank
  entries before the QR poster goes fully public.

## v10 — Businesses tab: Chodavaram local directory (1 Jan 2027)
The bottom nav is now **5 tabs** — Home / Offers / Ask / News /
**Businesses (వ్యాపారాలు)** — and the new Businesses tab is a local
directory for Chodavaram, so the app is useful for the whole town,
not just the shop.

- **Data:** `businesses` in `data.js` — **36 entries** across 10
  categories (food 6, hospitals 5, pharmacy 4, banks & ATMs 4,
  grocery 3, mobiles & electronics 4 + Teja, lodging 2, salons 3,
  petrol bunks 3, bus & travel 1), collected from **Places search
  (`local-search` + `places details`) on 1 Jan 2027**. Only facts the
  tool returned are stored: **29 of 36 entries have a phone**; the
  Places source returned **no rating for any Chodavaram listing**, so
  no entry carries one (the UI shows a rating chip only if a future
  edit adds a verified `rating`). Nothing was invented — a missing
  field simply doesn't render.
- **Layout:** Teja Mobiles is pinned as the **featured card** on top
  (name/address from `shop` in `data.js`, Call + WhatsApp buttons).
  Below it: a **name search field** and **category chips** (All +
  only the categories present in the data) that filter the rows
  client-side. Each row shows name, category · area · Chodavaram,
  a **Call** button (`tel:`, only when the listing has a phone) and
  **Directions** (a Google Maps search link for "<name>,
  Chodavaram" — always available). At the bottom, an **"Add your
  business — free listing"** card opens WhatsApp to the shop
  (+91 98857 77106) with a prefilled listing request in the current
  language — the shop becomes the town's directory keeper.
- **Verify before public launch:** phone numbers and even business
  names can change; listings are **informational**, sourced from a
  public places index on the date above, not confirmed with each
  business. Staff should spot-check the important ones (hospitals,
  banks) before the QR poster goes fully public.
- **Staff editing:** `businesses` in `data.js` is a plain list like
  the catalog — add/remove an entry, correct a phone, or add a
  `rating: 4.5` once one is verified, save, and the tab updates.
  Category keys: `food, health, pharmacy, banks, grocery,
  electronics, lodging, salon, petrol, travel` (labels live in the
  `bizCat_*` i18n keys in `app.js`, te + en).

## v9 — Ask Teja AI: Google Gemini via a Supabase Edge Function (1 Jan 2027)
Ask Teja can now answer with **real AI (Google Gemini)** instead of
only the rule-based engine — wired in the client, with the rules kept
as the automatic fallback.

**Architecture**

```
App (browser) ──POST {q, lang, catalog, history}──▶ Supabase Edge Function "ask-teja"
                                                          │  (GEMINI_API_KEY in
                                                          │   Supabase secrets only)
                                                          ▼
                                                    Google Gemini
                                                    (gemini-2.0-flash)
```

- **Key safety:** the Gemini API key exists ONLY as a Supabase secret
  read by the Edge Function (`Deno.env`). It is never in `app.js`,
  this repo's client code, or any response. The function source lives
  in `backend/supabase/functions/ask-teja/index.ts` (repo-root
  `backend/` folder, next to this app).
- **Grounding:** the app sends the current `data.js` catalog (compact:
  name/price/oldPrice/note/brand/type, max 40 items) plus the last 3
  Q&A with every question. The function's system instruction orders
  Gemini to take prices/stock ONLY from that catalog, never invent a
  price, answer in the customer's language (Telugu script for `te`),
  keep answers under ~120 words, and end with the staff-confirm line
  (WhatsApp +91 98857 77106) for anything not in the catalog.
- **Fallback behaviour:** the client config is one line in `app.js` —
  `const ASK_AI_ENDPOINT = "";`. Empty = rules only (as shipped, and
  in the in-chat preview). When set, `ask()` shows the typing
  indicator, POSTs with a 12s timeout, and on ANY error/timeout/empty
  answer silently uses the rule-based answer instead. Sends are
  throttled (1 per 1.5s) and the send button is disabled while an AI
  request is in flight. The Ask view carries a small honesty line in
  both languages: "Teja AI answers by Google Gemini · Prices always
  from our shop list".
- **Go-live = follow `backend/SETUP.md`** (create the Gemini key in
  AI Studio → create the Supabase project → set the secret → deploy
  with `supabase functions deploy ask-teja --no-verify-jwt`), **then
  set `ASK_AI_ENDPOINT`** in `app.js` to the deployed function URL and
  push. Free tiers suffice.

## v8.3 — News: Way2News-style Slides view + List view (1 Jan 2027)
The owner asked for the news to be readable "like slides or list,
like Way2News". The News tab now has a **[Slides | List] segmented
toggle** at the top (Slides is the default; the choice persists in
`ht_news_view`, session-only in the in-chat preview):

- **Slides:** one headline per big card (min-height 300px) —
  publisher chip (brand tint), the headline in large type, relative
  time, and a bottom row with **"Read full story →"** (opens the
  original publisher story in a new tab) and a **"3 / 12" counter**.
  **Prev/Next buttons and horizontal swipe** move between stories
  (tapping the card itself does not advance, so a tap can never open
  a story by accident). A thin progress bar replaces dots (up to 20
  headlines). Slide animation respects `prefers-reduced-motion` via
  the existing global CSS rule.
- **List:** the original v5 headline list, unchanged.
- Both modes render from the **same** fetched/cached data (30-min
  cache, refresh button, "Updated HH:MM" line and the Google News
  credit footer stay shared), and the loading line and the failure
  fallback (notice + link-out cards below) behave the same in both
  modes.
- **Legality is unchanged:** slides show headline + publisher +
  time + link ONLY — no article text, no summaries, no publisher
  images. The slide navigation math (`newsClampIdx` / `newsStepIdx`)
  is a pure function, unit-tested in node (next/prev clamp at both
  ends, counter text "i / n").

All new strings are in the I18N dictionary (te + en). Footer label
reads "Hello Teja! v8.3"; service-worker cache bumped to
`hello-teja-v8.3`. Nothing else changed from v8.2.

## v8.2 — install helper: QR scan ≠ app install (1 Jan 2027)
Reality check that shaped this version: when a customer scans the
shop counter QR (or taps the link), it only **opens the website** —
no phone auto-installs a PWA. v8.2 adds a slim **install card** at
the top of Home (under the header/search, dismissible, never
overlapping content) that closes that gap per platform:

- **Android / Chrome:** the card captures `beforeinstallprompt` and
  shows the idol icon + "Install Hello Teja! — full-screen app, no
  Play Store needed" with a real **Install** button that calls the
  browser prompt. After install (`appinstalled`) the card never
  shows again.
- **iPhone / iPad Safari:** Apple offers no install API and no
  programmatic button, so the card shows the honest 3 manual steps
  with icons — **Tap Share (↑) → Add to Home Screen → Add** — and
  no fake install button.
- **Desktop / other browsers:** no card. **Already installed**
  (standalone display-mode): no card, ever.
- **Dismiss (×):** hides the card for the session and records a
  30-day dismissal (`ht_install_hide_until`, real PWA storage; the
  in-chat preview uses its in-memory shim as before).
- A small **"Add to Home Screen"** text button in the Home trust
  strip re-opens the flow at any time (prompt on Android; scrolls
  to the instructions card on iPhone) and is visible whenever the
  app is not installed.

All new strings are in the I18N dictionary (te + en). The platform
decision is a pure function, `decideInstallCard(ua, standalone,
hasPrompt)` → `android | ios | installed | none`, unit-tested in
node against simulated user agents (Android Chrome with/without
prompt, iPhone Safari, iPhone Chrome, standalone, desktop Chrome —
all correct). Footer label reads "Hello Teja! v8.2"; service-worker
cache bumped to `hello-teja-v8.2`. Nothing else changed from v8.1.

## v8.1 — Ask Teja brand/type matching fix (1 Jan 2027)
Found in the live phone test of v8: asking/searching **"redmi"**
returned the generic fallback instead of Redmi products. The Ask
rule engine now matches **brand names** — redmi, mi, xiaomi,
samsung, realme, boat, vivo, oppo, iphone/apple, oneplus, nokia,
jio, iqoo, lg (Latin + Telugu transliterations, case-insensitive;
short aliases like "mi" match whole words only) — and lists that
brand's catalog items with price, old price and saving, plus the
reserve-on-WhatsApp line. Brands with no catalog items (Oppo,
iPhone, OnePlus, Nokia, Jio) get an honest "not in the current
list" answer with the closest alternatives and the staff-confirm
line. **Product types** earbuds/headphones, charger and watch get
the same treatment, "television" now hits the TV branch, and
emi / repair / recharge questions answer with the EMI examples /
Repair / Recharge sheet pointers instead of the fallback. All
existing intents (under-price, exchange, compare, camera/gaming/
battery) and the duplicate-question guard are unchanged. Verified
by simulating the real engine in node against the real catalog
("redmi", "Redmi phone", "samsung", "tv", "best phone under
20000", "exchange", "oppo", "earbuds", "charger", "watch", "emi",
Telugu brand words — all correct). Design/palette/layout are
untouched from v8. Footer label reads "Hello Teja! v8.1";
service-worker cache bumped to `hello-teja-v8.1`.

Built from `../SPEC.md` (all decisions locked there). v1 built 29 Dec 2026, UI redesigned as v2 the same day, restyled as v3 to match Mourya's approved design mock exactly, then polished as v4 (below).
**Local only — not pushed to GitHub, not deployed anywhere.** No build step, no dependencies, no Firebase.

## v8 — retail layout + Royal Sea Blue, owner-chosen (1 Jan 2027)
The owner rejected every v3–v7 palette ("The colors i didn't like..
can we make it looks professional"), then approved the **"G retail"
mock layout** — a big-retail-chain look: solid colour header band,
search bar, category circles, white cards — and picked the colour
himself. He first tapped Marigold Amber, then overruled his own tap
after seeing the colourways again: **Royal Sea Blue is his FINAL
decision.** This build implements that layout in that colour;
demo/placeholder honesty is unchanged (OTP still a labelled
simulation, prices in `data.js` still SAMPLES, Ask Teja still
rule-based, not AI):

- **Palette (the whole system):** `--brand #0B5FA5` (Royal Sea
  Blue — a deep Bay-of-Bengal blue, fitting coastal Chodavaram /
  Anakapalli near Vizag), `--brand-dark #084A82` (buttons, prices,
  text accents — the contrast-safe shade), `--brand-tint #E4EFF9`
  (icon circles, chips, badge fills), white background and cards,
  hairline `#E8E2D9`, ink `#1F1B16`, muted `#6B5D4F`. NO gradients,
  NO peach/cream, NO teal, NO amber/marigold anywhere (the only warm
  colours left are inside the idol photo itself). WhatsApp green
  appears ONLY on WhatsApp buttons.
- **Header:** a solid Royal Sea Blue band — idol badge in a white
  ring, "Hello Teja!" + greeting + date in white (secondary lines at
  85% white), bell/login in white, and the EN | తెలుగు toggle as a
  white-outline pill (active = white fill, brand-dark text). Still
  sticky and fully solid (no blur — the v6 ghosting lesson), and it
  still slims on scroll (greeting/date/search hide).
- **Search bar (new):** a white pill directly under the header row,
  placeholder "Search phones, TVs, accessories…" / "ఫోన్లు, TVలు,
  యాక్సెసరీలు వెతకండి…" (new i18n keys, te+en parity). Submitting —
  Enter or the go button — switches to the Ask tab and asks the
  query as a question. It lives INSIDE the sticky header (no
  negative-margin overlap, so it can never cross text).
- **Quick services → category circles:** white-page circles with a
  brand-tint fill and blue line icons, ink labels — same four
  actions (Recharge sheet, New Phones → Ask, Repair sheet,
  Exchange sheet).
- **Today card:** plain white with a thin border; weather left /
  panchangam right exactly as v7 (all spacing/gap fixes kept),
  headings now brand-dark.
- **Offer banner/carousel:** flat white card, thin border — badge
  row (tag pill in brand-tint/brand-dark text + OFF pill solid
  brand, white text), ink heading (never clipped), price in
  brand-dark, CTA solid brand-dark ("View Offers" on slide 1;
  Reserve stays WhatsApp green on the Offers-tab cards). The SVG
  product art is recoloured to the blue family.
- **Ask card:** white card; mic circle solid brand; waveform bars
  brand; "Tap to speak" pill brand-tint with brand-dark text.
- **Offers tab:** white cards, tint art tiles, brand-dark prices,
  Reserve = WhatsApp green (unchanged). **News tab:** white rows,
  hairline dividers, refresh button in brand-dark outline.
- **Bottom nav:** white with a top hairline; active item is brand
  blue (icon + label + dot); the Ask mic circle is tint, filled
  brand when active. No teal anywhere.
- **Sheets/modals:** white; primary buttons brand-dark; chips are
  brand-tint with selected = brand border + brand-dark text.
- **Trust strip:** plain — Call is a brand-dark outline button,
  WhatsApp is solid green. Footer label now reads "Hello Teja! v8".
- **PWA:** manifest `theme_color` → `#0B5FA5`, `background_color`
  → `#FFFFFF`; service-worker cache bumped to `hello-teja-v8`
  (skipWaiting + clients.claim + purge of all older hello-teja
  caches kept, so phones force-update to the new look).

All v7 overlap protections are carried over untouched: no
decorations near text (the old background wash is deleted), no
ellipsis-clipped headings, badge row, Telugu sunrise/sunset gap,
and the bottom clearance above the nav.

## v7 — phone-width overlap fixes + de-clutter (31 Dec 2026)
v6 was re-hunted in a real browser at PHONE width (540px, the width
the desktop-width retest missed). The owner also said the app "looks
bit clumpsy". v7 fixes each finding; demo/placeholder honesty is
unchanged (OTP is still a labelled simulation, prices in `data.js`
are still SAMPLES, Ask Teja is still rule-based, not AI):

1. **SEVERE — headings struck through by a decoration:** on the
   Offers and News tabs a thick dark curved swoosh (with an orange
   shape behind it) crossed the section heading and subline. ALL
   decorative swoosh/blob shapes are now removed from section
   headings and tab views entirely — headings are clean typography
   on a plain background. The only remaining decoration is the soft
   pastel page wash, now confined to a clipped 210px layer behind
   the header area; an app-wide audit confirms nothing dark/black
   and nothing crossing text anywhere (remaining shapes are the mic
   rings and the product illustrations, both clear of text).
2. **HIGH — carousel slide-1 heading clipped:** "Bumper offer on
   Redmi Note 14 5G!" was truncated with an ellipsis where the big
   CSS phone illustration began. Slides are restructured: the text
   block has full priority, the illustration is a small 72px art
   tile in a fixed corner slot that never eats text width, and the
   heading has NO line-clamp/ellipsis — it wraps to 2 full lines.
   The CSS phone, confetti dots, floating % badge and gift badge
   are deleted.
3. **HIGH — OFF badge crowding the subline:** the "11% OFF" badge
   sat at the end of the subline's first line. It now lives in a
   badge row ABOVE the heading, alongside the offer tag
   (FEATURED OFFER / Price Drop / …), never inline with text.
4. **MEDIUM — Telugu sunrise/sunset labels touching:** సూర్యోదయం and
   సూర్యాస్తమయం sat almost touching with the icon squeezed between.
   The pair is now two columns with a clear 16px column gap at
   every width (the old ≤380px full-width stacking is gone); each
   column is icon + label on one line with the time below, and the
   label font shrinks slightly via `clamp()` instead of touching.
5. **Stale service-worker cache:** a phone could be served an old
   shell (old amounts/headings). Cache bumped to `hello-teja-v7`;
   the SW calls `skipWaiting()` on install and `clients.claim()`
   on activate, and on activate deletes ALL older `hello-teja-*`
   caches. A tiny "Hello Teja! v7" label now sits in the Home
   footer (under the trust strip) so the owner can visually
   confirm the update arrived on his phone.

**De-clutter pass** (same approved premium look and layout order —
idol badge, cream/peach/teal/orange, EN default + full Telugu):
- One spacing rhythm: 20px section gaps, 20px card padding,
  nothing else (view/stack gaps and `.card`/`.offer`/Today/Ask
  padding all unified).
- Today card: weather left / panchangam right kept; the
  non-functional chevron on the weather location line removed;
  humidity/wind chips kept but quiet; dividers are hairline
  (`--line`) only.
- Carousel: one message per slide — badge row, heading, ONE
  subline (product note), price row, ONE button. (Validity text
  moved off the slides; it still shows on the Offers-tab cards.)
- Quick services: circles 56px → 48px, labels single-line.
- Shadows: ONE soft shadow (`--shadow`) app-wide — the coloured
  teal button shadow, heavy orange mic shadow, art-tile drop
  shadow and assorted tinted shadows are gone.
- No background blobs remain inside any card or view.

## v6 — browser-test fixes (31 Dec 2026)
v5 was tested in a REAL browser against the live site. Functionality
passed (real weather, panchangam, news headlines, Ask answers, login
sheet) but the visuals failed. v6 fixes each defect found; demo/placeholder
honesty is unchanged (OTP is still a labelled simulation, prices in
`data.js` are still SAMPLES, Ask Teja is still rule-based, not AI):

1. **Overlap (header + weather card):** the decorative peach blob sat
   behind the header text, and the weather condition ("Partly cloudy")
   sat beside the big temperature and spilled across the divider onto
   the panchangam date. Blobs now live only inside a clipped `.bg-decor`
   layer pushed to the corners at low opacity, and the header and cards
   are solid and stack above it. The weather condition is on its own
   line under the temperature, with clear spacing.
2. **Today card wrapping/clipping:** "Sunrise 6:32 AM" / "Sunset
   5:29 PM" wrapped and the Telugu sunset time was cut off at the right
   edge. Sunrise/sunset are now a `minmax(0,1fr)` grid with
   `min-width:0` children; each item stacks its label (small inline
   icon + text) above the time at a `clamp()`-ed size that shrinks
   instead of clipping; on screens ≤380 px they stack full-width. The
   Rahu Kalam pill wraps gracefully (`flex-wrap`). Nothing on the card
   uses `overflow:hidden`. Designed Telugu-first (the longer language).
3. **Scroll ghosting + black band/blob:** caused by the sticky header's
   `backdrop-filter` blur over a semi-transparent background (paints as
   a black band in real-browser rendering and ghosts the content
   scrolling under it) and the `background-attachment:fixed` body
   gradients (repaint ghosting on scroll). The header is now SOLID
   `var(--bg)` with no backdrop filter at any state; body gradients are
   gone (blobs are `position:absolute` inside the clipped decor layer,
   not fixed); no `will-change`/transform sits on any ancestor of the
   sticky header or fixed nav. Decorative shapes are soft pastel only —
   nothing dark. The same backdrop-filter header was the black blob
   seen over the Ask tab.
4. **Telugu Reserve button under the bottom nav:** `main` bottom
   padding is now `calc(118px + safe-area)` (nav ≈74 px + clearance)
   and `html` has matching `scroll-padding-bottom`, so the last element
   of every view clears the fixed nav in both languages.
5. **Offer cards had no visuals:** every offer card (Offers list) now
   carries a clean inline-SVG product illustration — phone, TV,
   earbuds, charger — drawn simply in the brand palette on soft tints,
   one consistent 96×96 style; carousel slides 2–4 use a small version.
   No external photos, no fake product photography.
6. **Carousel headline too large/cramped:** `.banner-head` is now
   `clamp(1.32rem, 5.8vw, 1.52rem)` with 1.3 line-height and a 2-line
   clamp.
7. **Contrast:** `--muted` darkened `#8A7F76` → `#6B5D4F` (≥4.5:1 on
   cream); "Namaste," and the header date now use it; the weather
   chevron was darkened too.
8. **Header date language:** the v3 "always Telugu date" rule is
   removed — the date follows the selected language (EN: "Thu, 31 Dec
   2026"; TE: Telugu long form).
9. **Quick Services do what they say:** Recharge opens a bottom sheet
   (operator chips Jio/Airtel/Vi/BSNL, mobile number, amount chips
   ₹99/₹199/₹299/₹479/Other) → WhatsApp to the shop with a prefilled
   recharge request in the current language. Exchange opens a sheet
   (old-phone model + condition chips: Working / Screen damage / Not
   switching on) → prefilled WhatsApp exchange enquiry. Repair opens
   the same sheet pattern (model + problem) → prefilled WhatsApp
   message. New Phones still opens Ask with a prefilled question.
   Sheets reuse the login sheet's styling, are fully i18n (te+en), and
   work WITHOUT login — WhatsApp is the channel.
10. **Ask duplicate Q&A:** the chat is pre-seeded with only the welcome
    bubble (never a full Q&A), and asking the same question as the
    immediately previous one no longer appends a duplicate pair — the
    input is focused and the log scrolls to the existing answer.
11. **Polish:** consistent 24 px card padding (`.card`, `.offer`,
    `.ask-card`), tabular numbers kept, focus-visible rings kept,
    reduced-motion still disables the new animations.

Service worker cache bumped to `hello-teja-v6`. The layout fixes are
verified in code (grid/min-width/clamp rules above) and by the usual
checks (syntax, i18n + ID parity, local 200s, live API fetches) — but,
as before, there is no headless screenshot tool on this machine, so
the first visual confirmation is a human opening the app.

## v5 — Google News headlines in the News tab (31 Dec 2026)
Mourya asked: "Just show Chodavaram news from Google — I hope we do not
have any legal issues with it." The News tab now shows real Chodavaram /
Anakapalli headlines **from Google News**, in the legally-safe way —
see the News bullet under "What is DEMO / placeholder" for the full
source + legal note. Everything else is unchanged from v4 (OTP demo,
sample prices, rule-based Ask). Service worker cache bumped to
`hello-teja-v5`.

## v4 — polish pass (29 Dec 2026)
Mourya's feedback on v3: "Could be even better." v4 keeps the mock layout
and every v3 behaviour, and elevates the feel — without adding clutter.
Demo/placeholder honesty is unchanged: OTP is still a labelled simulation,
prices in `data.js` are still SAMPLES, Ask Teja is still rule-based
(not AI), news is still link-out. **The layout has still not been visually
verified on this machine** (no headless screenshot tool) — first visual
check is Mourya opening the preview.

- **Motion & micro-interactions:** Home cards fade/slide in on load,
  staggered (~50 ms steps, ease-out); tab switches get a soft fade;
  buttons/chips/nav/mic scale to 0.97 on press; the Ask mic has a gentle
  expanding pulse ring, and the waveform bars animate while voice
  listening is active. Everything is disabled under
  `prefers-reduced-motion` (CSS media query + a JS check that also stops
  the carousel auto-advance).
- **Skeleton shimmer:** while weather/panchangam load, both halves of the
  Today card show shimmer placeholders instead of "loading…" text.
- **Sticky slim header:** on scroll (>24 px) the header sticks, gains a
  soft shadow, the idol badge shrinks to 40 px, the title shrinks,
  and the namaste/date lines hide. The language toggle stays.
  (v6: the header background is solid — the original v4 blur was
  removed; see defect 3 in the v6 section.)
- **Quick Services row** (Home, between the Today card and the offers
  carousel): one slim white pill card with 4 soft-tinted round shortcuts —
  **Recharge** (→ Offers tab), **New Phones** (→ Ask tab, asks "Best phone
  under 20000?" in the current language), **Repair** (→ WhatsApp to the
  shop with a prefilled repair message), **Exchange** (→ Ask tab, asks the
  exchange question; Ask Teja now has a dedicated exchange answer built
  from the exchange offer in `data.js`). Labels are in the i18n dictionary
  (Telugu + English) like everything else.
- **Offers carousel:** the featured banner now rotates through ALL offers
  in `data.js` (4 today): slide 1 keeps the mock's CSS-phone visual and
  "View Offers" button; other slides are simpler gradient variants with
  their own headline (product name), price/save line and Reserve button
  (same login-gated WhatsApp Reserve as the Offers tab). Dot indicators,
  auto-advance every 5 s, pauses on touch/hover, and it doesn't advance
  while another tab is showing.
- **Trust strip** (Home bottom, replaces the old contact card): one slim
  line with ONLY verified facts — shop name, address ("Opp. Shivalayam
  Arch, Chodavaram", now editable in `data.js` as `addressEn`/`addressTe`),
  and round Call / WhatsApp buttons. No invented claims (no founding year,
  no ratings, no "best price"); opening hours are omitted because they are
  not in the spec/data.
- **Ask tab polish:** suggestion chips carry small SVG icons; chat bubbles
  gained soft shadows and small tails; a 3-dot typing indicator shows for
  300–600 ms before each rule-based answer appears.
- **Refinements:** tabular figures for temperatures/prices/panchangam
  times; spacing audited onto an 8 pt scale (8/16/24); `:focus-visible`
  outlines for keyboard users; touch targets ≥ 44 px (carousel dots are
  the one visual exception — 8 px dots with a 22 px active pill, standard
  carousel affordance).
- Service worker cache bumped to `hello-teja-v4`. Preview rebuilt
  (`../preview/hello-teja-preview.html`, 169,815 bytes) with the same
  widget constraints as v3. All v3 verifications re-run and passing:
  `node --check` on all JS + the preview's inlined scripts, ID parity
  (41 IDs, incl. runtime-created carousel IDs), I18N parity (68 keys) and
  AT parity (20 keys) across te/en, data integrity, HTTP 200 for every
  file, and the exact live API URLs re-fetched (Open-Meteo 200; fatcalendar
  en + te resolve to 17.832/82.935 and pass the location check).

## v3 — mock-matched design (29 Dec 2026)
Mourya pointed at the generated clean-UI mock and said "make exactly like
this". v3 reproduces that mock's Home screen layout; all v2 functionality is
unchanged (live weather, live verified panchangam, offers + WhatsApp Reserve,
rule-based Ask Teja, DEMO OTP login, PWA manifest/SW — cache bumped to
`hello-teja-v3`). Demo/placeholder honesty is unchanged: OTP is still a
labelled simulation, prices in `data.js` are still SAMPLES, Ask Teja is still
rule-based (not AI), news is still link-out.

- **Background:** soft cream `#FFF8EE` with subtle blurred peach (top-left)
  and mint/teal (bottom-right) radial blobs at the edges.
- **Header (no card, on the cream):** our Chodavaram swayambhu idol
  (assets/icon-192.png) in a large ~76px white circular badge — NOT the
  mock's generic Ganesha statue; "Hello Teja!" in bold dark teal `#0B4F5C`
  with an orange "!"; "Namaste, Chodavaram" with a teal pin; the current
  date under it **always in Telugu script** (te-IN: weekday, day, month),
  as in the mock. Right: language pill `[ EN | తెలుగు ]` (active segment
  filled teal) and a bell with an orange dot (opens Offers); login is a
  small round icon button next to the bell.
- **Language default changed:** EN is now the default on first load (the
  mock's home is English-labelled with Telugu accents). The toggle still
  switches the ENTIRE UI to Telugu; the choice still persists in
  `localStorage` (`ht_lang`). This supersedes the v2 note below.
- **Combined Today card** (white, 24px radius): two columns with a light
  vertical divider. Left = weather: pin + Chodavaram, sun-with-cloud SVG,
  huge temperature with small "C", condition word, muted detail line,
  max/min line, and soft chips for humidity (droplet) and wind — all live
  from Open-Meteo. Right = panchangam: teal lotus + "PANCHANGAM" in
  letter-spaced caps, date line, Tithi (moon icon), Nakshatra (star icon),
  Sunrise/Sunset side by side, and Rahu Kalam as a full-width light-orange
  pill — all from the live, location-verified fatcalendar fetch, in the
  selected language, times in 12-hour format. (The compact card no longer
  lists Yoga/Karana/Yamagandam/Varjyam — the mock doesn't show them.)
- **Featured Offer banner:** peach/orange → pale-mint gradient card, white
  "FEATURED OFFER" pill badge with sparkle, big Telugu headline in dark
  teal with one orange word (from the new `headlineA/B/C` Te/En fields on
  the featured offer in `data.js`), subline from the product note + price,
  teal "View Offers →" pill (goes to the Offers tab), "Valid till …" with
  an orange dot. Right side is a pure HTML/CSS tilted smartphone (teal
  save header with the offer's real saving, Jio/Airtel/Vi/BSNL rows, orange
  button), confetti dots, a computed "% OFF" circle badge and a gift badge.
- **Ask Teja card** (white, centred): "Ask" dark + "Teja" teal, the Telugu
  line "ఏమి తెలుసుకోవాలి?", muted subline, a big ~84px orange→teal gradient
  mic button inside a dashed ring, orange (left) and teal (right) CSS
  waveform bars, and a "Tap to speak • మాట్లాడండి" pill. Tapping the mic
  goes to the Ask tab and starts voice input where available. In Telugu
  mode these texts switch to Telugu equivalents.
- **Bottom nav:** white bar with rounded top corners and soft shadow;
  Home is orange when active with a small orange dot under the label;
  Ask sits in a light-teal circle (filled teal when active).
- **Typography:** headings use "Baloo Tammudu 2" (rounded, friendly) with
  Noto Sans Telugu / system fallbacks via Google Fonts; if the font fails
  to load the layout is unaffected.
- The Ask view's input row is now a `<div>` + button/Enter handlers (no
  `<form>`), which also keeps the in-chat preview build simple.
- **Preview rebuilt:** `../preview/hello-teja-preview.html` regenerated
  from the v3 files by `../preview/build-preview.js` (inlines CSS/JS,
  icons as base64, in-memory store instead of browser storage, no form /
  service worker / manifest; preview default language = EN).

## v2 redesign — what changed
Mourya's feedback on v1: "looks clumsy", didn't like the UI. Main causes: a bulky
hero header, every string printed in Telugu AND English side-by-side, and one
long cluttered scroll. v2 fixes all three:

- **Tabs, not one long scroll.** Sticky bottom navigation with 4 tabs —
  Home / Offers / Ask / News — each a separate view. Home is short on purpose:
  greeting, one compact "Today in Chodavaram" card (weather + panchangam,
  a few lines), ONE featured offer, an Ask Teja teaser, and shop contact.
- **Slim header.** Small Vinayaka icon (assets/icon-64.png) + "Hello Teja!" +
  language toggle + a round login icon button. The big hero image is gone
  from the UI (the file is still in assets/, just unused).
- **Language toggle — ONE language at a time.** A తె / EN segmented toggle in
  the header. Every UI string lives in an `I18N` dictionary in `app.js` with
  a Telugu and an English version; switching re-renders the whole UI —
  section titles, buttons, weather/panchangam labels, offers (notes, badges,
  validity), quick-question chips, and Ask Teja answers (generated in the
  selected language only). Product names and prices from `data.js` are
  unchanged. Default is Telugu; the choice persists in `localStorage`
  (`ht_lang`). The panchangam is re-fetched per language (fatcalendar
  `lang=te` / `lang=en`) and cached per language. Voice input follows the
  selected language (`te-IN` / `en-IN`).
- **Calmer visual system.** Soft warm background `#FFF9F2`, white cards with
  20px radius and a very subtle shadow, generous whitespace, max-width 480px
  centered, one accent (orange) with teal used sparingly, Noto Sans Telugu
  from Google Fonts (system-font fallback), large touch targets, inline SVG
  icons — no emoji as UI icons.

**What did NOT change:** all v1 functionality and honesty status below still
applies — live weather, live verified panchangam, offers + WhatsApp Reserve,
rule-based Ask Teja, DEMO OTP login, PWA manifest/service worker (cache
version bumped to `hello-teja-v2`). Demo/placeholder items are unchanged:
OTP is still a simulation, prices are still samples, Ask Teja is still
rule-based (not AI), news is still link-out.

## Run it locally
```bash
cd ~/workspace/hello-teja/app
python3 -m http.server 8000
# open http://localhost:8000
```
A static server is required (service worker + manifest do not work from `file://`).

## What is REAL / working
- **Weather — live.** Open-Meteo API for Chodavaram (lat 17.832, lon 82.935, Asia/Kolkata):
  current temp, max/min, rain probability, wind, humidity, sunrise/sunset.
  Verified 2026-12-29: valid JSON, 27.0 °C, max 30.2 / min 20.6, sunrise 06:27, sunset 17:32.
  Note: Open-Meteo's free tier is non-commercial — switch plan/source before a commercial launch.
- **Panchangam — live.** fatcalendar.com free API with explicit `lat`/`lon`/`tz` params
  (the params are `lat`, `lon`, `tz` — NOT `latitude`/`longitude`/`timezone`; wrong names
  silently fall back to an IP-inferred US location). The app checks the returned
  `location` matches Chodavaram before trusting the data.
  Verified 2026-12-29 for Chodavaram: location resolved to 17.832/82.935 IN,
  tithi షష్ఠి (Shashthi), nakshatra పుబ్బ (Purva Phalguni), Rahu Kalam 14:44–16:06,
  Yamagandam 09:16–10:38, Varjyam 06:22–07:55, sunrise 06:31 / sunset 17:28
  (fatcalendar's sunrise differs from Open-Meteo's by ~4 min — different models).
  If the fetch fails or the location check fails, the UI shows "coming soon" plus
  only the Open-Meteo sunrise/sunset — it never shows wrong-location panchangam.
  Per SPEC: verify timings against a printed Telugu calendar before launch.
- **Offers + catalog** — rendered from `data.js`. Reserve button opens WhatsApp to
  the shop (+91 98857 77106) with a prefilled message.
- **PWA** — manifest ("Hello Teja!", theme #e8590c, 192/512 icons generated from the
  Karya Siddhi Vinayaka idol artwork), service worker caching the app shell,
  `beforeinstallprompt` install button. iPhone: Safari → Add to Home Screen.
- **Voice input** — Web Speech API (`te-IN`) where the browser supports it
  (Chrome/Android). Button disables itself where unsupported.

## What is DEMO / placeholder
- **Login / OTP — DEMO simulation only.** MSG91 account, DLT registration and
  WhatsApp Business setup are NOT done yet. The UI generates a random 4-digit code
  and displays it on screen labelled "DEMO OTP" — no SMS/WhatsApp message is sent.
  Login state is stored in `localStorage` only. Browsing is free; login is asked
  only for Reserve actions.
- **Ask Teja — rule-based by default; real Gemini AI once the owner goes
  live (v9).** The rule engine answers from the `data.js` catalog only
  (budget, camera, gaming, battery, TV size, "X vs Y" comparisons) in
  Telugu + English and never invents prices. The Gemini path is fully
  wired (client → Supabase Edge Function → Gemini, catalog-grounded)
  but stays OFF until the owner follows `backend/SETUP.md` and sets
  `ASK_AI_ENDPOINT` in `app.js` — until then every answer is the
  rule-based one. See the v9 section at the top of this README.
- **Prices in `data.js` are SAMPLE prices.** Staff must replace every price,
  old price, stock note and offer validity with real shop values before launch.
- **News — Google News headlines, headline + source + link ONLY (legal-safe).**
  Source: the Google News RSS search feed, Telugu edition
  (`news.google.com/rss/search` for చోడవరం OR Chodavaram OR అనకాపల్లి,
  `when:7d`, `hl=te&gl=IN&ceid=IN:te`). A browser cannot fetch Google News
  RSS directly (CORS, and Google blocks automated fetches), so the app
  reads the feed through public RSS relays, in order: **rss2json**
  (free, no key — verified working 31 Dec 2026, returned 10 real items)
  then **allorigins** raw + client-side XML parsing (returned HTTP 522
  from this machine on 31 Dec 2026, kept as a second chance — it may work
  from other networks). Headlines load when the News tab opens, are
  deduped by title, sorted newest-first (max 20), cached 30 minutes
  (in-memory + browser storage), with an "Updated HH:MM" line and a
  refresh button. If both relays fail, the tab shows a short notice and
  keeps the link-out cards (Google News searches for చోడవరం / అనకాపల్లి,
  Sakshi, ABP Desam) — headlines are never fabricated.
  **What is displayed, and why it is low-risk:** only the headline text,
  the publisher/source name and a relative time ("3 hr ago"). NO article
  body, NO summary/description text, NO publisher photos or thumbnails
  (RSS enclosures/media are deliberately not rendered). Every headline
  links OUT to the story (via its Google News link), and the tab carries
  a plain-text credit line — "Headlines via Google News — tap a headline
  to read the full story on the publisher's site." No Google logos are
  used and nothing implies an official Google product or endorsement.
  Linking to stories with short headlines + source attribution is the
  standard, low-risk aggregator pattern. **Honest terms note:** Google
  offers its RSS feeds for personal, non-commercial use, so this is not
  a fully-licensed commercial news feed. At this shop's scale (headline
  linking only, no copied content) the risk is low; if the app grows,
  switch to a fully-licensed alternative — a paid GNews / NewsAPI plan,
  or direct publisher RSS feeds / a small backend feed cache.

## Staff editing
Three routes (v13, see the v13 section above and
`staff/STAFF-GUIDE.md`): the price-sheet importer
(`staff/import-prices.mjs`), the in-app Staff page (Supabase-backed,
PIN-gated), and WhatsApp update messages. The fallback is unchanged:
edit `data.js` directly — `catalog` (products + prices) and
`offers`. Save → reload. No build step.

## Still to do before launch
1. MSG91 account in the shop's name + DLT (entity/header/OTP template) +
   WhatsApp Business on +91 98857 77106 + first recharge — then replace the
   demo OTP in `app.js` with real MSG91 calls via a small backend (keys must
   never live in this static app).
2. News licensing upgrade (optional, only if the app grows): a paid
   GNews / NewsAPI plan or a small backend feed cache — see the News
   bullet above. Headlines already work via Google News RSS + relays.
3. ~~Real AI backend for Ask Teja~~ — BUILT in v9 (Gemini via Supabase
   Edge Function, rules as fallback). Remaining: the owner's go-live
   steps in `backend/SETUP.md`, then set `ASK_AI_ENDPOINT` in `app.js`.
4. Replace sample prices in `data.js` with real shop prices/stock.
5. Domain + HTTPS hosting (PWA requires HTTPS in production; localhost is fine for testing).
6. Verify panchangam against a printed Telugu calendar; decide weather source
   for commercial use.
7. Push notifications (Android web push) + WhatsApp alerts for price-drop /
   back-in-stock / repair-ready — not in v1.

## Files
- `index.html` — v8 retail header (solid blue band, idol badge, EN|తెలుగు pill, bell, search bar) + 4 tab views (Home / Offers / Ask / News) + bottom nav + login modal + service sheets
- `styles.css` — v8 visual system (Royal Sea Blue #0B5FA5 / #084A82 / tint #E4EFF9, white cards with thin borders, 480px column, Baloo Tammudu 2 headings)
- `app.js` — all logic + the `I18N` Telugu/English dictionary and language toggle (EN default)
- `data.js` — shop info, catalog, offers (staff-editable; notes/badges/headlines in both languages)
- `manifest.webmanifest`, `sw.js` — PWA (cache version `hello-teja-v9`)
- `../backend/` (repo root) — `supabase/functions/ask-teja/index.ts`, the
  Ask Teja AI Edge Function, + `SETUP.md` with the owner's deploy steps
- `assets/` — `icon-192.png`, `icon-512.png`, `icon-64.png` (from the idol artwork),
  `vinayaka-icon-source.webp` (original artwork), `hero.webp` (splash artwork, unused in v2 UI)
