# DESIGN.md: Sistem Desain Website `gegazgokart.com` (Dual-Theme v2.0)

Status: **Fase 2 Approved (`home-v4` `a23386b`) -> Dual-Theme v2.0 LOCKED (GEGAZ Blue + Racing Pink `#D9166F`/`#F43F8E` + Crisp Editorial White) & Fase 3 Inner Pages**
Acuan konten: `BRIEF-DESAIN-GEGAZ.md`, `FAKTA-GEGAZ.md`, `COPY-BILINGUAL.md` v1.2, & keputusan final owner (28 Des 2026) | Filter kualitas: `miqdadbadjuber/anti-slop` (mode `after`), `modern-web-guidance` `1.0.5`, `taste-skill` `2.6`

> **Keputusan Terkunci Owner (28 Des 2026):** Sistem warna final adalah **Dual-Theme v2.0** dengan **GEGAZ Blue / Deep Navy + Crisp Editorial White + Racing Pink (`#D9166F` Light / `#F43F8E` Dark)** sebagai satu-satunya spot-color (`< 10%` layar). Arah ini secara resmi menggantikan arah lama *all-dark + oranye* pada draf Fase 1. Arsitektur tetap statis cepat tanpa WebGL, tanpa gradien, tanpa neon glow, dan tanpa scroll-jacking.

---

## 1. Design Read, Liveliness Dials, dan Motif Identitas

- **Design Read:** `Reading this as: industrial B2B and motorsport manufacturer website for kart circuit investors, fleet buyers, and corporate event organizers in Indonesia, in a dual-theme (Light default + Dark toggle) contextual light/dark editorial contrast language matching the GEGAZ identity (GEGAZ Navy Blue + Crisp Editorial White + Racing Pink spot-color), dial ENERGY 2 / RHYTHM 3 / MOTION 1.`
- **Three Dials (`anti-slop` Part 3):**
  - `ENERGY 2 (Balanced / Assertive Industrial)`: tegas melalui ritme pita terang/gelap ber-kontras tinggi, fotografi pabrik terkalibrasi (`contrast(1.06) saturate(0.84)`, `.photo-tame` untuk penyeimbang eksposur foto terang), metrik `Chakra Petch` berukuran besar (`RP 35 JT`, `50 UNIT/BLN`, `OD 32 MM`, `15 UNIT`), dan satu spot-color **Racing Pink** tanpa glow maupun gradien (`R-01`, `R-13`, `R-34`).
  - `RHYTHM 3 (Asymmetric, Mixed Compositions)`: setiap bagian memakai komposisi berbeda (masthead asimetris `v3` + strip telemetri `v2` + pilar borderless `v1` + pita pabrik navy `16:9` + filmstrip 4 frame + 3 kategori produk + banner turnkey + timing-sheet klien `3x2` + penutup & footer Deep Navy).
  - `MOTION 1 (Tactile States & Instant Switching)`: perubahan visual hanya pada `:hover`, `:active`, `:focus-visible`, Popover API dropdown `Produk`, toggle tema `Light/Dark`, toggle `ID/EN`, drawer mobile, dan tab hardware WAI-ARIA.
