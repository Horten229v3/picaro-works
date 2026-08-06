# Picaro Works — Project Context

Read this before doing any work on this repo. For dev commands, directory structure, and coding conventions, see [AGENTS.md](./AGENTS.md) — this file covers the business context those don't: what this project is, why it exists, and what's already been decided, so you're not guessing at intent or re-litigating choices made deliberately.

## Who this is for
Eugene owns a small motorcycle restoration workshop in Vienna, Austria. He is a Product Manager, not a developer — he cannot write or debug code himself. That means: explain what you're doing in plain terms before/while doing it, avoid assuming CLI fluency, and don't leave him with an error message and no next step. When something breaks, explain what broke and give the exact fix, don't just describe the problem.

## The business
The workshop restores motorcycles today, at small scale — max two bikes in progress at once, limited storage space (expandable if needed). **Restoration/wrenching is not advertised on the public site** (see Business model & scope change below — open licensing question). Eugene wants to grow the public-facing business around three lines instead:
1. **Spareparts** — sourcing and reselling hard-to-find parts for classic motorcycles (mostly Japanese, some European). **Not a cart/checkout flow** (changed 2026-08-01 — see below): browse the catalog, **reserve** an item that's in stock (held, no online payment), or submit an **inquiry** for a part not in stock / hard to find.
2. **Imports** — sourcing rare classic motorcycles on request: Japan primarily, but also Italy, Germany, and other European sources when a rare model turns up. Customer describes what they're after; Eugene hunts it down through his network. Inquiry-based (per-bike pricing).
3. **Import prep & registration services** (added 2026-08-01, scope refined later same day) — once a bike is sourced, Eugene handles delivery to Vienna, assembles the paperwork for Einzelgenehmigung/Typisierung, and coordinates the rest of the registration process. **What this does *not* include: Eugene personally performing hands-on mechanical prep work** — see Business model & scope change below, this needs to be resolved before the copy ships as originally drafted. See "Services: Import Prep & Registration" below for the terminology this content is built on.

The strategic logic: customers who get a bike sourced or a part found through Picaro Works become repeat customers for future parts and sourcing requests. The storefront is the top of that funnel.

## Business model & scope change (added 2026-08-01, later same day)
Two related decisions made in the same conversation as the legal question below — both change what's already been built (v1 design + first Claude Code pass both assumed the old scope):

