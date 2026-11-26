# AGENTS.md — Talaba Landing Page

Landing page for the student organization **الطلبة الجامعيون القراريون** ("Talaba").
Workflow is **brand-first**: the visual identity is defined in `Brand Identity/` and mirrored
into a Penpot design file via the Penpot MCP before any page code is written.

There is no app code / `package.json` yet. The first deliverable (done) is the Penpot brand
guidelines deck + design library. The landing page itself is the next step.

## Directory map

```
talaba_landing_page/
├─ opencode.json            # opencode config; enables the `penpot` remote MCP (contains a user token — treat as secret, never copy into docs/code)
├─ AGENTS.md
└─ Brand Identity/
   ├─ Brand Identity.pdf    # 29-page Arabic brand book (A4 landscape, 1400×990 pt). Source of truth for rules.
   ├─ Original Brand Identity.ai / Vector - Brand Identity.ai / Post Social Media.psd  # editable sources
   ├─ Fonts/
   │  ├─ ExpoArabic/        # Arabic brand font (NOT on Google Fonts / not in Penpot's catalog)
   │  └─ IBMPlexSans/       # Latin brand font + IBM Plex Sans Arabic + condensed variants
   └─ Logo/
      ├─ SVG/               # vector logos (see below)
      ├─ PNG/               # raster logos
      └─ Profile Social Media/  # square avatar JPGs (blue bg, white icon)
```

## Brand system (exact values — do not invent or substitute)

### Colors
Primary (30%): `#1B3BAF` (academic blue, male-facing) or `#A73580` (magenta, female-facing).
Accents (10%): `#2D5A27` `#3D9970` `#D4D925` `#00CED1` `#FF851B` `#E2B062`.
Neutrals (60%): `#FFF0E6` (cream) `#FFFFFF` `#D3D3D3` `#75787B`.
Support: text ink `#272425`, decorative gold `#D4AE67`, feedback red `#CB2228`, blue tint `#E8EAF6`.
Ratio rule: 30% primary / 60% neutral / 10% accent.

### Typography
- **Arabic = Expo Arabic** (local TTFs only). Each weight is a *separate family*:
  | File | CSS font-family | Weight |
  |---|---|---|
  | `ExpoArabic-Light.ttf` | `Expo Arabic Light` | 300 |
  | `ExpoArabic-Medium.ttf` | `Expo Arabic Medium` | 500 |
  | `ExpoArabic-SemiBold.ttf` | `Expo Arabic SemiBold` | 600 |
  | `Expo Arabic Bold.ttf` | `Expo Arabic` | 700 |
- **Latin = IBM Plex Sans** (Regular 400 / Bold 700 used in the book). `IBMPlexSansArabic-*` also shipped.
- In **Penpot**, Expo Arabic is unavailable; **IBM Plex Sans Arabic** is the agreed stand-in
  (flagged as temporary in the deck). For web code, self-host the Expo Arabic TTFs via `@font-face`.

### Logo
Icon = open book + mihrab/star + up-right arrow + flower, in `#1B3BAF`.
Wordmark = «الطلبة الجامعيون القراريون». Never retype the wordmark as live text — use the SVG artwork.
SVG assets (`Logo/SVG/`):
- `Brand Identity.svg` — icon only
- `Brand Identity-30.svg` — vertical lockup (icon above 2-line wordmark)
- `Brand Identity-31.svg` — horizontal lockup (wordmark left, icon right)
- `V1.2 …` variants are near-duplicates; prefer the non-V1.2 files.
Rules (from the PDF): clear space ≥ width of the letter «ق»; min width 2 cm print / 150 px digital;
Arabic correspondence → top-right, visual ads → centered; keep contrast with background.
Variants: full-color, single-color, inverted white. Don'ts: recolor, stretch, rotate, shadow,
busy background, low opacity.

### Pattern
Gold (`#D4AE67`) interlocking-circle / mihrab line pattern on blue or cream. Recreated in the
Penpot cover/closing as overlapping stroked ellipses.