- **Liveliness Levers:**
  - **Satu titik fokus per layar** di seluruh 5 halaman (`/`, `/products`, `/business-package`, `/factory`, `/contact`).
  - **Ritme Pita Editorial Kontekstual (Light Mode default):**
    - Header: Crisp White `#FFFFFF` / `rgba(255,255,255,0.94)` dengan logo transparan besar `GEGAZ_KART_Logo_transparent.webp` (tanpa plat kotak).
    - Hero (`/`): Deep Navy `#08111F` (`color-scheme: only dark`) agar percikan potong pipa `3375` dramatis.
    - Strip `01 / 02 / 03`: Editorial White `#F7F9FC` dengan hairline `1px` `#DCE3EE`.
    - Factory Proof (`/`): Dark Navy `#0B1F3A` (`color-scheme: only dark`) untuk pengelasan `3373` `16:9` + filmstrip 4 foto.
    - Product Lineup (`/`): Editorial White `#F7F9FC` / `#FFFFFF` dengan hairline `1px` `#DCE3EE`.
    - Turnkey + Honda `15 UNIT` + 6 Klien: kontras editorial White & Dark Navy `#0B1F3A`.
    - Closing CTA & Footer (semua halaman): Deep Navy `#08111F` (`color-scheme: only dark`) dengan `GEGAZ_KART_Logo_dark.webp`.
  - **Disiplin Spot-Color & Cyan (`R-29`, `R-34`):**
    - **Racing Pink** (`#D9166F` Light / `#F43F8E` Dark) dijaga `< 10%` luas tampilan, khusus untuk: CTA konversi primer (`.btn-primary`), penanda navigasi/tab aktif (`aria-current="page"`, `data-active="true"`, `aria-selected="true"`), dan penanda angka/tahun kunci (`RP 35 JT`, `15 UNIT`, `1999`, `2026`).
    - **GEGAZ Blue / Cyan** (`#0A3D8F` / `#0284C7` Light; `#00B4F0` Dark & pita gelap) **hanya** untuk garis struktural/hairline (`datum-rule`, garis atas telemetri) dan `:focus-visible` focus ring. Tautan teks, label, indeks, dan breadcrumb menggunakan tinta primer/navy ber-kontras tinggi, bukan cyan bertebaran.
  - **Identity motif:** *Chassis-Jig Datum Rule & Oversized Tabular Telemetry* (`1px` hairline + `48px x 2px` datum bar + `Chakra Petch` `tabular-nums`).

---

## 2. Palet Dual-Theme v2.0 (Light + Dark) & Verifikasi Kontras WCAG AA

Tema mendukung **`[data-theme="light"]` (default)** dan **`[data-theme="dark"]`** melalui CSS custom properties, toggle kompak `>= 44x44px` di sebelah `ID | EN` (`localStorage` key `gegaz-theme`, inline script pencegah FOUC + `<meta name="color-scheme" content="light dark">`).
Sesuai **Modern Web Guidance** (`dark-mode-toggle` & `component-specific-light-dark-theme`):
- `:root` mempertahankan `color-scheme: light dark;` lalu mencerminkan `<meta name="color-scheme">` melalui `:root:has(> head > meta[name="color-scheme"][content="dark"])` dan `:root:has(> head > meta[name="color-scheme"][content="light"])` (didampingi `[data-theme]`).
- Pita yang selalu gelap (`.dark-band`, `.factory-navy`, `.turnkey-banner`, `.case-editorial`, `.map-band`, `.closing-cta`, `.site-footer`) menetapkan `color-scheme: only dark;` bersama `background-color` dan `color` eksplisit agar kontrol bawaan browser tidak terbalik.

- **Aturan Logo Transparan (Nol Plat Putih, Dilarang Memakai `GEGAZ_KART_Logo_Master.webp`):**
  - Header & mobile drawer (Light Mode): `site/public/images/logo/GEGAZ_KART_Logo_transparent.webp` (`1200x520` RGBA transparan).
  - Header & mobile drawer (Dark Mode): auto-swap CSS ke `site/public/images/logo/GEGAZ_KART_Logo_dark.webp` (`1200x520` RGBA transparan dengan outline putih, dimensi identik agar `CLS = 0`).
  - Footer Deep Navy `#08111F` (Light & Dark Mode): selalu memakai `site/public/images/logo/GEGAZ_KART_Logo_dark.webp`.

### 2.1 CSS Custom Properties (`[data-theme="light"]` & `[data-theme="dark"]`)