1. **No cart/checkout anywhere, for any of the three lines.** Eugene does not want live commerce at this stage — everything becomes reserve-or-inquire. Spare Parts specifically: an in-stock item gets a "Reserve" action (holds the item, no payment collected online — presumably paid/collected in person); an out-of-stock or hard-to-find part uses the existing inquiry flow. **This removes the "Gewerbe timing vs. checkout" open decision** that used to be in the Legal section below — moot now, since there's no live payment collection to gate. The real inquiry backend already built (`submitInquiry` server action via Resend, see Current status) can likely be reused for "Reserve" too — same pattern, different label/type, rather than new infrastructure. The cart drawer, cart page, and checkout page already built per the v1 design need to come out of the Spare Parts flow. **In-stock vs. not** (the signal that decides Reserve vs. Inquire) should read from Medusa's built-in inventory quantity per variant — don't build custom stock tracking, Medusa's Admin Dashboard already covers this (see Product & inventory management below).
2. **Wrenching/restoration is not advertised on the public site.** Eugene is not a certified mechanic and is (correctly) concerned about the legal line between sourcing/coordination work and regulated vehicle-repair work in Austria — see Legal requirements below. Consequence worth flagging explicitly: **as currently scoped, "Import Prep & Registration" includes Eugene personally doing hands-on mechanical prep** ("mechanically preparing the bike so it passes technical inspection" — both in this doc and in the v1 design's registration-prep copy). That's the same category of activity as the wrenching he's now deliberately not advertising. Before this page ships, Eugene needs to decide: (a) reframe Registration Prep to cover paperwork, sourcing, and coordinating with a qualified mechanic/Prüfstelle for any actual mechanical work — not performing it himself — or (b) bring in a qualified partner (see gewerberechtlicher Geschäftsführer, below) if he wants to actually offer the hands-on side. Don't build the mechanical-prep-by-Eugene version of this page without an explicit go-ahead.

## Services: Import Prep & Registration (added 2026-08-01)
Reference for writing the sourcing/registration/inspection-prep content. Eugene is not a lawyer — copy should say "we prepare/assist," never "we guarantee registration." Final approval always rests with the registering authority (MA 46 in Vienna, or the relevant Landesregierung) and the inspection body.

- **Einzelgenehmigung / Typisierung** — individual approval needed to register an imported bike not already type-approved for Austria. If the bike was previously registered abroad, foreign papers (e.g. a German Fahrzeugbrief) usually cover the technical data; if missing or insufficient, a Gutachten from an accredited technical service or a specialist for historic vehicles can substitute.
- **§57a Begutachtung ("Pickerl")** — the periodic roadworthiness test, performed by ARBÖ, ÖAMTC, TÜV Austria, or another accredited Prüfstelle — never by Eugene. **Copy note (updated 2026-08-01): don't describe Eugene as mechanically prepping the bike** until the regulated-trade question above is resolved — describe his role as coordinating the process, assembling paperwork, and connecting the customer with the right specialist/Prüfstelle, not performing the mechanical work himself. A positive "Anmeldegutachten" (a registration-specific report, distinct from the recurring Pickerl) from one of those bodies or a Ziviltechniker meaningfully speeds up first-time registration.
- **Oldtimer / historic-vehicle path** — relevant for most of the classics Picaro Works deals in. A bike over 30 years old, listed on the BMVIT's "Approbierte Liste Historische Fahrzeuge," can register with historic plates: the recurring §57a check then falls to once every 2 years instead of annually, though usage is capped — 120 days/year generally, 60 days/year specifically for historic motorcycles — logged in a logbook-style record. Good content for a "why go through us" section: most classic-bike customers will want this path and won't know the details going in.
- **Not a checkout item.** This is quoted, bespoke work — don't model it as a Medusa product. It needs a real inquiry/contact flow (see Site Structure Gaps below — one doesn't exist yet).

## Design handoff v1 (added 2026-08-01)
Full-site, high-fidelity design pass covering all three revenue lines plus supporting pages. Lives in `design-handover/v1/` — **read `design-handover/v1/README.md` first**, then open `design-handover/v1/picaro-works-design.html` in a browser (self-contained, no server needed) side-by-side with `design-handover/v1/screenshots/`. That HTML file is ground truth for exact markup/CSS/copy; the README explains what maps to real Medusa commerce vs. what needs a new inquiry endpoint.

