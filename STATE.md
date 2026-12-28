# GEGAZ Karting | Handover and verification ledger

**28 December 2026 · main · Stage 2 (Path A Cinematic Scrollytelling) + Stage 1 Audit Fixes**

Built on `8638ed1` across `site/` with 4 newly installed MIT global skills (`generate-icons`, `break-ui`, `improve-animations`, `choreograph`; zero shell hooks/binaries). All Stage 1 visual bugs resolved: restored real GEGAZ graphic logos (`GEGAZ_KART_Logo_transparent.webp` in Light, `GEGAZ_KART_Logo_dark.webp` in Dark) in Header (`156px` desktop / `104px` mobile), Mobile Drawer (`120px`), and Footer (`180px` desktop / `164px` mobile), removing `<svg class="brand-wordmark">`; removed `.band-dark` completely so Light Mode stays 100% genuinely light across every section (`#FFFFFF`, `#F5F5F0`, `#ECECE6`); deleted floating `<div class="heritage-crest-wrap">` from `/factory`; upgraded `/factory` mobile Hero to `4/3` below `768px`, placed `03`/`04` headings and copy before their 2-up photo grids on mobile, and standardized `03` year stamps (`2018` + `2023`); upgraded `/contact` dark-mode `SALIN` pill to white-on-pink (`#FFFFFF` on `#D9166F`, `4.89:1`), lifted Light inputs to `#FFFFFF` over `#ECECE6` cards, and scaled SVG map corner labels to `10.7px` rendered at `375px`; tightened `/` mobile telemetry-to-pillars gap to `61px` and rebalanced desktop `1440px` `.closing-inner` into a 2-column split; updated `/404` eyebrow to `404 / BATAS LINTASAN` (`404 / TRACK LIMITS`) with zero overlap between copy and ghosted `404`; added Modern Web Guidance scroll-fade mask on `/products` `375px` tab strip, aligned mobile `Estimasi Referensi` directly under the right value column, and matched `/business-package` estimator CTAs to slider width (`447px`). Built Path A Pure Photo Cinematic Scrollytelling (zero AI video, zero CDN): `/` sticky `100svh` scrubbed `01`–`05` Build Story (`3375`, `3362->3373`, `3139->3178`, `3162`, `157->2541`) with non-linear reading plateaus, GPU `clip-path`/`scale`, single `01-05` clickable/keyboard progress rail + `Lewati`/`Skip`, zero duplicate stems (`3164` Hero, `159`/`3339`/`3159` distinct product cards, `1901`+`1902` Turnkey), live `ID | EN` parity without scroll reset, compact mobile touch flow, and static 5-step `prefers-reduced-motion` stack; `/products` Tab `04` interactive scroll + pointer/touch + keyboard Before/After Wheel Rim Wipe (`3139` -> `3178`); `/factory` GPU `ScrollTrigger` Pull-Back reveal (`3431` -> `3353`, anchored `Sejak 2009` / `Since 2009`). Unified custom `24x24` sharp motorsport SVG icons across all routes, refined `choreograph`/`improve-animations` easing tokens (`--ease-out`, `--ease-in-out`, `--ease-drawer`), and passed dev-only `break-ui` stress testing (catching and fixing `.turnkey-media-pair` `min-height: 240px` mobile overflow).

- **Verification PASS:** `npm run build && npm run check` exit `0`; repo grep gate `0` hits (`1999`, `—`, `–`, `’`, `100vh`, `band-dark`, `heritage-crest`, `brand-wordmark`, `break-ui` strings); Chromium 154 CDP `36/36` views (`6` routes × `1440`/`768`/`375` × Light/Dark: `0` overflow, `0` broken images, `0` `<44px` tap targets, `0` dark sections in Light, `0` duplicate stems per route, `0` console/network errors); fresh captures in `anti-slop/stage2-2026-12-28/`; Lighthouse CLI (`10/10` runs): Desktop **`100` Perf / `100` A11y / `100` BP / `100` SEO (`CLS 0`)** on all 5 routes; Mobile **`98–100` Perf / `100` A11y / `100` BP / `100` SEO (`CLS 0`)** (`/` `98`, `/products` `100`, `/business-package` `99`, `/factory` `98`, `/contact` `100`).

**28 December 2026 · main · Visual Elevation, Bilingual Copy Polish & Critical 2009 Factual Fix**