```css
:root {
  color-scheme: light dark;

  /* Light Mode Default (GEGAZ Navy + Crisp Editorial White + Racing Pink) */
  --bg-canvas: #F7F9FC;          /* Editorial White: kanvas utama Light Mode */
  --bg-surface: #FFFFFF;         /* Pure White: header, kartu, tabel */
  --bg-raised: #EDF2F8;          /* Cool Ice Slate: panel sekunder, header grup tabel */
  --bg-deep-navy: #08111F;       /* Always-dark Deep Navy: Hero, Closing CTA, Footer */
  --bg-factory-navy: #0B1F3A;    /* Always-dark Factory Navy: Factory Proof, Telemetry, Turnkey, Case */
  --bg-navy-card: #101D33;       /* Surface kartu di dalam pita Navy */
  --header-bg: rgba(255, 255, 255, 0.94);

  --text-primary: #08111F;       /* 17.93:1 di canvas, 18.91:1 di surface */
  --text-secondary: #475569;     /* 7.18:1 di canvas, 7.58:1 di surface */
  --text-muted: #526075;         /* 6.05:1 di canvas, 5.67:1 di raised */

  --brand-blue: #0A3D8F;         /* Tautan teknis & struktur navy (9.59:1 canvas / 10.11:1 surface) */
  --accent-hairline: #0284C7;    /* HANYA garis datum non-teks 2px (3.88:1 UI) */
  --focus-ring: #0A3D8F;         /* HANYA :focus-visible Light Mode (10.11:1) */

  --cta-bg: #D9166F;             /* Racing Pink CTA utama & marker aktif Light */
  --cta-bg-hover: #BE1260;
  --cta-bg-active: #9D0E4F;
  --cta-text: #FFFFFF;           /* 4.89:1 di #D9166F, 6.10:1 di #BE1260 */
  --spot-marker: #D9166F;        /* 4.89:1 di #FFFFFF, 4.64:1 di #F7F9FC */

  --border-subtle: #DCE3EE;      /* Hairline 1px di section terang */
  --border-control: #64748B;     /* Batas kontrol UI (4.51:1 canvas, 4.76:1 surface, 4.23:1 raised) */
  --status-ok: #047857;
  --status-err: #B91C1C;

  /* Always-dark Navy band tokens */
  --dark-text-primary: #F8FAFC;
  --dark-text-secondary: #CBD5E1;
  --dark-text-muted: #94A3B8;
  --dark-hairline: #00B4F0;      /* HANYA garis datum non-teks 2px di pita gelap */
  --dark-focus-ring: #00B4F0;    /* HANYA :focus-visible di pita gelap (7.91:1 / 6.91:1) */
  --dark-spot-marker: #F43F8E;   /* Racing Pink marker di #08111F (5.36:1) & #0B1F3A (4.68:1) */
  --dark-border: #1E3252;
  --dark-control: #64748B;
}

:root:has(> head > meta[name="color-scheme"][content="light"]),
:root[data-theme="light"] {
  color-scheme: light;
}

:root:has(> head > meta[name="color-scheme"][content="dark"]),
:root[data-theme="dark"] {
  color-scheme: dark;
  --bg-canvas: #090D14;          /* Dark Carbon: kanvas utama Dark Mode */
  --bg-surface: #111827;         /* Carbon Slate: permukaan tabel, kartu, drawer */
  --bg-raised: #1A2333;          /* Machined Carbon: hover row, panel header tabel */
  --header-bg: rgba(9, 13, 20, 0.94);

  --text-primary: #F8FAFC;       /* 18.60:1 di canvas, 16.96:1 di surface */
  --text-secondary: #CBD5E1;     /* 13.11:1 di canvas, 11.95:1 di surface */
  --text-muted: #94A3B8;         /* 7.59:1 di canvas, 6.92:1 di surface, 6.15:1 di raised */

  --brand-blue: #CBD5E1;         /* Tautan netral terang di Dark Mode */
  --accent-hairline: #00B4F0;    /* HANYA garis datum non-teks 2px */
  --focus-ring: #00B4F0;         /* HANYA :focus-visible Dark Mode (8.14:1) */

  --cta-bg: #F43F8E;             /* Racing Pink CTA utama Dark (wajib teks gelap #090D14) */
  --cta-bg-hover: #FB6AA8;
  --cta-bg-active: #E11D74;
  --cta-text: #090D14;           /* 5.51:1 di #F43F8E, 7.16:1 di #FB6AA8 */
  --spot-marker: #F43F8E;        /* 5.51:1 di #090D14, 5.02:1 di #111827 */

  --border-subtle: #1F2A3C;      /* Hairline 1px di section gelap */
  --border-control: #64748B;     /* Batas kontrol UI (4.09:1 / 3.73:1 / 3.31:1) */
  --status-ok: #6EE7B7;
  --status-err: #FCA5A5;
}
```

### 2.2 Matriks Kontras WCAG AA Terverifikasi (`antislop-human/contrast-check.py`)

