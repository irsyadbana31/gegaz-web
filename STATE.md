# STATE.md — `gegaz-web` Handover & Verification Ledger

**Last updated:** 2026-12-28 (WIB)
**Branch:** `main` (`origin/main`)
**Current Phase:** Fase 3 Complete (Stage A + Stage B) — **Awaiting Owner ACC before Fase 4**
**Fase 4 Status:** **NOT STARTED** (blocked on explicit Owner ACC per `AGENTS.md` / `STEP-BY-STEP.md`)

---

## 1. Locked Design & Content Baseline

- **Theme System:** Dual-Theme v2.0 (`DESIGN.md`) — Light Mode default (`#F7F9FC` / `#FFFFFF`) + Dark Mode toggle (`#090D14` / `#111827`, `localStorage` key `gegaz-theme`), contextual always-dark Navy bands (`#08111F` Deep Navy Hero/Closing CTA/Footer, `#0B1F3A` Factory Navy), single spot-color **Racing Pink** (`#D9166F` Light / `#F43F8E` Dark, `< 10%` viewport), cyan restricted strictly to `2px` structural datum hairlines and `:focus-visible`.
- **Modern Web Guidance:** `:root` mirrors `<meta name="color-scheme">` via `:root:has(> head > meta[name="color-scheme"][content="..."])`; always-dark bands set `color-scheme: only dark;`; Popover API (`popover="auto"`) + CSS Anchor Positioning fallback on `Produk` nav menu.
- **Logo Discipline:** Auto-swap `GEGAZ_KART_Logo_transparent.webp` (Light) / `GEGAZ_KART_Logo_dark.webp` (Dark) in header & mobile drawer; `GEGAZ_KART_Logo_dark.webp` exclusively in Deep Navy footer across all 5 pages. Zero `GEGAZ_KART_Logo_Master.webp`.
- **Surface Hygiene:** `0` CSS gradients, `0` `box-shadow`, `0` neon glow, `backdrop-filter: blur(8px)` on 1 element only (`.site-header`), `0` em dashes (`—`), `0` `optional-racing/` photos, `0` `#3419` / `#4114`.
- **Factual Anchor:** Starting price `Mulai dari Rp 35 juta` / `Starting from IDR 35M`, capacity `50 unit/bulan`, tube `OD 32 mm`, Honda event `15 unit`, heritage `1999`, workshop Sertajaya Cikarang (`https://maps.app.goo.gl/67yAuAZ6egbiyxzc6?g_st=ac`), WhatsApp `+62 815 1197 7397`, bilingual `ID | EN`.

---

## 2. Commit History (Fase 3 Alignment)

| Stage | Commit | Scope |
| :--- | :--- | :--- |
| Fase 3 Initial | `ade67c6` | Dual-theme upgrade on `home-v4` + 4 inner mockup pages |
| **Stage A** | `75c7b67` | Align `DESIGN.md`, `mockup/gegaz-theme.css`, `mockup/home-v4.html` Dual-Theme v2.0 Racing Pink rhythm, oversized `Chakra Petch` metrics (`RP 35 JT`, `50 UNIT/BLN`, `OD 32 MM`, `15 UNIT`), MWG `color-scheme`, zero gradients, and `home-v4` light/dark `1440`/`768`/`375` screenshots |
| **Stage B** | *(this commit)* | Align all 4 inner pages (`products.html`, `business-package.html`, `factory.html`, `contact.html`) + `mockup/gegaz-shell.js` + `STATE.md`: photo disclosures, 4-group 18-row spec table + 2 WA buttons, factory 5-photo fabrication rail (`3383`) + 4-photo 2017-2018 archive (`3338`) + `15 UNIT`/`1999`/`2026` spot markers + dark-only footer logo, contact `aria-invalid` + first-invalid focus, complete ID/EN i18n parity (`0` missing, `0` drift), and `1440`/`768`/`375` light+dark screenshots for all 4 inner pages |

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

## 4. Verification Evidence Summary

- **Chrome DevTools MCP (stdio, headless Chromium):**
  - All 5 pages checked at `1440x900`, `768x1024`, and `375x812` in both `light` and `dark` modes: `overflowX = 0`, `smallTargets (<44px) = 0`, `gradients = 0`, `emDashes = 0`, `masterLogo = 0`, `optionalRacing = 0`, `forbidden3419 = 0`, `console errors/warnings = 0`.
  - Interactive click-through verified: `themeToggle` (`light -> dark -> light`, `<meta name="color-scheme">` + `localStorage`), `langToggle` (`id <-> en`, `<html lang>` + `<h1>` text swap), `Produk` Popover API (`:popover-open` + `aria-expanded`), `products.html` 5 WAI-ARIA hardware tabs (click + `ArrowRight` keyboard + all 20 images `naturalWidth > 0`), `products.html` FAQ `<details>`, `factory.html` `375x812` mobile drawer (`#menu-open` -> focus `#menu-close` -> `Escape` -> focus `#menu-open`), `contact.html` empty form submit (`data-state="error"`, `aria-invalid="true"` on `#f-name`/`#f-topic`/`#f-msg`, auto-focus `#f-name`).
- **WCAG AA Contrast (`antislop-human/contrast-check.py`):**
  - All 26 text color pairings PASS `>= 4.5:1` (`4.64:1` to `18.91:1`); all 3 non-text UI hairline/border pairings PASS WCAG 1.4.11 `>= 3.0:1` (`3.31:1`, `3.88:1`, `4.23:1`).
- **Anti-Slop (`miqdadbadjuber/anti-slop`, mode `after`):**
  - Full 4-block Delivery Gate **PASS** across all 5 pages (`0` FAIL items).

---

## 5. Next Action (Blocked Until Owner ACC)

1. Owner reviews all 5 mockup pages (`mockup/shots/*-{light,dark}-{desktop,tablet,mobile}.png`) and gives explicit ACC to close Fase 3.
2. Only after Owner ACC: begin **Fase 4** production build inside `site/` (self-hosted WOFF2 fonts, responsive WebP, canonical/OG metadata, Lighthouse `>= 90/95/95/95` verification).