Built on `15ebcc5` across `site/` and repo docs: corrected GEGAZ founding year to **`2009`** repo-wide (`0` occurrences of the old year, `0` em/en dashes, `0` curly apostrophes verified via repo-wide `rg`). Visual elevation: surfaced `Pabrik & Profil` (`/factory`) in desktop nav, replaced small header/drawer/footer raster logos with minimalist monochrome SVG wordmark (`GEGAZ / KARTING · EST. 2009` + Racing Pink slash; illustrated raster crest preserved in `/factory` Section 04), unified spot hierarchy on Racing Pink (`#D9166F`/`#F43F8E`, retiring competing cyan ticks), removed permanent footer underlines (hover/focus only) and neutralized `© 2026`, added full-bleed dark `#08111F` workshop anchor band on Home `#galeri-pabrik` + global photo grading, added `Permissions-Policy` to `site/public/_headers`, swapped Home Hero to full-kart lineup `circuit/157` (`4:3` mobile AVIF crop) with compact 3-line desktop H1 and framed 4-column telemetry (`RP 35 JT`, `50 UNIT/BLN`, `OD 32 MM`, `SEJAK 2009`), deduplicated Home metrics, fixed flush-left reels (`0 px` indent) + dark glass lightbox badge + framed nav + segmented progress bar on Home & Factory, added horizontal `mask-image` marquee edge fades + framed pause toggle, aligned all 3 Home product cards with `Lihat spek ->` / `View specs ->`, redesigned `404` with oversized ghosted `404` numeral & verified Light renders Light + Dark renders Dark, upgraded `/products` (balanced 5-cell telemetry, uniform 1-photo split rhythm + `.spec-chips`, `01-05` mobile scroll-rail tabs, exception-only `Estimasi Referensi` table pills + compact 2-column mobile table), `/business-package` (styled configurator card with clickable `10/15/25/50` ticks + dynamic `%` capacity bar, distinct 2x2 `.scope-matrix` vs connected `.process-timeline`, asymmetric `.shipping-bento` with muted/cropped truckbed framing), `/factory` (`2017 - 2018` archival grading + year stamps, bold `15 UNIT` / `EST. 2009`, museum captions on `#3431`/`#3621`, compact 2-col mobile photo pairs), and `/contact` (merged `+62 815 1197 7397` row with `WhatsApp`/`Call` pills, equal-height cards, lifted Light form inputs, wide WhatsApp submit CTA with icon, styled `.location-card` with SVG coordinate grid/pin and copyable `-6.296392, 107.181776` badge). Bilingual copy de-duplicated and polished (`bemper`, `suku cadang`, `powder coat`, `siap jalan`, `OD 32 mm`, `4-stroke`, `IDR 35M`, natural EN wording).

- **Owner Action / Follow-up Recommendations:**
  1. **Two fresh owner phone shoots recommended:** (a) a clean 3/4-angle full kart hero shot (outdoor/pit lane, unobstructed silhouette) to replace the crowded pit-lineup hero, and (b) an actual Cadet `160 cc` unit photo so the Cadet card no longer needs the rental-fleet footnote.
  2. **Workshop EN terminology check:** confirm whether `"gearbox matic"` should read `"automatic gearbox"` (currently used in EN) or `"automatic clutch"` in English technical copy.
- **Verification PASS:** `npm run build && npm run check` exit `0`; `antislop after` CSS gate `0` box-shadows / `0` background gradients / `0` CDN; Chrome DevTools MCP `30/30` matrix (`1440`/`768`/`375` x Light & Dark, `0` overflow, `0` CLS, `0` broken images, `0` stuck `opacity: 0`, `0` `<44px` tap targets, `0` console errors/warns) + `404` verified Light (`rgb(245, 245, 240)`) and Dark (`rgb(8, 17, 31)`) + reduced motion; captures saved to `anti-slop/elevation-2026-12-28/`. Lighthouse CLI `13.9.1` (`10/10` runs): Desktop `100` Perf / `100` A11y / `100` BP / `100` SEO (`CLS 0`) across all 5 routes; Mobile `94-99` Perf / `100` A11y / `100` BP / `100` SEO (`CLS 0`).

**28 December 2026 · main · Kinetic Phase 3 of 3 (View Transitions, Fleet Estimator, Magnetic CTA & Final Audit)**