| Mode / Permukaan | Pasangan Warna (Foreground di atas Background) | Rasio | Standar | Status |
| :--- | :--- | ---: | ---: | :--- |
| **Light** | `#08111F` di `#F7F9FC` / `#FFFFFF` / `#EDF2F8` | `17.93` / `18.91` / `16.80:1` | `4.5:1` | PASS (AAA) |
| **Light** | `#475569` di `#F7F9FC` / `#FFFFFF` / `#EDF2F8` | `7.18` / `7.58` / `6.73:1` | `4.5:1` | PASS (AA/AAA) |
| **Light** | `#526075` di `#F7F9FC` / `#FFFFFF` / `#EDF2F8` | `6.05` / `6.39` / `5.67:1` | `4.5:1` | PASS (AA) |
| **Light** | `#0A3D8F` (Navy link / focus) di `#F7F9FC` / `#FFFFFF` | `9.59` / `10.11:1` | `4.5:1` | PASS (AAA) |
| **Light** | **`#FFFFFF` di `#D9166F` (CTA Pink) / `#BE1260` (Hover)** | **`4.89` / `6.10:1`** | **`4.5:1`** | **PASS (AA)** |
| **Light** | **`#D9166F` (Active nav / marker) di `#FFFFFF` / `#F7F9FC`** | **`4.89` / `4.64:1`** | **`4.5:1`** | **PASS (AA)** |
| **Light** | `#0284C7` (Datum hairline non-teks) di `#F7F9FC` / `#FFFFFF` | `3.88` / `4.10:1` | `3.0:1` | PASS (UI 1.4.11) |
| **Light** | `#64748B` (Control border) di `#F7F9FC` / `#FFFFFF` / `#EDF2F8` | `4.51` / `4.76` / `4.23:1` | `3.0:1` | PASS (UI 1.4.11) |
| **Light** | `#047857` (OK) / `#B91C1C` (Err) di `#EDF2F8` | `4.87` / `5.75:1` | `4.5:1` | PASS (AA) |
| **Navy Bands** | `#F8FAFC` di `#08111F` / `#0B1F3A` / `#101D33` | `18.08` / `15.79` / `16.11:1` | `4.5:1` | PASS (AAA) |
| **Navy Bands** | `#CBD5E1` di `#08111F` / `#0B1F3A` / `#101D33` | `12.74` / `11.13` / `11.36:1` | `4.5:1` | PASS (AAA) |
| **Navy Bands** | `#94A3B8` di `#08111F` / `#0B1F3A` / `#101D33` | `7.38` / `6.44` / `6.58:1` | `4.5:1` | PASS (AA/AAA) |
| **Navy Bands** | **`#F43F8E` (Pink marker) di `#08111F` / `#0B1F3A`** | **`5.36` / `4.68:1`** | **`4.5:1`** | **PASS (AA)** |
| **Navy Bands** | `#00B4F0` (Datum hairline / focus) di `#08111F` / `#0B1F3A` | `7.91` / `6.91:1` | `3.0:1` | PASS (AAA) |
| **Dark Mode** | `#F8FAFC` di `#090D14` / `#111827` / `#1A2333` | `18.60` / `16.96` / `15.07:1` | `4.5:1` | PASS (AAA) |
| **Dark Mode** | `#CBD5E1` di `#090D14` / `#111827` / `#1A2333` | `13.11` / `11.95` / `10.62:1` | `4.5:1` | PASS (AAA) |
| **Dark Mode** | `#94A3B8` di `#090D14` / `#111827` / `#1A2333` | `7.59` / `6.92` / `6.15:1` | `4.5:1` | PASS (AA/AAA) |
| **Dark Mode** | **`#090D14` di `#F43F8E` (CTA Pink) / `#FB6AA8` (Hover)** | **`5.51` / `7.16:1`** | **`4.5:1`** | **PASS (AA/AAA)** |
| **Dark Mode** | **`#F43F8E` (Active nav / marker) di `#090D14` / `#111827`** | **`5.51` / `5.02:1`** | **`4.5:1`** | **PASS (AA)** |
| **Dark Mode** | `#00B4F0` (Focus / hairline) di `#090D14` / `#111827` | `8.14` / `7.42:1` | `3.0:1` | PASS (AAA) |
| **Dark Mode** | `#64748B` (Control border) di `#090D14` / `#111827` / `#1A2333` | `4.09` / `3.73` / `3.31:1` | `3.0:1` | PASS (UI 1.4.11) |
| **Dark Mode** | `#6EE7B7` (OK) / `#FCA5A5` (Err) di `#1A2333` | `10.34` / `8.31:1` | `4.5:1` | PASS (AAA) |

