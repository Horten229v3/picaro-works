# Handoff: Picaro Works Storefront (v1 design)

## Overview
Picaro Works is Eugene's motorcycle restoration workshop in Vienna, growing into a three-line business: restoration (existing), spare parts e-commerce, bike-import inquiries, and import prep & registration inquiries. This package is the first full-site design pass covering all three new-business pages plus supporting site structure (home, workshop/about, contact).

**Target codebase** (per the project's own `PROJECT.md` — included in this bundle): MedusaJS v2 (self-hosted backend) + Medusa's official Next.js storefront starter, in a Turborepo monorepo (`apps/backend`, `apps/storefront`). This is NOT a "pick any framework" handoff — the app already exists. The job is to restyle/rebuild the storefront's existing pages and components to match this design, using Medusa's data model (products, categories, cart, checkout) wherever the design shows real commerce (Spare Parts), and plain Next.js pages/forms wired to a real inquiry endpoint wherever the design shows an inquiry flow (Import a Bike, Import Prep & Registration, Contact).

## About the Design Files
The bundled file (`picaro-works-design.html`) is a **design reference built in HTML/React for prototyping** — it demonstrates layout, copy, states, and interactions, but its "cart," "checkout," and form submissions are all simulated in local component state (no real API calls, no real Medusa cart, nothing persisted). Do not ship this HTML file itself. Recreate the screens it shows inside the actual Next.js storefront, wiring the Spare Parts catalog and cart/checkout to real Medusa APIs, and wiring the three inquiry forms (Import a Bike, Import Prep & Registration, Contact) to a real backend endpoint (email, a lightweight table, or whatever the team decides — none exists yet per PROJECT.md's "Site structure gaps").

## Fidelity
**High-fidelity.** Colors, typography, spacing, borders, shadows, and copy below are final for this v1 — implement pixel-close using the storefront's existing Tailwind config / component library, not a from-scratch styling pass. Placeholder photo blocks (striped background + monospace-style caption) are intentional stand-ins for real photography Eugene will provide later — build them as image slots, not as permanent decoration.

## Design Tokens
- **Ink** (text, borders, buttons): `#111111`
- **Paper** (background, warm off-white — never pure white): `#f4f1ea`
- **Paper Alt** (card/section fill, e.g. photo placeholder backgrounds): `#e9e2d0`
- **Red** (accent, CTAs, active states, prices): `#c8202b`
- **Red hover**: `#8f1620` (used for link hover)
- Text opacity variants used throughout: ink at `cc` alpha (~80%) for body copy, `aa` alpha (~67%) for muted/secondary labels.
- **Headings**: `"Arial Black", "Helvetica Neue", Arial, sans-serif`, uppercase, tight/negative letter-spacing (`-0.01em` on largest hero type, `0` elsewhere), bold weight.
- **Body**: `"Helvetica Neue", Arial, sans-serif`, regular weight.
- **Eyebrows/labels**: body font, `12–13px`, uppercase, `700` weight, `0.03–0.12em` letter-spacing, red.
- **Borders**: solid `#111111`, `2px` for minor dividers/inputs, `3px` for card/section borders, `4px` for major structural dividers (nav bottom border, footer top border, section rules).
- **Shadows** (hard-offset, never blurred): resting state `4–5px 4–5px 0 #111111`; hover state `8–9px 8–9px 0 #111111` combined with `transform: translate(-4px,-4px)` (buttons use `translate(-2px,-2px)`) — a "peeling sticker" lift, not a soft elevation.
- **Radius**: none anywhere except the circular checkmark badge on confirmation screens (`border-radius: 50%`, 56px diameter).
- **Spacing scale in use**: 8 / 12 / 14 / 16 / 18 / 20 / 24 / 28 / 30 / 40 / 60px, section vertical padding typically 70–100px, max content width `1400px` (`1100px` on checkout, `820px` on single-column forms).

## Screenshots
`screenshots/` contains full-page captures of every screen and key state, for exact visual reference alongside the live HTML file (open the HTML for anything a static image can't show — hover states, the cart drawer over content, form focus states):
- `01-home.png` — Home, top of page
- `02-spare-parts.png` — Spare Parts catalog + filters
- `03-cart-drawer.png` — Cart drawer open over the Spare Parts page, 1 item
- `04-checkout.png` — Checkout page (contact/delivery form + order summary)
- `05-import-a-bike.png` — Import a Bike page
- `06-registration-prep.png` — Import Prep & Registration page
- `07-workshop.png` — Workshop / About page
- `08-contact.png` — Contact page

Treat these + the live HTML as equally authoritative; the HTML is ground truth for exact markup/CSS, the screenshots are ground truth for "does it look right at a glance."

## Exact Copy & Seed Data
Every string below is taken verbatim from the design file — reuse exactly, don't rephrase.

**Nav labels (in order):** Home, Spare Parts, Import a Bike, Registration Prep, Workshop, Contact, Cart (n)

**Home hero:** eyebrow "Vienna · Custom Garage" · H1 "Parts. Bikes. Paperwork. Sorted." · CTAs "Browse Spare Parts →" (primary/red) and "Request a Bike Import →" (secondary/outline)

**Home offer cards** (exact titles + body copy):
1. **Spare Parts** — "Hard-to-find parts for classic motorcycles — mostly Japanese, some European. Browse the catalog, add to cart, checkout." → "Browse Spare Parts →"
2. **Import a Bike** — "Tell us what you're chasing. We'll hunt it down — primarily in Japan, but also Italy, Germany, and other corners of Europe when a rare one turns up." → "Start a Bike Request →"
3. **Import Prep & Registration** — "Once your bike's sourced, we handle delivery to Vienna and get it ready for Austrian registration — paperwork and mechanical prep, done properly." → "Ask About Registration →"

**How it works:** 01 "Tell us what you need" / 02 "We go to work" / 03 "You're sorted" (full body copy for each is in the HTML)

**Spare Parts catalog (11 SKUs — name / brand / fits / price €):**
| Name | Brand | Fits | Price |
|---|---|---|---|
| CB750 Carburetor Set (Keihin) | Honda | CB750 K0–K6 | 480 |
| CB350 Points Ignition Kit | Honda | CB350 / CB360 | 95 |
| Z1 4-into-1 Exhaust System | Kawasaki | Z1 / Z900 | 340 |
| SR400 Exhaust Downpipe | Yamaha | SR400 '78–'01 | 140 |
| XS650 Stator Rewind | Yamaha | XS650, all years | 210 |
| Z400FX Seat Pan (Reproduction) | Kawasaki | Z400FX | 165 |
| KZ900 Fork Seals & Bushings | Kawasaki | KZ900 / KZ1000 | 60 |
| GS550 Clutch Basket | Suzuki | GS550 / GS650 | 190 |
| GT380 Expansion Chambers (Pair) | Suzuki | GT380 | 520 |
| Bonneville T140 Carb Rebuild Kit | Triumph | T140, 750cc | 110 |
| R100 Cylinder Head Gasket Set | BMW | R100 / R80 airheads | 75 |

**Past hunts / recent finds (6 entries — name / tag / story):**
| Name | Tag | Story |
|---|---|---|
| Honda CB750 Four (K2) | Imported from Japan · 2024 | Sourced from a Nagoya collector, four-owner history, matching numbers. |
| Triumph Bonneville T140 | Sourced in the UK · 2023 | Barn find near Coventry, tracked down through an old parts contact. |
| Yamaha SR400 | Imported from Japan · 2023 | Low-mile garage find outside Osaka, exactly the patina he wanted. |
| BMW R75/5 | Sourced in Germany · 2025 | Munich collector selling down — one call led to another until we found this one. |
| Kawasaki Z400FX | Imported from Japan · 2024 | Rare in this condition — tracked down through a Kyoto parts dealer's network. |
| Moto Guzzi V7 Sport | Sourced in Italy · 2022 | Two-year search before the right example surfaced near Mandello. |

**Registration disclaimer (must ship verbatim or equivalent):** "We prepare and assist — we don't perform the official inspection ourselves, and we can't guarantee registration. Final approval always rests with the registering authority (MA 46 in Vienna, or your Landesregierung) and the inspection body."

**Form field lists** (exact, per screen):
- *Import a Bike request:* Name*, Email*, Preferred make(s) (placeholder "e.g. Honda CB400 Four, Kawasaki Z650"), Era/years (placeholder "e.g. 1970–1985"), Budget range (select: Under €5,000 / €5,000–€10,000 / €10,000–€20,000 / €20,000+), Condition preference (pills: Ready to ride / Light recommissioning / Full restoration project), Notes.
- *Spare Parts custom request:* Name*, Email*, Make, Model, Year, Part needed* (textarea), Urgency (pills: No rush / Needed soon / Urgent), optional photo file input.
- *Checkout:* Name*, Email*, Phone, Address*, City*, Postal Code*, Country (defaults "Austria"), Payment (Manual notice or Card-preview mock, see Screens section).
- *Registration Prep inquiry:* Name*, Email*, Bike (make/model/year, placeholder "e.g. Kawasaki Z650, 1978"), "Where is the bike now?" (select: Already in Vienna / Still being imported / Not yet sourced), Notes.
- *Contact:* Name*, Email*, Message* (textarea).
(* = required)

**Contact info block:** Werkstatt Picaro · Hernalser Hauptstraße 12, 1170 Wien, Austria · Hours: Di–Fr 10:00–18:00, Sa 10:00–14:00 · hallo@picaroworks.at · +43 660 000 0000 · Instagram / WhatsApp links (placeholder hrefs — need real URLs).

**Footer legal note:** "Impressum & cookie consent — added before this goes live."

## Assets
- `assets/picaro-logo.png` — primary lockup (crow-in-helmet riding a café racer, arced "PICARO" wordmark, "WORKS · CUSTOM GARAGE" below). Background has been made transparent from the source PNG. Used in nav (56px tall) — this is the only logo mark used site-wide; do not introduce the hand-lettered or red-stamp variants without asking Eugene (PROJECT.md flags the red stamp shouldn't be overlapped with other marks).
- `assets/hero-illustration.jpg` — black-and-white illustrated rider artwork, used as the home hero image (right column, bordered, hard-shadow frame).
- All other imagery (workshop photos, part photos, past-hunt bike photos) are **placeholders**: a diagonal striped fill (`repeating-linear-gradient(135deg,#00000012,#00000012 2px,transparent 2px,transparent 12px)` over `#e9e2d0`) with a small caption reading "Photo — [subject]". Replace with real photography; don't ship the stripes.

## Screens / Views

### 1. Global Nav (persists on all pages)
- Sticky top, `#f4f1ea` background, `4px solid #111111` bottom border, `10px 40px` padding, flex row, space-between, wraps on small screens.
- Left: logo (click → Home).
- Right, in order: **Home**, **Spare Parts**, **Import a Bike**, **Registration Prep**, **Workshop**, **Contact** (each a nav-style label — Arial Black, 14px, uppercase — with a 3px red underline when that page is active, transparent underline otherwise), then a **Cart (n)** button (solid ink background, paper text, 3px ink border) showing live item count.
- Cart button click toggles the Cart Drawer (see Component: Cart Drawer below), available from every page.

### 2. Home
- **Hero**: two-column (1.05fr/0.95fr desktop, stack on mobile). Left: red eyebrow "Vienna · Custom Garage", H1 "Parts. Bikes. Paperwork. Sorted." (60px), subhead paragraph, two CTA buttons — primary red "Browse Spare Parts →", secondary outline "Request a Bike Import →" (both hard-shadow, lift-on-hover). Right: bordered/shadowed hero illustration image.
- **Offer cards** ("Two ways to work with us" eyebrow — note: 3 cards, not 2, per the 2026-08-01 scope addition in PROJECT.md): 3-col grid, each card is a single click target (`cursor: pointer`, whole card navigates) for Spare Parts / Import a Bike / Import Prep & Registration, with title, 2-sentence description, and a red link-style label. Hover: lift + enlarged black hard shadow (`translate(-4px,-4px)`, `9px 9px 0 #111111`).
- **How it works**: full-bleed black band, 3-col numbered steps (01/02/03, red numerals), generic across all three lines: "Tell us what you need" / "We go to work" / "You're sorted".
- **Founder blurb**: two-column, photo placeholder + "Servus, I'm Eugene." story copy, link to Workshop page.
- **Recent finds strip**: 3-card grid pulling from the same past-hunts data as the Import a Bike page (see Design Tokens/data below), each card hover-lifts identically to offer cards.
- **Footer** (shared across all pages, see Component: Footer).

### 3. Spare Parts (`/store` equivalent — real commerce)
- Header: red eyebrow "Spare Parts", H1 "Hard-to-find parts for classic motorcycles.", subhead.
- **Filter chips**: All / Honda / Yamaha / Kawasaki / Suzuki / Triumph / BMW — pill buttons, active = solid ink fill.
- **Catalog grid**: 4 columns, each card = placeholder photo, part name, "Fits [compatibility]", price in red (Arial Black, €-prefixed), full-width "Add to Cart" button (solid ink). Clicking adds to cart and opens the Cart Drawer. Catalog contents (11 SKUs) are listed in the HTML file's `partsCatalog` array — treat as seed/demo product data, not final inventory (PROJECT.md: "prices/copy are still adjustable placeholders").
- **"Can't find it?" inquiry form** below the catalog: Name, Email, Make, Model, Year, Part needed (textarea), Urgency (pill selector: No rush / Needed soon / Urgent), optional photo file input. Submits to a confirmation state (checkmark badge, thank-you copy, optional recap of submitted fields, "Submit another request" reset). This is a **separate flow from the cart** — it's for parts not in the catalog.

### 4. Cart Drawer (component, not a page)
- Right-side slide-over panel (`420px` / 92vw, `4px` left border), dark backdrop click-to-close, `×` close button.
- Empty state: plain message + implied link back to catalog.
- Populated: one row per line item (name, qty stepper `− n +`, line total, "Remove" link in red), subtotal row, full-width red "Checkout →" button.

### 5. Checkout (real commerce, single page)
- Two-column: left = contact + delivery form (Name, Email, Phone, Address, City, Postal Code, Country) + a payment section, right = sticky order summary (line items, subtotal/total, shipping-calculated-separately note).
- **Payment section has two designed states** (toggle via the `paymentMode` prop in the prototype — build both, gate by which payment provider is actually enabled): **Manual** — a plain notice box: "No charge occurs at checkout. Pay by bank transfer or cash on collection — Eugene will follow up to arrange payment" (matches PROJECT.md's Manual Payment provider, which is the current real state); **Card (preview)** — mocked card-number/expiry/CVC inputs with a caption "Preview only — Stripe isn't wired up yet" (for when Stripe is actually wired up, per PROJECT.md's roadmap — replace this mock with real Stripe Elements at that point).
- Submit → confirmation state: checkmark badge, generated order number, "demo checkout, no payment taken" copy (replace with a real Medusa order number once wired to actual checkout), "Continue shopping" reset link back to Spare Parts.

### 6. Import a Bike (inquiry only — no cart/pricing)
- Header + 4-step numbered process band (You tell us / We hunt — "Japan primarily; Italy, Germany, and beyond when something rare surfaces" / Import & inspect / Landed in Vienna — with an inline link to Registration Prep).
- **Past hunts gallery**: 3-col grid of 6 example completed imports (mix of Japan-imported and Europe-sourced, per PROJECT.md's "Japan primarily, but also Italy, Germany, and other European sources" framing) — photo placeholder, name, tag (source + year), one-line story.
- **Request form**: Name, Email, Preferred make(s), Era/years, Budget range (select), Condition preference (pill selector: Ready to ride / Light recommissioning / Full restoration project), Notes. Same confirmation pattern as Spare Parts' inquiry form.

### 7. Import Prep & Registration (new page, inquiry only — added 2026-08-01 per PROJECT.md)
- Header + subhead explaining the service, plus a **mandatory disclaimer callout box** (tan fill, ink border): "We prepare and assist — we don't perform the official inspection ourselves, and we can't guarantee registration. Final approval always rests with the registering authority (MA 46 in Vienna, or your Landesregierung) and the inspection body." **This disclaimer must ship as-is or equivalent — do not soften it into a guarantee.**
- 3-col info cards: Einzelgenehmigung/Typisierung, §57a Begutachtung ("Pickerl"), The Oldtimer Path — exact explanatory copy is in the HTML file; it's legally-flavored content Eugene approved, don't paraphrase loosely.
- **Inquiry form**: Name, Email, Bike (make/model/year), "Where is the bike now?" select (Already in Vienna / Still being imported / Not yet sourced), Notes. Same confirmation pattern.

### 8. Workshop (About)
- Founder story (2 paragraphs), 3 photo placeholders, 3-col values band (One bike at a time / Original where it counts / No guessing, no shortcuts), full-width black CTA band → Contact.

### 9. Contact
- Two-column: left = simple inquiry form (Name, Email, Message) with the same confirmation pattern; right = info card (address, hours, email/phone, social links) on tan fill.

### Footer (shared)
- Black background, paper text, logo wordmark, nav links repeated, © line, and a small muted line: "Impressum & cookie consent — added before this goes live" (flags the legal pages PROJECT.md says are required before production, not yet built).

## Interactions & Behavior
- All navigation is client-side page switching in the prototype (single component, `state.page` drives which section renders) — in the real app this maps to actual Next.js routes (`/`, `/store`, `/import-a-bike`, `/registration-prep`, `/workshop`, `/contact`, `/cart`, `/checkout`).
- Every card/button with a hard shadow uses the same hover contract: `transform: translate(-4px,-4px)` (or `-2px,-2px` for buttons/small chips) + shadow growing from resting `4-5px` to hover `8-9px`, both `0 #111111` (no blur). Transition ~0.12s ease.
- All three inquiry forms (Import a Bike, Spare Parts custom request, Import Prep & Registration, Contact) follow the same pattern: form → submit → inline confirmation (circular red checkmark badge, thank-you headline in Eugene's warm/direct voice, optional recap block, reset link). Required fields: Name + Email everywhere; additional required fields noted per screen above.
- Cart quantity stepper never goes below 1 per line — decrementing from 1 removes the line item.
- Filter chips and pill selectors (condition, urgency) are single-select, click-to-set, no multi-select.

## State Management (for reference — reimplement using the target stack's real data layer)
In the prototype, one component holds: current page, cart array (id/name/price/qty), cart-drawer-open flag, and one form-state object per inquiry flow (each with its own "submitted" boolean). In the real app: cart/checkout state should come from Medusa's cart API (not client state); inquiry forms should POST to a real endpoint and their "submitted" view should reflect a real success response (with error handling — the prototype has no error/loading states, which the real build needs).

## Files
- `picaro-works-design.html` + `support.js` — the full design reference, self-contained and openable directly in a browser (double-click / drag into a browser tab — no server needed). All screens, all interactions, exact markup and inline CSS, as described above. **This is the single most precise source in this bundle** — when in doubt about a pixel value, read this file, not just the README.
- `screenshots/` — 8 full-page PNGs, one per key screen/state (see Screenshots section above).
- `assets/picaro-logo.png`, `assets/hero-illustration.jpg` — final brand assets to carry over as-is.
- `PROJECT.md` — the business/tech context this design was built against (revenue lines, brand spec, tech stack decisions, legal requirements, open gaps). Read this first — it explains *why* several design decisions were made (e.g. why Import Prep & Registration is inquiry-only, why the disclaimer copy is worded the way it is, why Manual Payment is the current checkout state).

## Mobile layouts
See **[MOBILE.md](./MOBILE.md)** for phone/tablet breakpoints, type scale, and per-screen rules. The HTML prototype includes responsive CSS and a branded Menu drawer — open it at ~375px width to review. Desktop (≥1024px) in this README remains authoritative; `MOBILE.md` is additive.

## Suggested reading order for Claude Code
1. `PROJECT.md` — business context and tech constraints.
2. This README top-to-bottom.
3. Open `picaro-works-design.html` in a browser and click through all 6 nav destinations + add an item to cart + checkout, side-by-side with `screenshots/`. Also shrink to phone width and review against `MOBILE.md`.
4. Read the file's source (it's plain HTML/inline-styled React) for exact values whenever the README's description isn't precise enough.