## Penpot MCP

- Configured in `opencode.json` (`mcp.penpot`, remote). **Do not commit or echo the user token.**
- The plugin tab must be **focused/active** or Chrome suspends it ("no heartbeat" errors).
  If suspended: focus the Penpot tab, click the canvas, or add `design.penpot.app` to Chrome
  Memory Saver "always keep active". Reconnect the MCP plugin if needed.
- Current file: `New File 1` (id `7d3e61e0-34c6-81f6-8009-0005605420fc`), page **"Brand Guidelines"**.
  Rename the file in the Penpot UI (plugin API cannot rename files).
- Built assets in the file's local library:
  - Components: `Logo/Icon`, `Logo/Vertical`, `Logo/Horizontal`, `Logo/Wordmark` (+ `… White` each).
  - 16 color styles (`Brand/Blue`, `Accent/*`, `Neutral/*`, …), 10 typography styles, token set `core`
    (color.*, space.*, radius.*).
  - 14 guideline boards named `01 · الغلاف` … `14 · الخاتمة`, laid out on a 4-col grid (1500×1090 pitch).
- Plugin API gotchas learned:
  - `createShapeFromSvg` adds a `base-background` rect — remove it.
  - Component instances are **boards**; `board.resize` does NOT scale children. To scale a logo,
    resize the inner **group**, or place into a clipping board. Verify with `export_shape`.
  - Text: set `direction:"rtl"`, `align:"right"` for Arabic; `growType:"auto-height"` after `resize`.
  - Layout/scaling is async — `await penpot.waitForLayoutUpdate()` before reading bounds or exporting.

## Conventions for agents

- Arabic-first, RTL. Keep exact brand hexes; never pick default black/white when a brand value exists.
- Use the logo SVGs / Penpot components, not typed approximations.
- Read the PDF (render pages via a browser/PDF viewer) before changing brand rules; it is the source of truth.
- Verify Penpot work visually with `export_shape`, not just returned bounds.
## Web app (Astro landing page)

Astro 7 static site (RTL Arabic) deployed to Cloudflare Pages. `/` is the landing page;
`/articles` is a coming-soon page (`noindex`, excluded from the sitemap).
All CTAs link to **https://app.talaba.org**. `site` in `astro.config.mjs` is
`https://talaba.org` — update it if the production domain differs.

Commands:
- `npm install`
- `npm run dev` · `npm run build` · `npm run preview` · `npm run check`
- `npm run fonts` — convert brand TTFs to WOFF2 in `public/fonts` (wawoff2)
- `npm run partners` — download/optimise partner PNGs into `src/assets/partners`
- `npm run og` — regenerate `public/og.png`

Structure:
- `src/pages/index.astro`, `src/pages/articles.astro`
- `src/components/` — Header, Hero, Stats, About, Vision, Partners, Join, Footer, Flower, Arrow
- `src/data/content.ts` — copy, stats, pillars, partner tiers, socials
- `src/styles/global.css` — brand tokens, WOFF2 `@font-face`, utilities
- `public/logo/` (SVGs), `public/fonts/` (WOFF2), `public/og.png`, `public/_headers`, `public/robots.txt`
- `src/assets/partners/` — optimised logos rendered with Astro `<Image>` (WebP)
- `scripts/` — `build-fonts.mjs`, `fetch-partners.mjs`, `make-og.mjs`

Cloudflare Pages:
- Build command `npm run build`; output directory `dist`.
- Node 22.23.4 via `.nvmrc` / `.node-version` (matches Cloudflare v3 and Astro 7).
- `public/_headers` caches `/_astro/*`, `/fonts/*`, `/logo/*` long-term.
- `@astrojs/sitemap` generates `sitemap-index.xml`; `/articles` is filtered out and disallowed in `robots.txt`.

Content: season 2026/2027 stats (451/42/22/22/9), 2030 vision (1000/40), values,
governance, real partner tiers (رسميون/ذهبيون/فضيون), socials. Brand sources stay in `Brand Identity/`.