---

## 3. Sistem Tipografi (Maksimal 2 Keluarga Font + `tabular-nums`)

Tidak ada keluarga font ketiga (`R-06`).

```css
:root {
  --font-display: "Chakra Petch", system-ui, -apple-system, sans-serif;         /* weight: 600, 700 */
  --font-body: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;       /* weight: 400, 500, 600, 700 */
}

.tabular,
.tele-val,
.case-big-num,
.metric-val,
.spec-table td,
input[type="tel"] {
  font-variant-numeric: tabular-nums lining-nums;
}
```

- **Alasan pemilihan font (`R-06`):** `Chakra Petch` memberi potongan sudut mekanis yang selaras dengan pipa sasis dan papan waktu motorsport, sekaligus kuat saat dipakai untuk metrik editorial besar (`RP 35 JT`, `50 UNIT/BLN`, `OD 32 MM`, `15 UNIT`). `Plus Jakarta Sans` menjaga keterbacaan paragraf ID/EN pada latar terang maupun Deep Navy.
- **Self-hosting / loading (Fase 4):** muat subset `latin` (`woff2`) dengan `font-display: swap` dan preload weight kritis agar bebas CLS (`R-40`).

### 3.1 Skala Tipe Responsif

| Token / Peran | Font & Weight | Desktop `1440px` | Mobile `375px` | Line-Height | Tracking | Catatan |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `.hero-h1` (`<h1>` Home) | Display `700` | `clamp(1.85rem, 4vw, 3.35rem)` | `1.75rem` (`28px`) | `1.06` | `-0.02em` | Tepat 1 `<h1>` per halaman |
| `.page-h1` (`<h1>` dalam) | Display `700` | `clamp(1.85rem, 3.6vw, 2.85rem)` | `1.75rem` (`28px`) | `1.10` | `-0.015em` | `/products`, `/business-package`, `/factory`, `/contact` |
| `.case-big-num` (Heroic Metric) | Display `700` + `tabular-nums` | `clamp(2.75rem, 4.8vw, 3.75rem)` | `2.5rem` (`40px`) | `1.0` | `-0.02em` | `15 UNIT` (Racing Pink spot-color) |
| `.tele-val` (Oversized Telemetry) | Display `700` + `tabular-nums` | `clamp(1.375rem, 2.2vw, 2rem)` | `1.125rem` (`18px`) | `1.08` | `-0.01em` | `RP 35 JT`, `50 UNIT/BLN`, `OD 32 MM`, `1 TAHUN` |
| `.section-h2` (`<h2>`) | Display `700` | `clamp(1.5rem, 2.5vw, 2.0625rem)` | `1.5rem` (`24px`) | `1.18` | `-0.01em` | Judul section |
| Body (`body`, `.section-lead`) | Body `400` | `1rem` (`16px`) | `1rem` (`16px`) | `1.60` | `0` | Maks `58ch` - `65ch` |
| Kontrol / Input | Body `400` | `1rem` (`16px`) | **`1rem` (`16px`)** | `1.45` | `0` | `>= 16px` mencegah auto-zoom iOS Safari |

---

## 4. Spacing, Ritme, Radius, Elevasi, dan Dose Caps Anti-Slop

### 4.1 Spacing & Container
- Grid `4px`, container maks `1280px`, gutter `24px` desktop / `16px` mobile, padding vertikal section `76px` desktop / `52px` mobile dengan ruang negatif lega dan hairline `1px` (`#DCE3EE` Light / `#1F2A3C` Dark).