Built on `8b67ec4` inside `site/`: verified cross-document `@view-transition { navigation: auto; }` across all 5 routes with persistent `.site-header` (`view-transition-name: site-header`, disabled under `prefers-reduced-motion: reduce`), updated `/business-package` fleet estimator (`10-50` step `5`, default `10`, `qty × Rp 35 juta`, explicitly labeled `"Estimasi unit saja (paket lengkap via WhatsApp)"` / `"Unit estimate only (full package via WhatsApp)"`, capacity `50 unit/bulan`, pre-filled `wa.me/6281511977397` CTA in active `ID`/`EN` preserving quantity), and added restrained desktop-only magnetic hover (`<= 6 px / 4 px` via `gsap.quickTo`, gated on `(hover: hover) and (pointer: fine)` and disabled on mobile touch and reduced motion) on `.btn-primary`. Final audit **PASS**: `antislop after` `0` issues (`0` em-dashes, `0` box-shadows/gradients, `0` CDN, `0` unapproved images), Chrome DevTools MCP `30/30` sweeps (`5` routes × `1440`/`768`/`375` × Light+Dark, `0` overflow, `0` CLS, `0` broken images, `0` `opacity: 0` stuck, `0` console errors/warnings), reduced-motion fallback verified, unknown route returns HTTP `404` with `noindex` and bilingual `404.html`, captures in `anti-slop/kinetic-phase3/`. Lighthouse CLI `13.9.1` (`10/10` runs across all 5 routes × Mobile & Desktop): Perf `96-100`, A11y `100`, Best Practices `100`, SEO `100`, `CLS 0`.

**28 December 2026 · main · Kinetic Phase 2 of 3 (ScrollTrigger Narrative, Reels & Inner Polish)**

Built on `397c80d` inside `site/`: added `ScrollTrigger` pinned hero stage into capability strip (`>= 768 px`, `200 px` scrub distance, unpinned native touch on mobile), staggered product card reveals + `±24 px` photo parallax across Home and inner feature frames (`/products`, `/business-package`, `/factory`), Home `#galeri-pabrik` horizontal scroll-snap filmstrip reel (`01/04`, `Prev`/`Next` `>= 44 px`, keyboard arrows, native `<dialog>` lightbox with `Tutup`/`Close`, `Escape`, backdrop dismiss, and focus return), generalized `site/reel.js` for both Home (`01/04`) and Factory (`01/05`), Honda highlight reveal (`--honda-rule` Racing Pink datum bar + staggered copy), MWG `animate-to-from-top-layer` `<dialog>` + `allow-discrete` products tab cross-fade with `ID <-> EN` indicator resync, and infinite client marquee hover/focus/button pause. Chrome DevTools MCP verified `1440`/`768`/`375` Light+Dark, reduced motion (no pin/parallax/marquee, static intact), and click-through across all 5 routes (`anti-slop/kinetic-phase2/`, `0` console errors/warnings, `0` broken images, `0` stuck `opacity: 0`, `0` overflow, `CLS 0`). Lighthouse CLI `13.9.1`: Home Mobile **`96`/100/100/100** (`LCP 2.3 s`, `CLS 0`), Home Desktop **`100`/100/100/100** (`LCP 0.8 s`, `CLS 0`), Products Mobile **`100`/100/100/100** (`LCP 1.1 s`, `CLS 0`), Factory Mobile **`100`/100/100/100** (`LCP 1.9 s`, `CLS 0`). Stopped after Phase 2.

**28 December 2026 · main · Kinetic Phase 1 of 3 (GSAP + ScrollTrigger + Lenis)**