Key things it settles: exact copy for every page (don't paraphrase), the 3-card home layout (not 2 — supersedes the old grid-cols-2 note under Site Structure Gaps below), the four page routes needed (`/import-a-bike`, `/registration-prep`, `/workshop`, `/contact`), form field lists for every inquiry flow, and the mandatory registration disclaimer text. It is a design **reference** only — its cart/checkout/forms are simulated in local component state. Do not ship the HTML file itself; rebuild each screen in the real Next.js storefront, wiring Spare Parts to real Medusa cart/checkout and the three inquiry flows (Import a Bike, Import Prep & Registration, Contact) to a real backend endpoint (none exists yet).

`design-handover/design-tokens.md` (the older, shorter token seed doc) is still accurate for color/type/component-class values already applied to nav/footer/hero/homepage — the v1 README repeats and extends those same tokens for the new pages, so either doc is fine for tokens; the v1 README is authoritative for anything beyond tokens (layout, copy, forms, screens).

## Legal requirements before going live (added 2026-08-01, not legal advice)
Eugene asked about this separately from the design; capturing it here since it affects what "done" looks like for checkout and the inquiry forms. None of this is legal advice — confirm specifics with WKO Gründerservice (free for founders) or a lawyer before actually publishing.

- **Impressum — drafted 2026-08-02, ready to build.** Real copy (German, legally operative) is in `legal/impressum.md`. Build an `/impressum` route rendering this content — plain, readable typography is fine here, this doesn't need the full punk-poster treatment. Link it from the footer, reachable within 2 clicks of any page (currently just a stub line — replace with a real link).
- **Datenschutzerklärung (privacy policy) — drafted 2026-08-02, ready to build.** Real copy (German) is in `legal/datenschutzerklaerung.md`. Build a `/datenschutz` route rendering this content, linked from the footer next to the Impressum link. Both files include inline "Umsetzungshinweis" (implementation note) callouts for things to revisit later (ODR link once real Gewerbe + payments exist; DPA confirmation with Resend; English translation once bilingual routing is built) — read those, don't just copy the visible prose.
- **Real contact details (added 2026-08-02) — supersedes the placeholder contact block in `design-handover/v1/README.md`.** That doc's "Contact info block" (`Werkstatt Picaro · Hernalser Hauptstraße 12, 1170 Wien · hallo@picaroworks.at · +43 660 000 0000`) was placeholder text for the design mockup and is **not accurate** — use the real details below everywhere the site shows contact info (footer, Contact page, Impressum, structured data if any):
  - Eugene Borisenko
  - Gutenberggasse 23/7, 1070 Wien, Österreich
  - hey@picaro-works.at
  - +43 664 99200222
  - Domain is `picaro-works.at` (hyphenated) — the placeholder used `picaroworks.at` without the hyphen; don't mix the two.
- **Cookie consent banner** — required under §165 TKG only if non-essential tracking (PostHog) is live; equally-prominent Accept/Reject, nothing set before consent.
- **Gewerbe timing vs. checkout — resolved 2026-08-01.** No longer an open question: the cart/checkout is being removed entirely (see Business model & scope change above), so there's no live payment collection to gate behind Gewerbe registration in the first place.
- **Regulated trade question (added 2026-08-01) — Eugene's concern, and he's largely right to have it.** Vehicle repair in Austria isn't one uniform thing legally:
  - **Kraftfahrzeugtechniker (Handwerk)** — repair/"Instandsetzung" of vehicles (engines, chassis, electrical systems) is a **reglementiertes Gewerbe** (regulated trade). It requires a **Befähigungsnachweis** — typically a completed apprenticeship (Lehrabschluss) or Meisterprüfung — to run legally under your own name. Eugene doesn't have this, which is exactly why hands-on mechanical work (wrenching, and the mechanical side of "registration prep") isn't being advertised right now.
  - **"Wartung und Pflege von Kraftfahrzeugen" (Kfz-Service)** — maintenance/care, as distinct from repair — is its own separate **freies Gewerbe**: no Befähigungsnachweis required. Where exactly the line falls between "care/maintenance" and "repair/Instandsetzung" for a given task is not something to guess at — confirm with WKO before relying on it.
  - **Individuelle Befähigung** — Austria has a formal pathway (via usp.gv.at, "Feststellung der individuellen Befähigung") to qualify for a regulated trade by demonstrating equivalent skill/experience instead of holding the formal certificate. Worth knowing about given Eugene's existing hands-on workshop experience — not evaluated here, just flagging it exists as a possible future path.
  - **Gewerberechtlicher Geschäftsführer** — the standard Austrian workaround when the business owner isn't personally qualified for a regulated trade: designate someone who does hold the Befähigungsnachweis (e.g. a qualified mechanic, employed at least half of standard weekly hours) as the trade-law manager. Relevant if Eugene ever wants the business itself to offer hands-on mechanical work.
  - **Sourcing/trading (parts, bikes) and paperwork/coordination assistance are a different, much lower-risk category** — general commerce (Handel) is typically a freies Gewerbe, not tied to the Kfz-Technik qualification question at all. This is part of why leaning into sourcing + documents, and away from hands-on mechanical work, is the lower-risk path right now.
  - None of this is legal advice, and the exact boundary of what counts as "repair" for something like Pickerl prep specifically hasn't been confirmed with WKO — do that before finalizing the Registration Prep page copy.

## Why this specific build exists
This is a **real, production-grade build** (Medusa, not a static mockup) — a genuine commerce platform, built gradually. It is also going to be shown as a portfolio piece when Eugene is job-hunting as a PM, so execution quality matters beyond just this one business.

**Scope decision (2026-07-28): the fake-door demand-test framing is dropped for now.** The original plan instrumented every click/search/checkout as demand-validation data (PostHog autocapture, checkout-without-charge as a signal). Eugene decided to build this as a proper real storefront instead — normal product pages, real cart/checkout using Medusa's Manual Payment provider (since Stripe isn't wired up yet), no special demand-test instrumentation layer. The fake-door/demand-test approach may be revisited later, but it is not the current build target — don't reintroduce PostHog-as-demand-test framing or "every click is the product research" language unless Eugene brings it back up.