### 4.2 Variasi Ritme Antar Section (`RHYTHM 3`)
- **Home (`/`):** Deep Navy Hero (`3375` sparks + oversized telemetry strip `RP 35 JT` / `50 UNIT/BLN` / `OD 32 MM` / `1 TAHUN`) -> Editorial White 3 pilar borderless (`01 / 02 / 03`) -> Dark Navy `#0B1F3A` Factory Proof (`3373` `16:9` + filmstrip 4 frame) -> Editorial White 3 kategori produk -> Dark Navy `#0B1F3A` Turnkey Banner + bar caption gelap solid di bawah foto peti kayu -> Editorial White Roster Klien (kartu Dark Navy Honda `15 UNIT` + 6 sel `3x2` hairline) -> Deep Navy `#08111F` Closing CTA + Footer dengan `GEGAZ_KART_Logo_dark.webp`.
- **Products (`/products`):** Header terang + 5-Point Telemetry Strip -> 3 baris model split bergantian -> 5 Tab Hardware WAI-ARIA bernama -> Tabel spesifikasi 4 grup / 18 baris + 2 tombol WhatsApp -> 4 FAQ `<details>` -> Deep Navy Closing CTA + Footer.
- **Business Package (`/business-package`):** Hero split -> 4 kartu ruang lingkup -> 4 langkah borderless `01`-`04` -> Pita Dark Navy `#0B1F3A` bukti skala produksi & 5 foto pengiriman -> 4 FAQ bisnis -> Deep Navy Closing CTA + Footer.
- **Factory (`/factory`):** Deep Navy Hero (`hero/3362`) -> Dark Navy `#0B1F3A` Blok 01 Fabrikasi & Velg (`3375`, `3383`, `3373`, `3628`, `3178`) -> Editorial White Blok 02 Arsip 2017 - 2018 (`3347`, `3353`, `3354`, `3338`) -> Blok 03 & 04 Rekam Jejak (`15 unit` pink marker) + Heritage (`1999` pink marker, `#3431` + `#3621`) -> Deep Navy Closing CTA + Footer.
- **Contact (`/contact`):** Hero ringkas -> Split `5:7` saluran langsung + form redirect WhatsApp (`aria-invalid` + fokus otomatis ke field bermasalah) -> Banner Dark Navy `#0B1F3A` pin Workshop Sertajaya -> Deep Navy Footer.

### 4.3 Radius, Shadow, Gradien, & Motion Caps (`R-01`, `R-08` hingga `R-13`, `R-19`)
- **Radius tajam:** `2px` (`--radius-sm`), `4px` (`--radius-md`), `6px` (`--radius-lg`). Dilarang pill `9999px` dan dilarang badge kapsul di atas `<h1>` (`R-09`, `R-11`).
- **Shadow cap (`R-12`):** `0` box-shadow pada kartu, tombol, tabel, dan strip telemetri. Hierarki hanya lewat kontras warna pita (`#F7F9FC` / `#FFFFFF` vs `#0B1F3A` / `#08111F`) dan garis `1px`.
- **Zero gradients & zero glow (`R-01`, `R-13`):** `0` CSS gradient (termasuk pada `.photo-box::after` — tidak ada radial-gradient/vignette) dan `0` glow neon.
- **Glassmorphism cap (`R-10`):** `backdrop-filter: blur(8px)` hanya pada **1 elemen** (`.site-header`).
- **Motion (`R-19`, `R-39`):** hanya transisi hover/active/focus 140-150ms, dihormati penuh oleh `@media (prefers-reduced-motion: reduce)`. Nol scroll-jacking, nol scroll-reveal.

---

## 5. Spesifikasi 7 Komponen Inti

### 5.1 Header 1 Baris (`HeaderNav`)
- **Tinggi:** `84px` desktop (`>= 1024px`), `64px` mobile (`< 1024px`).
- **Kiri:** Auto-swap logo transparan (`GEGAZ_KART_Logo_transparent.webp` pada Light Mode, `GEGAZ_KART_Logo_dark.webp` pada Dark Mode; `196px` desktop / `106px` mobile, tanpa plat).
- **Tengah (desktop):** `Produk` (Popover API `popover="auto"` + CSS Anchor Positioning `@supports (position-area: block-end)` dengan fallback `@supports not`), `Paket Bisnis`, `Kontak`. Penanda aktif memakai Racing Pink (`--cta-bg` + garis bawah `2px`).
- **Kanan (desktop):** Switcher `ID | EN` (`>= 44x44px`) + toggle tema `Light/Dark` (`44x44px`, `aria-pressed`, `localStorage` key `gegaz-theme`) + ikon sosial (IG, YT, FB) + 1 tombol CTA primer **Racing Pink** (`Minta Penawaran`).
- **Mobile (`< 1024px`):** Logo + `ID | EN` + toggle `Light/Dark` + tombol berlabel `Menu` (`>= 44x44px`). Drawer mobile penuh layar dengan tombol `Tutup`, penutupan `Escape`, dan auto-swap logo.