Built on `936025d` inside `site/`: installed `gsap@3.15.1` (`ScrollTrigger`) and `lenis@1.3.32` via `npm` and bundled locally by Vite (zero CDN; dynamically imported after first paint as `motion-*.js` so render-blocking `main-*.js` stays `15.09 kB` / `5.70 kB` gzip). Lenis smooth scroll is synced to `ScrollTrigger` via `gsap.ticker` and fully disabled under `prefers-reduced-motion: reduce`. Implements `h1` line-mask reveal (`80 ms` stagger, clean text-node restore), hero photo `1.05 -> 1` scale settle, `2 px` Racing Pink scroll progress rail (`scaleX`), one-shot tabular count-up (`35`/`50`/`32`/`15` with reserved `.count-slot` width), and `ScrollTrigger` section reveals with zero `LIHAT DETAIL` links on home product cards. Chrome DevTools MCP verified `1440x900` and `375x812` in Light and Dark (`anti-slop/kinetic-phase1/`), EN toggle, `prefers-reduced-motion: reduce` (Lenis off), JS-disabled fallback (all visible, `0` stuck `opacity: 0`, `0` CLS, `0` overflow), and all 4 inner routes with `0` console errors/warnings. Lighthouse CLI `13.9.1` on `/` scored **Mobile `95` Perf / `100` A11y / `100` BP / `100` SEO** (`LCP 2.3 s`, `CLS 0`, `TBT 200 ms`) and **Desktop `100` / `100` / `100` / `100`** (`LCP 0.6 s`, `CLS 0`, `TBT 0 ms`). Stopped after Phase 1.

**29 December 2026 · main · kinetic update**

Starting from `019d866`, the site adds motion with static fallbacks, a five-photo factory reel, tab transitions and a bilingual fleet estimator. The home lineup no longer has a bottom row of detail links. [Browser and Lighthouse checks](anti-slop/kinetic-2026-12-29.md) cover the five routes, both themes and languages, and both motion preferences.

**29 December 2026 · main · Cloudflare Pages preview update**

The owner requested an automatic preview release from main at https://gegaz-web.pages.dev. The home page now uses the 3164 chassis photo, aligns all three desktop product titles and displays six sourced client logos. The cover, custom 404 and Cloudflare headers ship at the distribution root. Use a new asset filename when replacing images or fonts with a one-year immutable lifetime.

[Review screenshots](anti-slop/2026-12-29/) cover hero, lineup and clients at 1440 and 375 px in both themes. Chrome DevTools MCP checked 24 local page, size and theme combinations including the 404 page. ID and EN had zero horizontal overflow. Zero broken images, console errors or warnings. The mobile home Lighthouse run scored 96 Performance, 100 Accessibility, 100 Best Practices and 100 SEO.

**28 December 2026 · Fase 4 original local verification**

Owner authorized Fase 4 directly on main from `95f4c43`. The next release action is owner review of the production captures. No Cloudflare deployment or DNS changes in this phase.

## 1. Fase 4 baseline

- [DESIGN.md](DESIGN.md) records the twice-locked Racing Pink decision. Light uses `#D9166F`, dark uses `#F43F8E` for spot accents. White on `#D9166F` is the shared primary CTA in both themes, measured at 4.89∶1.
- Truly light means every section follows the light palette, including the masthead, factory proof, closing CTA and footer. Header, mobile menu and footer switch between the transparent light and outlined dark WebP logos.
- Vite produces five static routes from [site](site/README.md) with a shared HTML layout, self-hosted fonts, approved responsive WebPs, canonical and OG tags. The source collection remains intact. The build publishes referenced files only.
- ID and EN, light and dark persist independently. The 18 product specifications carry 16 factory labels and two reference estimates. Photo references and internal confirmations are absent from the public table.
- WhatsApp +62 815 1197 7397, icad.albanna@gegazgokart.com, Mulai dari Rp 35 juta, workshop in Sertajaya at -6.296392, 107.181776. The historic rental track is closed.

### Verification

| Check | Production result |
| --- | --- |
| Chrome DevTools MCP stdio | 5 routes × 3 sizes × 2 themes. No horizontal overflow, console errors, warnings, failed requests, broken images or visible targets below 44 × 44 px. |
| Lighthouse CLI 13.9.1 | All five pages scored 100 Performance, 100 Accessibility, 100 Best Practices and 100 SEO on both mobile and desktop presets. |
| DevTools MCP Lighthouse 13.8.0 | Desktop Accessibility, Best Practices and SEO all 100 on all five pages. Performance excluded by this tool. |
| Contrast | All 19 text pairs passed. Estimated peak spot coverage 6.36%. |
| Antislop after | Four blocks passed. [Report](anti-slop/audit-001-2026-12-28.md), [screenshots](anti-slop/shots/), [viewport results](anti-slop/views.csv), [contrast](anti-slop/contrast.csv), [Lighthouse](anti-slop/lighthouse.csv). |

Scores are local lab observations with the default language and theme. Link destinations were checked against the approved brief. External service availability, real messages, live share previews and physical-device verification remain outside this local build.

