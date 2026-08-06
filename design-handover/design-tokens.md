# Picaro Works — Design Tokens Handover

Seed doc for picking up visual/design iteration on the Picaro Works storefront in a fresh conversation (e.g. artifact/mockup-based design work), without needing the full build history. Picaro Works is a small Vienna motorcycle workshop's real Medusa storefront (spareparts + bike imports); the brand direction is punk/garage-poster — bold black borders, hard-offset drop shadows, thick rules, uppercase display type. Not a soft, rounded SaaS look.

## Color tokens

Defined in `tailwind.config.js` (`theme.extend.colors`):

| Token | Hex | Use |
|---|---|---|
| `ink` | `#111111` | Text, borders, buttons, dark sections |
| `paper` | `#f4f1ea` | Page background (warm off-white, not pure white) |
| `brandred` | `#c8202b` | Accent — CTAs, kickers, highlights |

## Type tokens

- **Display** (`font-display` / `.picaro-heading`): `"Arial Black", "Helvetica Neue", Arial, sans-serif` — bold/black weight (900), uppercase, tight letter-spacing (`-0.01em`). Used for all headings.
- **Body**: Tailwind's existing `sans` stack (Inter-based), unchanged from the Medusa starter default.

## Component CSS classes

Defined in `src/styles/globals.css`, verbatim:

```css
body {
  background-color: #f4f1ea;
  color: #111111;
}

.picaro-heading {
  font-family: "Arial Black", "Helvetica Neue", Arial, sans-serif;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: -0.01em;
}

.picaro-btn {
  display: inline-block;
  padding: 15px 26px;
  font-weight: 800;
  text-transform: uppercase;
  font-size: 13px;
  letter-spacing: 0.06em;
  border: 2px solid #111111;
  border-radius: 2px;
  transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease;
}

.picaro-btn-primary {
  background: #c8202b;
  color: #fff;
  border-color: #c8202b;
}
.picaro-btn-primary:hover {
  background: #a3181f;
  border-color: #a3181f;
}

.picaro-btn-outline {
  background: transparent;
  color: #111111;
}
.picaro-btn-outline:hover {
  background: #111111;
  color: #f4f1ea;
}

.picaro-frame {
  border: 4px solid #111111;
  background: #fff;
  padding: 14px;
  transform: rotate(2deg);
  box-shadow: 14px 14px 0 #111111;
}
```

## Brand assets

All in `apps/storefront/public/`:

| File | Usage |
|---|---|
| `logo-badge.png` | Primary logo — crow-in-helmet on a cafe racer. Used in nav and footer. |
| `logo-wordmark.png` | Hand-lettered "PICARO WORKS." lockup. Decorative use only, not currently placed anywhere live. |
| `logo-stamp-red.png` | Red illustrated stamp accent. **Currently unused** in the live storefront — available if design work finds a spot for it. Don't overlap it with other logo marks; that collided visually in an earlier draft. |
| `hero-illustration.jpg` | Black-and-white illustrated rider piece. Used in the homepage hero, wrapped in `.picaro-frame`. |

**Original design sources** (for historical reference, not live code):
- Approved static HTML preview: `picaro-works-preview.html`
- Brand token notes: `picaro-works-build-kit/branding/brand-tokens.md`
- Original Tailwind/CSS handoff notes: `picaro-works-build-kit/branding/tailwind-and-css-additions.md`

  All under: `~/Library/Application Support/Claude/local-agent-mode-sessions/dda7a8db-31c1-4443-bd03-1a40fc254948/d43dc79f-ea7c-4202-9954-b242563b55e2/local_fc7b3bbb-7a75-4731-93f6-630eb65d8a89/outputs/` (ephemeral session path — may not exist anymore; the tokens above are the durable record).

**Full-site design v1** (added 2026-08-01, covers everything beyond just tokens — new pages, exact copy, form fields, screens): `design-handover/v1/README.md`, alongside the live HTML reference and screenshots in that same folder. This is the one to hand Claude Code for anything beyond the nav/footer/hero/homepage work already done.

## Where these tokens are currently applied

- `src/modules/layout/templates/nav/index.tsx` — header, nav links, CTA button
- `src/modules/layout/templates/footer/index.tsx` — footer layout and links
- `src/modules/home/components/hero/index.tsx` — homepage hero
- `src/app/[countryCode]/(main)/page.tsx` — homepage sections (offer cards, how it works, workshop strip)

Product listing, cart, and checkout pages still use the default (unbranded) Medusa starter styling — not yet touched.