### 5.2 Strip Telemetri (`TelemetryStrip`)
- **Home:** 4 sel flush di bawah foto hero `3375` pada latar Dark Navy `#0B1F3A` dengan garis atas `2px` `#00B4F0` dan metrik oversized `Chakra Petch` (`RP 35 JT` spot-color `#F43F8E`, `50 UNIT/BLN`, `OD 32 MM`, `1 TAHUN`), tanpa orphan wrap kata `juta` di mobile `375px`.
- **Products (`/products`):** 5 sel telemetri terkonfirmasi owner (`01` Kategori, `02` Mesin & transmisi, `03` Sistem rem, `04` Sasis & proteksi HDPE + garansi 1 tahun, `05` Velg aluminium & ban Deli Tire), reflow `5 col -> 2 col -> 1 col`.

### 5.3 Showcase Detail Hardware dengan Tab Bernama (`HardwareTabs`)
- WAI-ARIA `role="tablist"`, `role="tab"`, `role="tabpanel"` dengan keyboard `ArrowLeft`/`ArrowRight`/`Home`/`End`.
- 5 tab bernama (tanpa angka `1-5`): `Sasis & Las`, `Setir & Pedal`, `Rem & Axle`, `Produksi Velg`, `Mesin & Penggerak`.
- Tab aktif memakai Racing Pink (`--cta-bg` / `--cta-text`); fokus keyboard memakai `--focus-ring`.

### 5.4 Tabel Spesifikasi Teknis Terkelompok (`SpecTable`)
- 4 grup penuh (18 baris sesuai `COPY-BILINGUAL.md` §2.5): `01 Sasis, Proteksi & Dimensi` (7 baris), `02 Mesin & Penggerak` (3 baris), `03 Rem, Roda & Velg` (4 baris), `04 Harga & Purna Jual` (4 baris).
- Pelabelan transparan: `Terkonfirmasi owner` vs `Estimasi referensi (aktual via WA)`.
- Mobile `<= 680px`: tumpukan vertikal blok (`0` scroll horizontal).
- Di bawah tabel: 2 tombol WhatsApp aktif (`Minta Penawaran via WhatsApp` primer Racing Pink + `Minta Spec Sheet via WhatsApp` outline), tanpa tombol unduh PDF di v1.

### 5.5 Blok Bukti Pabrik (`FactoryProofGrid`)
- Berdiri di pita Dark Navy `#0B1F3A` (`color-scheme: only dark`): lead `16:9` pengelasan `3373` (`object-position: center 20%`) + filmstrip 4 frame (`3362`, `3139`, `3178`, `3162` dengan `.photo-tame`).
- Di `/factory`: Blok 01 menampilkan 5 dokumentasi proses (`3375`, `3383` gerinda, `3373`, `3628`, `3178`), Blok 02 menampilkan 4 arsip historis `2017 - 2018` (`3347`, `3353`, `3354`, `3338` banner `READY TO RACE`) dengan keterangan tegas bahwa sirkuit rental publik lama sudah tutup.

### 5.6 CTA WhatsApp & Form Inquiry (`WhatsAppCTA` & `InquiryForm`)
- CTA WhatsApp primer: Racing Pink (`#D9166F` teks `#FFFFFF` di terang; `#F43F8E` teks `#090D14` di gelap/navy), `min-height: 44px`, tautan `https://wa.me/6281511977397?text=...`.
- Form `/contact`: tanpa backend, tombol `Kirim via WhatsApp` / `Send via WhatsApp` membangun pesan terformat ke `+62 815 1197 7397`. Validasi error menandai setiap field kosong dengan `aria-invalid="true"` + `aria-describedby="form-status"` dan memindahkan fokus ke field bermasalah pertama (`R-27`, `R-39`).
- Pin Google Maps resmi workshop Sertajaya (`-6.296392, 107.181776`): `https://maps.app.goo.gl/67yAuAZ6egbiyxzc6?g_st=ac`. Jangan tampilkan Jababeka II atau listing Maps lama `Permanently Closed`.

### 5.7 Roster Klien Tipografi & Sorotan Kasus (`ClientRoster`)
- Split `5:7`: kartu Dark Navy `#0B1F3A` sorotan `PT Honda Prospect Motor` (angka `15 UNIT` oversized `Chakra Petch` dalam Racing Pink `#F43F8E`, `4.68:1`) + grid `3x2` (mobile `2x3`) berisi tepat 6 operator lain (`Bigs Bali`, `Champ Gokart`, `Noah Park`, `Twofive`, `Zone 73`, `Karting Star Bali`) tanpa duplikasi Honda di dalam grid 6 sel.
- Tanpa logo SVG palsu (`R-23`).