---

## 2. Commit History (Fase 3 Alignment)

| Stage | Commit | Scope |
| :--- | :--- | :--- |
| Fase 3 Initial | `ade67c6` | Dual-theme upgrade on `home-v4` + 4 inner mockup pages |
| **Stage A** | `75c7b67` | Align `DESIGN.md`, `mockup/gegaz-theme.css`, `mockup/home-v4.html` Dual-Theme v2.0 Racing Pink rhythm, oversized `Chakra Petch` metrics (`RP 35 JT`, `50 UNIT/BLN`, `OD 32 MM`, `15 UNIT`), MWG `color-scheme`, zero gradients, and `home-v4` light/dark `1440`/`768`/`375` screenshots |
| **Stage B** | `95f4c43` | Align all 4 inner pages (`products.html`, `business-package.html`, `factory.html`, `contact.html`) + `mockup/gegaz-shell.js` + `STATE.md`: photo disclosures, 4-group 18-row spec table + 2 WA buttons, factory 5-photo fabrication rail (`3383`) + 4-photo 2017-2018 archive (`3338`) + `15 UNIT`/`2009`/`2026` spot markers + dark-only footer logo, contact `aria-invalid` + first-invalid focus, complete ID/EN i18n parity (`0` missing, `0` drift), and `1440`/`768`/`375` light+dark screenshots for all 4 inner pages |

---

## 3. Verified Mockup Surface (5 Pages)

| Page | File | `data-i18n*` Keys (ID/EN) | Images | Viewports Captured (`light` + `dark`) | Console Errors |
| :--- | :--- | :---: | :---: | :--- | :---: |
| Home | `mockup/home-v4.html` | 92 (`0` missing, `0` drift) | 15 | `1440` (full+fold), `768`, `375` (full+fold) | `0` |
| Products | `mockup/products.html` | 130 (`0` missing, `0` drift) | 20 (`0` broken across all 5 tabs) | `1440`, `768`, `375` | `0` |
| Business Package | `mockup/business-package.html` | 67 (`0` missing, `0` drift) | 10 (`0` broken) | `1440`, `768`, `375` | `0` |
| Factory & Heritage | `mockup/factory.html` | 50 (`0` missing, `0` drift) | 19 (`0` broken) | `1440`, `768`, `375` | `0` |
| Contact | `mockup/contact.html` | 50 (`0` missing, `0` drift) | 5 (`0` broken) | `1440`, `768`, `375` | `0` |

Shared assets: `mockup/gegaz-theme.css`, `mockup/gegaz-shell.js`.

---

## 4. Fase 3 mockup verification (historical)

- **Chrome DevTools MCP (stdio, headless Chromium):**
  - All 5 pages checked at `1440x900`, `768x1024`, and `375x812` in both `light` and `dark` modes: `overflowX = 0`, `smallTargets (<44px) = 0`, `gradients = 0`, `emDashes = 0`, `masterLogo = 0`, `optionalRacing = 0`, `forbidden3419 = 0`, `console errors/warnings = 0`.
  - Interactive click-through verified: `themeToggle` (`light -> dark -> light`, `<meta name="color-scheme">` + `localStorage`), `langToggle` (`id <-> en`, `<html lang>` + `<h1>` text swap), `Produk` Popover API (`:popover-open` + `aria-expanded`), `products.html` 5 WAI-ARIA hardware tabs (click + `ArrowRight` keyboard + all 20 images `naturalWidth > 0`), `products.html` FAQ `<details>`, `factory.html` `375x812` mobile drawer (`#menu-open` -> focus `#menu-close` -> `Escape` -> focus `#menu-open`), `contact.html` empty form submit (`data-state="error"`, `aria-invalid="true"` on `#f-name`/`#f-topic`/`#f-msg`, auto-focus `#f-name`).
- **WCAG AA Contrast (`antislop-human/contrast-check.py`):**
  - All 26 text color pairings PASS `>= 4.5:1` (`4.64:1` to `18.91:1`); all 3 non-text UI hairline/border pairings PASS WCAG 1.4.11 `>= 3.0:1` (`3.31:1`, `3.88:1`, `4.23:1`).
- **Anti-Slop (`miqdadbadjuber/anti-slop`, mode `after`):**
  - Full 4-block Delivery Gate **PASS** across all 5 pages (`0` FAIL items).

---