**Not deploying to production yet.** Legal requirements (Impressum, GDPR cookie consent, etc. — see below) will be sorted out before anything goes live, not before local development.

## Brand: "Picaro Works"
- Primary logo: `logo-badge.png` — a crow wearing a motorcycle helmet riding a cafe racer, arced "PICARO" wordmark above, "WORKS · CUSTOM GARAGE" below. This is the one to use in nav/header/footer.
- Secondary assets: `logo-wordmark.png` (hand-lettered "PICARO WORKS." lockup, decorative use only) and `logo-stamp-red.png` (red illustrated stamp — use sparingly, **do not overlap it with other logo marks**, that was tried once and looked cluttered/collided).
- Hero illustration: `hero-illustration.jpg`, a black-and-white illustrated rider piece, used as hero art.
- Colors: ink `#111111` (text/borders/buttons), paper `#f4f1ea` (background, warm off-white — not pure white), red `#c8202b` (accent/CTAs).
- Type: bold/black weight, uppercase, tight tracking for headings (`"Arial Black", "Helvetica Neue", Arial, sans-serif`); regular weight for body text.
- Tone: punk/garage poster energy — bold black borders (3–4px), hard-offset drop shadows (not blurred), thick rules between sections. Not a soft rounded SaaS aesthetic.
- A single-page static preview of this direction was already designed and **approved by Eugene** — use it as the visual reference for the storefront's home page redesign once you get to that stage.

## Tech decisions already made (don't relitigate without reason)
- **Backend:** MedusaJS v2, self-hosted (not Medusa Cloud — cost). Turborepo monorepo (`apps/backend`, `apps/storefront`) — see AGENTS.md.
- **Storefront:** Medusa's official Next.js starter, restyled with the brand above.
- **Local database:** Postgres.app (native macOS Postgres), chosen specifically because Neon's free-tier serverless Postgres kept cold-starting mid-setup during the interactive installer. Local DB is named `picaro_works`.
- **Production database:** Neon (managed Postgres) once actually deployed — free tier is fine until real traffic; revisit if checkout ever feels slow for a first-time visitor after an idle period.
- **Hosting (planned):** Railway, self-hosting both the backend and storefront as two services in one project — chosen over Medusa Cloud + Vercel primarily on cost.
- **Payments:** Not currently applicable — no live checkout as of 2026-08-01 (see Business model & scope change above). Medusa's built-in **Manual Payment** provider was the plan while checkout was still in scope; leaving this note in case checkout ever comes back later, but don't wire it up as active work right now.
- **Analytics:** PostHog, **EU Cloud region specifically** (not the default US region) — matters for GDPR since the business is in Austria. Standard product analytics, not demand-test instrumentation.
- **Legal (not yet done, must not ship without):** an Impressum page (required under Austrian law) and a GDPR cookie-consent gate in front of PostHog's tracking script. Not a blocker for local dev — only for going live.

## Product catalog
Spare parts listings (still Medusa products for catalog/inventory purposes — Honda CB750 carb kits, Kawasaki Z1 exhausts, etc.), but **not a cart/checkout item as of 2026-08-01** — see Business model & scope change above. Each listing gets a "Reserve" action if in stock, otherwise routes to the existing parts inquiry form. Import requests (bikes like the Honda CB400 Four, Kawasaki Z650, Yamaha SR400, Suzuki GS750) are inquiry-only, not a product catalog.