---

## 6. Aturan Responsif, Breakpoint & Hygiene Aset

| Breakpoint | Rentang | Grid | Gutter | Tinggi Header | Aturan Utama |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Mobile | `375px` - `680px` | `1` (telemetri `2x2`, klien `2x3`) | `16px` | `64px` | `0` overflow; tombol `>= 44x44px`; input `16px`; tabel bertumpuk vertikal; bar caption peti kayu solid gelap di bawah gambar; konten hero terlihat di atas fold `375x812` |
| Tablet | `681px` - `1023px` | `2` | `24px` | `64px` | Drawer mobile aktif agar header tetap 1 baris lega |
| Desktop | `1024px` - `1440px+` | `12` (`max-width: 1280px`) | `24px` | `84px` | Nav 1 baris + Popover `Produk` + `ID|EN` + toggle tema + sosial + CTA Pink |

Hygiene aset terverifikasi:
- Hanya memakai aset primer dari `hero/`, `circuit/`, `factory/`, `chassis-parts/`, `shipping/`, `logo/`.
- `0` foto `optional-racing/`, `0` livery pihak ketiga, `0` `#3419`, `0` `#4114`, `0` `GEGAZ_KART_Logo_Master.webp`.
- `#3621` disetujui owner di `/factory` Heritage dengan caption historis jujur.
- Gambar LCP hero memakai `fetchpriority="high"` + `loading="eager"` dan dimensi eksplisit; gambar di bawah fold memakai `loading="lazy" decoding="async"` + `width`/`height`.

---

## 7. Alasan Satu Baris per Keputusan Utama (`R-31`)

| Keputusan Desain | Alasan Satu Baris |
| :--- | :--- |
| Dual-Theme v2.0 (Editorial White + Deep/Dark Navy + Racing Pink) | Menyelaraskan warna web langsung dengan identitas logo GEGAZ dan menjaga fotografi percikan/las tetap tajam di pita Navy. |
| Racing Pink (`#D9166F` Light / `#F43F8E` Dark) dijaga `< 10%` | Menjadikan CTA konversi, status aktif, dan angka kunci (`RP 35 JT`, `15 UNIT`, `1999`, `2026`) langsung terbaca tanpa membanjiri halaman. |
| Disiplin cyan hanya untuk hairline `2px` & `:focus-visible` | Mencegah aksen biru muda mendominasi teks/tautan sehingga hierarki tetap ditopang tinta primer dan satu spot-color. |
| Factory Proof Dark Navy `#0B1F3A` + Closing CTA & Footer Deep Navy `#08111F` | Menciptakan kontras editorial terang/gelap yang konsisten sekaligus memberi latar ideal bagi `GEGAZ_KART_Logo_dark.webp`. |
| Auto-swap logo transparan (`transparent.webp` / `dark.webp`) | Menghilangkan kotak plat putih pada header sambil menjaga `CLS = 0` di kedua tema. |
| Nol gradien & nol glow (termasuk tanpa vignette radial pada foto) | Menjaga kejujuran dokumentasi bengkel nyata tanpa efek dekoratif generik AI. |
| Metrik `Chakra Petch` berukuran besar + `tabular-nums` | Menjadikan angka produksi dan kapasitas (`RP 35 JT`, `50 UNIT/BLN`, `OD 32 MM`, `15 UNIT`) cepat dipindai investor B2B. |
| Modern Web Guidance (`color-scheme` mirror, `only dark`, Popover + Anchor) | Memakai primitives standar browser tanpa library berat serta menjaga kontrol native tetap serasi di pita gelap. |
| Tab hardware bernama & tabel 4 grup (18 baris) tanpa PDF palsu | Pembeli teknis langsung memahami konstruksi lokal dan kejelasan fakta terkonfirmasi vs estimasi referensi. |
| Form `/contact` redirect WhatsApp + `aria-invalid` + fokus error | Menghindari form mati tanpa backend pada situs statis sekaligus memenuhi aksesibilitas keyboard (`R-26`, `R-27`, `R-39`). |
