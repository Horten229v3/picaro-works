# Mobile layout spec (v1 additive)

Companion to [README.md](./README.md). Desktop (≥1024px) stays as documented in the README and `picaro-works-design.html`. This file defines **phone and tablet** layouts only.

**How to review:** open `picaro-works-design.html` in a browser, set the viewport to ~375px (or use DevTools device mode). The prototype includes a branded Menu drawer and responsive grids matching this spec.

**Storefront contract:** use the existing Tailwind screens in `apps/storefront/tailwind.config.js`:

| Token | Width | Role |
|-------|-------|------|
| default | &lt; 512px | Phone |
| `xsmall` | ≥ 512px | Large phone / small tablet |
| `small` | ≥ 1024px | Desktop multi-column layouts |
| `medium` | ≥ 1280px | Wide catalog (4 cols) + full nav links |

---

## Cart / checkout note (prototype vs storefront)

Cart and checkout UI have been **removed** from both the HTML prototype and the storefront. Spare Parts uses **Reserve** / Inquire only — no payment online (see `PROJECT.md`).

---

## Shared chrome

### Nav
- Sticky, paper `#f4f1ea`, 4px ink bottom border.
- **Below `small` (1024px):** logo left + **Menu** control (ink uppercase label or equivalent). Hide the horizontal link row.
- **At `small` and up:** full link row (Home → Contact). Account may stay visible in the header on desktop.
- **Drawer (hamburger):**
  - Full-bleed (or near full-width) **paper** panel — not Medusa dark glass / blur.
  - 4px ink border (or left border if slide-from-left).
  - Close `×` top-right.
  - Links: Arial Black, uppercase, **22–24px**, red 3px underline when active.
  - Optional Account link in the drawer.
  - Country / language selects (if present): full width, **no** `min-w-[320px]`.
- Horizontal padding: `16–20px` on phone, `40px` on desktop.

### Footer
- Stack on phone: brand → nav links (wrap) → © → legal line.
- Padding: `28px 20px` on phone vs `44px 60px` desktop.

### Shadows & overflow
- Phone: resting hard shadow **`4px 4px 0 #111111`** on frames/cards (desktop may keep 5–10px).
- Disable hover-lift translate on touch / narrow viewports (or keep hover only for `@media (hover: hover)`).
- Root layout: `overflow-x: hidden` so hard shadows never cause horizontal scroll.

---

## Type & spacing scale

| Element | Phone (&lt;512) | `xsmall` (≥512) | `small`+ (≥1024) |
|---------|-----------------|-----------------|------------------|
| Hero H1 | 32px | 40px | 60px |
| Page H1 | 28px | 32–36px | 48px |
| Section H2 | 22–24px | 26–28px | 28–36px |
| Body / subhead | 16–17px | 17–18px | 18–19px |
| Section vertical pad | 48–56px | 56–70px | 70–100px |
| Horizontal pad | 16–20px | 24–32px | 40–60px |

CTA buttons on phone: **full width**, stacked with 12px gap when two CTAs sit together.

---

## Per screen

### Home
- Hero: single column — copy, then illustration. Image uses reduced frame shadow on phone.
- Offer cards: **1 col** → **3 col** at `small`. (Stay 1 col through tablet; no forced 2-col mid-break.)
- How it works: **1 col** → **3 col** at `small`.
- Founder: stack photo then copy → two-col at `small`.
- Recent finds: **1 col** → **2 col** at `xsmall` → **3 col** at `small`.

### Spare Parts
- Header + filters full width above the grid.
- Catalog grid: **1 col** → **2 col** at `xsmall` → **3 col** at `small` → **4 col** at `medium`.
- Product cards: Reserve expand (name / email / submit) stacks full width inside the card — never a cramped half-width form on phone.
- “Request a part” form: field pairs **1 col** on phone → **2 col** at `xsmall` where the desktop design uses 2-up; make/model/year **1 col** on phone → **3 col** at `small`.

### Product detail (storefront only — not in HTML prototype)
- Stack: gallery → info → Reserve.
- Sticky bottom bar (if used): paper background, ink border-top, branded **Reserve** CTA — no cart language.
- When the sticky bar is visible, do not also show a competing primary Reserve in the scrolled-away actions region as a duplicate fixed control; in-page Reserve can remain in the document flow above the fold.
- Product meta tabs / grids: **1 col** on phone → **2 col** at `xsmall`+.

### Import a Bike
- Process band: **1 col** (stacked steps, light bottom borders) → **4 col** at `small`.
- Past hunts: **1 col** → **2 col** at `xsmall` → **3 col** at `small`.
- Form: same as Spare Parts inquiry (pairs collapse on phone).

### Import Prep & Registration
- Info cards: **1 col** → **3 col** at `small`.
- Form: pairs collapse on phone.

### Workshop
- Story + photo: stack → two-col at `small`.
- Photo strip: **1 col** → **3 col** at `small` (or 1 → 2 at `xsmall` → 3 at `small`).
- Values band: **1 col** → **3 col** at `small`.
- CTA band: horizontal padding `20px`; heading wraps; button full-width on phone.

### Contact
- Form + info card: **1 col** (form first, info card below) → **2 col** at `small`.

---

## Out of scope

- New brand colors or fonts
- Impressum / Datenschutz content
- Bilingual routing
- Reintroducing cart / checkout in the storefront

---

## Implementation checklist (storefront)

1. Brand side menu + switch hamburger at `small` (not `medium`)
2. Overflow-x + phone shadow utilities in `globals.css`
3. Home hero type / CTA / grids
4. Catalog 1-col + filter padding
5. PDP Reserve mobile bar + product-tabs 1-col
6. Inquiry / workshop / contact padding and mid-breakpoints
7. Spot-check 375 / 768 / 1280