**Import prep & registration is not a product category** — it's inquiry-based content (see Services section above), not something with an add-to-cart price.

## Product & inventory management (added 2026-08-02)
Eugene asked whether he'll have a way to upload new parts, manage stock, and set prices himself, without needing a developer each time. **Yes — this is Medusa's built-in Admin Dashboard, not something that needs to be custom-built.** It's part of why Medusa was chosen as the backend in the first place.

- **Where:** `localhost:9000/app` locally (per `apps/backend/README.md`); a real URL once deployed to Railway. Needs an admin user created first if one doesn't exist yet — `pnpm medusa user -e <email> -p <password>` from `apps/backend`.
- **What it covers out of the box:** creating/editing products (name, description, photos, variants), setting prices per currency/region (including bulk price lists — useful later for wholesale/B2B if that ever comes up), and managing stock quantity per variant, across locations if that's ever needed. A spreadsheet-style bulk editor and CSV import exist for entering the catalog faster than one-by-one, which matters once there are more than a handful of SKUs.
- **How it connects to Reserve/Inquire:** the "Reserve" vs. "Inquire" decision on a Spare Parts listing (see Business model & scope change above) should be driven by the inventory quantity Eugene sets in the Admin Dashboard — quantity > 0 shows Reserve, 0 or no inventory record shows Inquire. No separate/custom stock-tracking system needed; the storefront just reads what's already in Medusa.
- **Not yet done:** `apps/backend/src/admin/` exists but is unmodified from the Medusa starter (just the i18n scaffold) — no custom widgets built, none currently needed. Flag this only if a future request needs something the stock dashboard doesn't cover (e.g. a custom "source region" field per part).

## Site structure gaps (added 2026-08-01)
Found while reviewing the current build against the expanded business scope — flagging so these don't get missed:
- **No real inquiry/contact form exists yet.** The "Request a Part" and "Request a Bike" CTAs (nav, hero, homepage offer cards) currently link to `/store` — the product catalog — not to a contact or request flow. Needed for both the Imports pillar and the new Import Prep & Registration pillar, since neither is a checkout item.
- **Homepage still has leftover fake-door-era copy.** The kicker above "Two ways to work with us" reads "What we're testing" — a holdover from the demand-test framing that PROJECT.md already says was dropped 2026-07-28. Needs updating regardless of the new services content.
- **Bilingual DE/EN not yet scoped.** A `language-select` component already exists in `modules/layout/components/`, which suggests locale infrastructure may be partially there — worth checking its current state before assuming a bilingual build starts from zero.
- **Homepage offer-card grid is 2 cards** (Spareparts / Imports), currently `grid-cols-2`. Adding Import Prep & Registration as a third card fits the existing `grid-cols-3` pattern already used in the "How it works" section below it — a low-risk structural change consistent with the current design.
- **Cart/checkout needs to come out of Spare Parts (added 2026-08-01).** The first Claude Code pass built real Medusa cart + checkout for Spare Parts per the v1 design (see Current status). That's now superseded — see Business model & scope change above. Replace "Add to Cart" with "Reserve" (in stock) using the same inquiry-style submission pattern already built for the other three flows; the cart drawer/page and checkout page should be removed from the Spare Parts user journey, not just left dormant.
- **Registration Prep copy needs a legal-scope pass (added 2026-08-01)** before it ships — see Business model & scope change and Legal requirements above. Don't ship the current "Eugene mechanically preps the bike" framing without confirming the regulated-trade question first.

## Current status (update this section as work progresses)
- [x] Business model decided
- [x] Brand identity designed and approved (single static preview page)
- [x] Hosting/stack decisions made (Medusa + Railway + Neon/Postgres.app + PostHog EU)
- [x] Node.js installed, Postgres.app installed and initialized locally
- [x] Scope decided: build as a real storefront now, fake-door demand-test framing deferred
- [x] `create-medusa-app` scaffold completed against local Postgres (`picaro_works` DB, seeded with demo data)
- [x] Full-site design v1 received and handed off (`design-handover/v1/`) — home, spare parts, cart, checkout, import a bike, registration prep, workshop, contact
- [x] Branding applied to storefront per v1 design — nav, footer, homepage, spare parts catalog, product detail, cart drawer/page, checkout all updated
- [x] **Cart/checkout removed from Spare Parts (2026-08-01)** — `/cart` and `/checkout` routes, the cart drawer, and all Medusa cart/checkout modules deleted from the storefront entirely (not just unlinked). "Add to Cart" replaced with "Reserve" everywhere (catalog cards and product detail page) — an inline Name/Email capture that submits via the existing `submitInquiry` server action (new `spare-parts-reserve` type), same pattern as the other inquiry flows. Recovered three shared components (`error-message`, `submit-button`, `country-select`) that the account module depended on out of the deleted checkout module, moved to `modules/common/components/`.
- [ ] PostHog wired into storefront
- [ ] Real product listings entered, demo/seed products removed (spare parts catalog is still Medusa's demo T-shirts/sweatpants — card styling and the Reserve flow both work against placeholder inventory. Brand filter chips from the v1 design weren't built since there's no brand facet on real data yet — the existing sidebar sort/option filters were restyled instead and can be swapped for chips once real categories exist.)
- [x] ~~Manual payment provider enabled for the region~~ — no longer needed, no live checkout (superseded 2026-08-01)
- [x] ~~Full checkout flow walked end-to-end locally~~ — no longer applicable, checkout removed (superseded 2026-08-01)
- [x] Registration Prep copy reframed (2026-08-01) — page subhead and the §57a info card now describe Eugene as coordinating paperwork and connecting customers with qualified specialists, not personally doing mechanical prep. Regulated-trade question with WKO is still open (see Legal requirements above) before this ships live.
- [x] Wrenching/restoration no longer advertised (2026-08-01) — homepage hero, offer cards, "how it works" copy, and the Workshop page's CTA and cross-sell line ("most people... end up back here for the restoration work") reworded to lead with sourcing/imports/registration rather than restoration-as-a-service. Workshop page kept as origin-story/about content, not a booking pitch.
- [x] New routes built: `/import-a-bike`, `/registration-prep`, `/workshop`, `/contact`
- [x] Real inquiry/contact form backend built — `submitInquiry` server action (`src/lib/data/inquiries.ts`) sends via Resend, used by all four inquiry forms (Import a Bike, Registration Prep, Spare Parts custom request, Contact). **Not yet functional** — needs `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, `INQUIRY_FROM_EMAIL` set in `apps/storefront/.env.local` (a Resend account + verified sending domain, or `onboarding@resend.dev` for local testing). Forms show a clear inline error until this is configured.
- [x] Stale "What we're testing" homepage kicker replaced; home offer-card grid updated from 2 to 3 cards (Spare Parts / Import a Bike / Import Prep & Registration)
- [ ] Bilingual DE/EN scoped — confirm whether `language-select` component already handles locale routing
- [ ] Pushed to GitHub
- [ ] Deployed on Railway
- [ ] Domain connected
- [x] Impressum content drafted (`legal/impressum.md`)
- [x] Datenschutzerklärung content drafted (`legal/datenschutzerklaerung.md`)
- [x] `/impressum` and `/datenschutz` routes built from the drafted content above, linked from footer
- [x] Real contact details (address/phone/email) applied everywhere the placeholder ones currently are — see "Real contact details" above
- [ ] Cookie consent banner added (only needed once PostHog goes live)
- [ ] Actually live and shareable

## A note on pace
This is being built gradually, in small verified steps — confirm each step works before moving to the next, rather than making large changes all at once and debugging a pile of failures later. Eugene will be pasting terminal output back for you to react to; assume errors are normal and expected, not a sign anything is fundamentally wrong.
