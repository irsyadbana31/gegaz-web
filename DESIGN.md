# DESIGN.md: Sistem Desain Website `gegazgokart.com` (Fase 1 Final v1.2)

Status: **Fase 1 Final v1.2 (seluruh 14 item konfirmasi owner terjawab 28 Des 2026; siap ACC final & masuk Fase 2)**
Acuan konten: `BRIEF-DESAIN-GEGAZ.md`, `FAKTA-GEGAZ.md`, `JAWABAN-LAMPIRAN-A`, & konfirmasi owner final (28 Des 2026) | Alur kerja: `STEP-BY-STEP.md` | Filter kualitas: `miqdadbadjuber/anti-slop` (mode `during`)

---

## 1. Design Read, Liveliness Dials, dan Motif Identitas

- **Design Read:** `Reading this as: industrial B2B and motorsport manufacturer website for kart circuit investors, fleet buyers, and corporate event organizers in Indonesia, in a dark motorsport engineering editorial language, dial ENERGY 2 / RHYTHM 3 / MOTION 1.`
- **Three Dials (`anti-slop` Part 3):**
  - `ENERGY 2 (Balanced / Assertive Industrial)`: tegas melalui fotografi pabrik beresolusi tinggi, tipografi geometris `Chakra Petch`, dan kontras gelap-oranye tanpa efek neon atau animasi berlebihan.
  - `RHYTHM 3 (Asymmetric, Mixed Compositions)`: setiap bagian halaman memakai komposisi yang berbeda (misal hero penuh layar, strip 3 kolom tipis, grid asimetris 7:5, split 6:6 berlawanan arah, strip horizontal 5 slot, daftar klien tipografi + sorotan kasus, dan panel CTA padat). Dua section berurutan tidak boleh memakai grid kartu seragam yang sama.
  - `MOTION 1 (Tactile States & Instant Tab Switching)`: perubahan visual hanya pada `:hover`, `:active`, `:focus-visible`, buka-tutup drawer mobile, dan perpindahan tab hardware. Tidak ada parallax, scroll-jacking, fade-up massal, atau animasi loop tanpa henti.
- **Liveliness Levers:**
  - **Satu titik fokus per layar:**
    - `/` Home: foto workshop manufaktur native `1920x1280` (`hero/3373-IMG_2864.webp`; alternatif `hero/3362-IMG_2852.webp`, `hero/3164-IMG_3759.webp`, atau arsip lintasan `circuit/3353-IMG_7422.webp`) full-bleed + judul utama + 2 tombol aksi.
    - `/products`: panel detail unit dengan *5-Point Quick-Spec Telemetry Strip* dan tab hardware bernama.
    - `/business-package`: proposisi turnkey manufaktur lokal (`min. 10 unit`) + alur 4 langkah dan bukti pengiriman peti kayu.
    - `/factory`: workshop Cikarang (`50 unit/bulan`) + arsip historis lintasan Wibawa Mukti & *Gegaz Fun Race* (`2017 - 2018`) + heritage sejak `1999`.
    - `/contact`: tombol WhatsApp langsung ke `+62 815 1197 7397`, pin workshop Sertajaya, dan form inquiry redirect WhatsApp.
  - **Whitespace sebagai struktur:** jarak antar section memakai skala lega (`64px` mobile hingga `112px` desktop), sedangkan elemen teknis dalam satu modul (label + nilai spek) dirapatkan dengan garis pemisah tipis `1px` `#1E2D45`, bukan tumpukan kotak berbingkai di dalam kotak (`R-12`).
  - **Satu aksen utama terarah:** Oranye `#F97316` dikhususkan untuk CTA konversi utama (`Minta Penawaran`, `Chat WhatsApp`, `Konsultasi Bisnis`, `Kirim via WhatsApp`) dan penanda fokus konversi. Biru Muda `#38BDF8` dikhususkan untuk aksen teknis (indikator tab aktif, angka telemetri aktif, garis datum, dan `:focus-visible`).
  - **Identity motif:** *Chassis-Jig Datum Rule & Tabular Index* yaitu garis tipis `#1E2D45` dengan potongan aksen `#38BDF8` setebal `2px` pada sisi atas/bawah elemen aktif serta angka indeks dan spesifikasi berformat `tabular-nums` (`01`, `02`, `03`, `04`, `Rp 35 juta`), terinspirasi jig las sasis GEGAZ (`#3362`) dan papan pencatat waktu lintasan.

---

## 2. Palet Warna Dark Motorsport & Verifikasi Kontras WCAG AA

Tema gelap berlaku **konsisten di seluruh 5 halaman** (`/`, `/products`, `/business-package`, `/factory`, `/contact`). Tidak ada halaman putih polos (menghindari pola belang gelap/terang seperti referensi lama CRG) dan tidak ada toggle light mode di v1.

### 2.1 CSS Custom Properties (`:root`)

```css
:root {
  /* Kanvas & Permukaan Struktural (Dark Carbon + GEGAZ Chassis Navy) */
  --bg-canvas: #0B0F17;          /* Obsidian Carbon: kanvas utama semua halaman */
  --bg-surface: #121824;         /* Pit Asphalt: permukaan tabel, card, drawer */
  --bg-elevated: #172030;        /* Machined Steel: hover row, input fill, panel tab aktif */
  --bg-navy: #0F2747;            /* GEGAZ Chassis Navy: band struktural, telemetry strip, bukti pabrik */
  --bg-navy-hi: #13345E;         /* GEGAZ Powdercoat Navy: highlight struktural terpilih */
  --header-scrolled: rgba(11, 15, 23, 0.92);

  /* Teks */
  --text-primary: #F3F6FA;       /* Judul, teks utama, angka utama */
  --text-secondary: #A8B3C5;     /* Paragraf pendukung, caption, label sekunder */
  --text-muted: #8896AB;         /* Metadata teknis (dilarang di atas --bg-navy-hi) */

  /* Aksen Teknis (Biru Muda) */
  --accent-tech: #38BDF8;        /* Garis datum aktif, tab aktif, focus ring, angka telemetri */
  --accent-tech-hover: #5CC8FA;  /* Hover tautan teknis */

  /* CTA Utama (Oranye Balap - wajib teks gelap #0B0F17!) */
  --cta-bg: #F97316;
  --cta-bg-hover: #FB923C;
  --cta-bg-active: #EA580C;
  --cta-text: #0B0F17;           /* WAJIB gelap; teks putih di #F97316 GAGAL WCAG AA (2.80:1) */

  /* Border & Kontrol Non-Teks */
  --border-subtle: #1E2D45;      /* Garis pemisah struktural/hairline dekoratif */
  --border-control: #6B7F9E;     /* Batas input, select, tombol sekunder, tab inaktif (>= 3.0:1) */

  /* Status Semantik (selalu dipasangkan dengan ikon + teks, tidak pernah warna saja) */
  --status-ok: #6EE7B7;
  --status-warn: #FCD34D;
  --status-err: #FCA5A5;

  /* Scrim Foto Hero (menjaga kontras teks >= 7:1 di atas percikan las / langit terang) */
  --scrim-hero-desktop: linear-gradient(90deg, rgba(11, 15, 23, 0.92) 0%, rgba(11, 15, 23, 0.78) 52%, rgba(11, 15, 23, 0.32) 100%);
  --scrim-hero-mobile: linear-gradient(180deg, rgba(11, 15, 23, 0.55) 0%, rgba(11, 15, 23, 0.88) 48%, rgba(11, 15, 23, 0.96) 100%);
}
```

### 2.2 Matriks Kontras WCAG Terhitung (`sRGB relative luminance`)

Seluruh rasio di bawah telah dihitung langsung dari rumus kontras WCAG 2.2 (`(L1 + 0.05) / (L2 + 0.05)`):

| Pasangan Warna (Foreground di atas Background) | Rasio | Standar Minimum | Status | Aturan Pemakaian |
| :--- | ---: | ---: | :--- | :--- |
| `#F3F6FA` di `#0B0F17` (Canvas) | `17.69:1` | `4.5:1` | PASS (AAA) | Heading & teks isi utama |
| `#F3F6FA` di `#121824` (Surface) | `16.39:1` | `4.5:1` | PASS (AAA) | Judul kartu, nilai tabel |
| `#F3F6FA` di `#172030` (Elevated) | `15.07:1` | `4.5:1` | PASS (AAA) | Teks input, panel tab aktif |
| `#F3F6FA` di `#0F2747` (Navy) | `13.82:1` | `4.5:1` | PASS (AAA) | Teks di band pabrik & telemetry strip |
| `#F3F6FA` di `#13345E` (Navy Hi) | `11.53:1` | `4.5:1` | PASS (AAA) | Teks di sorotan struktural |
| `#A8B3C5` di `#0B0F17` (Canvas) | `9.06:1` | `4.5:1` | PASS (AAA) | Paragraf sekunder |
| `#A8B3C5` di `#121824` (Surface) | `8.39:1` | `4.5:1` | PASS (AAA) | Deskripsi kartu & caption |
| `#A8B3C5` di `#172030` (Elevated) | `7.71:1` | `4.5:1` | PASS (AAA) | Label form, placeholder terbaca |
| `#A8B3C5` di `#0F2747` (Navy) | `7.08:1` | `4.5:1` | PASS (AAA) | Subjudul band navy |
| `#A8B3C5` di `#13345E` (Navy Hi) | `5.90:1` | `4.5:1` | PASS (AA) | Teks sekunder di `#13345E` |
| `#8896AB` di `#0B0F17` (Canvas) | `6.39:1` | `4.5:1` | PASS (AA) | Metadata footer, ID aset |
| `#8896AB` di `#121824` (Surface) | `5.92:1` | `4.5:1` | PASS (AA) | Header kolom tabel kecil |
| `#8896AB` di `#0F2747` (Navy) | `4.99:1` | `4.5:1` | PASS (AA) | Label telemetry strip (batas bawah aman) |
| `#8896AB` di `#13345E` (Navy Hi) | `4.16:1` | `4.5:1` | **FAIL (hindari)** | Gunakan `#A8B3C5` (`5.90:1`) di `#13345E` |
| `#38BDF8` di `#0B0F17` (Canvas) | `8.95:1` | `4.5:1` | PASS (AAA) | Tautan teknis, fokus ring |
| `#38BDF8` di `#121824` (Surface) | `8.29:1` | `4.5:1` | PASS (AAA) | Label teknis aktif |
| `#38BDF8` di `#0F2747` (Navy) | `6.99:1` | `4.5:1` | PASS (AA) | Nilai telemetri sorotan |
| `#38BDF8` di `#13345E` (Navy Hi) | `5.83:1` | `4.5:1` | PASS (AA) | Tab aktif teks/garis |
| `#5CC8FA` di `#13345E` (Navy Hi) | `6.60:1` | `4.5:1` | PASS (AA) | Hover tautan teknis di `#13345E` |
| **`#0B0F17` di `#F97316` (CTA Default)** | **`6.84:1`** | **`4.5:1`** | **PASS (AA)** | **Teks tombol CTA utama (wajib tebal 700)** |
| **`#0B0F17` di `#FB923C` (CTA Hover)** | **`8.47:1`** | **`4.5:1`** | **PASS (AAA)** | **Teks tombol CTA saat hover** |
| **`#0B0F17` di `#EA580C` (CTA Active)** | **`5.39:1`** | **`4.5:1`** | **PASS (AA)** | **Teks tombol CTA saat ditekan** |
| `#FFFFFF` di `#F97316` | `2.80:1` | `4.5:1` | **DILARANG** | Gagal WCAG AA teks normal & besar |
| `#FFFFFF` di `#FF6B1A` | `2.85:1` | `4.5:1` | **DILARANG** | Gagal WCAG AA teks normal & besar |
| `#F97316` permukaan vs `#0B0F17` / `#0F2747` | `6.84:1` / `5.35:1` | `3.0:1` | PASS (UI 1.4.11) | Batas tombol CTA terhadap kanvas |
| `#6B7F9E` border kontrol di `#0B0F17` | `4.71:1` | `3.0:1` | PASS (UI 1.4.11) | Border input, tombol sekunder, tab |
| `#6B7F9E` border kontrol di `#121824` | `4.36:1` | `3.0:1` | PASS (UI 1.4.11) | Border input di atas surface |
| `#6B7F9E` border kontrol di `#172030` | `4.01:1` | `3.0:1` | PASS (UI 1.4.11) | Border kontrol di elevated |
| `#6B7F9E` border kontrol di `#0F2747` | `3.68:1` | `3.0:1` | PASS (UI 1.4.11) | Border kontrol di navy |
| `#6B7F9E` border kontrol di `#13345E` | `3.07:1` | `3.0:1` | PASS (UI 1.4.11) | Batas minimum kontrol di navy hi |
| `#6EE7B7` / `#FCD34D` / `#FCA5A5` di `#121824` | `11.66` / `12.32` / `9.36:1` | `4.5:1` | PASS (AAA) | Teks status sukses, peringatan, error |

Catatan warna terlarang: `#1E2D45` hanya boleh dipakai untuk garis pemisah struktural/dekoratif, **tidak boleh** dipakai sebagai satu-satunya batas input form, tombol sekunder, atau tab interaktif.

---

## 3. Sistem Tipografi (Maksimal 2 Keluarga Font + `tabular-nums`)

Tidak ada keluarga font ketiga (tidak memakai monospace tambahan untuk heading, `R-06`).

```css
:root {
  --font-display: 'Chakra Petch', system-ui, sans-serif;         /* weight: 600, 700 */
  --font-body: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; /* weight: 400, 500, 600, 700 */
}

.num-tech,
.telemetry-value,
.price-tag,
table td,
table th[data-align="num"],
input[type="tel"],
.step-index {
  font-variant-numeric: tabular-nums lining-nums;
}
```

- **Alasan pemilihan font (`R-06`):** `Chakra Petch` memiliki sudut potongan mekanis selaras profil pipa sasis, pelat baja, dan papan waktu balap tanpa jatuh ke klise huruf monospace generik. `Plus Jakarta Sans` menjaga keterbacaan paragraf Bahasa Indonesia dan Inggris pada latar gelap, sekaligus punya bentuk angka bersih saat dipadukan dengan `tabular-nums`.
- **Self-hosting / loading (Fase 4):** muat hanya subset `latin` (`woff2`) dengan `font-display: swap` dan preload file `700`/`400` kritis agar bebas CLS (`R-40`).

### 3.1 Skala Tipe Responsif (Satuan `rem` agar zoom 200% tidak terpotong)

| Token / Peran | Font & Weight | Desktop `1440px` | Mobile `375px` | Line-Height | Tracking | Catatan |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `--text-hero` (`<h1>` Home) | Display `700` | `3.5rem` (`56px`) | `2.125rem` (`34px`) | `1.08` | `-0.02em` | Tepat 1 `<h1>` per halaman |
| `--text-page-h1` (`<h1>` dalam) | Display `700` | `2.75rem` (`44px`) | `1.875rem` (`30px`) | `1.12` | `-0.015em` | `/products`, `/business-package`, `/factory`, `/contact` |
| `--text-h2` (`<h2>`) | Display `600` | `2rem` (`32px`) | `1.5rem` (`24px`) | `1.20` | `-0.01em` | Judul section |
| `--text-h3` (`<h3>`) | Display `600` | `1.375rem` (`22px`) | `1.1875rem` (`19px`) | `1.28` | `0` | Judul blok / model / tab detail |
| `--text-telemetry` | Display `700` + `tabular-nums` | `1.5rem` (`24px`) | `1.125rem` (`18px`) | `1.20` | `0` | Harga `Rp 35 juta` & 5-point strip |
| `--text-body-lg` | Body `400` | `1.125rem` (`18px`) | `1rem` (`16px`) | `1.60` | `0` | Paragraf pembuka hero, maks `60ch` |
| `--text-body` | Body `400` | `1rem` (`16px`) | `1rem` (`16px`) | `1.65` | `0` | Paragraf utama, maks `65ch` |
| `--text-label` | Body `600` | `0.8125rem` (`13px`) | `0.75rem` (`12px`) | `1.35` | `0.06em` maks | Label teknis kecil (dilarang wide-tracking `> 0.08em`) |
| `--text-input` | Body `400` | `1rem` (`16px`) | **`1rem` (`16px`)** | `1.45` | `0` | Wajib `>= 16px` di mobile mencegah auto-zoom iOS Safari |

Aturan huruf kapital: gunakan *sentence case* pada semua heading, label tab, tombol, dan daftar poin. Uppercase hanya boleh untuk singkatan teknis atau badan hukum (`ID`, `EN`, `OD`, `HDPE`, `QC`, `FAQ`, `Rp`/`IDR`, `WIB`, `PDF`, `PT`).

---

## 4. Token Spacing, Radius, Elevasi, Motion, dan Dose Caps Anti-Slop

### 4.1 Spacing (Grid `4px`) & Container

```css
:root {
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 48px;
  --space-8: 64px;     /* padding vertikal section mobile */
  --space-9: 80px;     /* padding vertikal section tablet */
  --space-10: 96px;    /* padding vertikal section desktop standar */
  --space-11: 112px;   /* padding vertikal band fokus utama desktop */

  --container-max: 1280px;
  --container-narrow: 760px;  /* teks FAQ / pengantar */
  --gutter-mobile: 20px;      /* >= 16px aman di 375px */
  --gutter-tablet: 32px;
  --gutter-desktop: 48px;
}
```

### 4.2 Variasi Ritme Antar Section (`RHYTHM 3`)

- **Home (`/`):** Hero full-bleed -> Strip 3 lini bisnis (baris horizontal garis `1px`, bukan 3 kartu besar) -> Grid pabrik asimetris `7:5` lalu `4:4:4` -> Highlight produk (1 fitur utama lebar `6:6` + 2 baris ringkas) -> Paket bisnis split `5:7` dengan kolase pengiriman -> Sorotan kasus `PT Honda Prospect Motor (15 unit)` + daftar tipografi 7 klien -> Band CTA penutup rapat.
- **Products (`/products`):** Header ramping -> Strip 5 slot telemetri (`5` kolom desktop) -> Katalog unit (baris/split foto besar bergantian, bukan 3 kolom pricing template) -> Panel *Hardware Detail Showcase* bertab bernama -> Tabel spesifikasi terkelompok -> FAQ ringkas akordeon -> CTA WhatsApp.
- **Business Package (`/business-package`):** Hero split `7:5` -> Grid nilai manufaktur lokal (4 poin prosa + 1 foto bengkel) -> Alur kerja **4 langkah** (`01`-`04`, indeks `tabular-nums`, timeline horizontal desktop / vertikal mobile) -> Kolase bukti skala, peti kayu, & pesanan event Honda -> FAQ bisnis -> CTA.
- **Factory (`/factory`):** Hero workshop Cikarang (`50 unit/bulan`) -> 4 blok editorial zig-zag berpasangan foto besar + teks pendek (fabrikasi `OD 32 mm`/velg, arsip lintasan Wibawa Mukti & *Gegaz Fun Race* `2017 - 2018`, rekam jejak balap & Honda `15 unit`, heritage sejak `1999` `#3431` + `#3621`) -> CTA kunjungan workshop.
- **Contact (`/contact`):** Header pendek -> Layout `5:7` (kartu aksi cepat WhatsApp/telepon/2 email/jam workshop di kiri, form inquiry `Kirim via WhatsApp` di kanan) -> Blok pin workshop Sertajaya, Cikarang + tombol `Buka Workshop di Google Maps`.

### 4.3 Radius, Shadow, dan Dose Caps (`R-08` hingga `R-13`, `R-19`)

```css
:root {
  --radius-xs: 2px;   /* sel telemetri, tag kode aset/status */
  --radius-sm: 4px;   /* tombol, input, select, tab, switcher ID|EN */
  --radius-md: 6px;   /* frame foto, kartu katalog, container tabel */
  --radius-lg: 8px;   /* panel drawer mobile & modal foto */

  --shadow-none: none;
  --shadow-overlay: 0 12px 28px rgba(0, 0, 0, 0.55); /* HANYA untuk drawer mobile / modal */
}
```

- **Radius cap (`R-11`):** dilarang memakai `border-radius: 9999px` (pill/kapsul). Dilarang memasang badge kapsul di atas `<h1>` (`R-09`).
- **Shadow cap (`R-12`):** `0` box-shadow pada kartu, tombol, tabel, dan strip telemetri. Hierarki dibuat lewat perbedaan nilai latar (`#0B0F17` -> `#121824` -> `#0F2747`) dan garis `1px` `#1E2D45`.
- **Glassmorphism cap (`R-10`):** `backdrop-filter: blur(8px)` hanya boleh pada **1 elemen** (header sticky saat di-scroll).
- **Glow cap (`R-13`):** `0` efek `box-shadow` glow neon, `0` radial gradient ungu/biru dekoratif di latar (`R-01`).
- **Ikon & Panah (`R-04`, `R-08`):** tidak memakai emoji pada heading/tombol/poin; tidak menempelkan panah dekoratif di setiap tombol; pakai ikon SVG seperlunya hanya untuk indikator fungsi (WhatsApp, telpon, email, chevrons akordeon, tanda status).
- **Motion (`R-19`, `R-39`):**

```css
@media (prefers-reduced-motion: no-preference) {
  a,
  button,
  [role="tab"],
  input,
  select,
  textarea {
    transition: background-color 150ms cubic-bezier(0.2, 0, 0, 1),
                border-color 150ms cubic-bezier(0.2, 0, 0, 1),
                color 150ms cubic-bezier(0.2, 0, 0, 1);
  }
}

/* Base-layer pointer & focus rules (R-32, R-39) */
a[href],
button:not(:disabled),
summary,
label[for],
select:not(:disabled),
[role="tab"]:not(:disabled) {
  cursor: pointer;
}

button:disabled,
select:disabled,
input:disabled {
  cursor: not-allowed;
}

:focus-visible {
  outline: 2px solid var(--accent-tech);
  outline-offset: 2px;
}
```

---

## 5. Spesifikasi 7 Komponen Inti

### 5.1 Header 1 Baris (`HeaderNav`)
- **Tinggi:** `72px` desktop (`>= 1024px`), `56px` mobile (`< 768px`).
- **Kiri:** Logo master GEGAZ (`site/public/images/logo/GEGAZ_KART_Logo_Master.webp`, `width="1920" height="919"`, tinggi tampil `36px` desktop / `28px` mobile, `alt="GEGAZ Karting"`), `<a href="/">`.
- **Tengah (desktop `>= 1024px`):** tepat 5 link halaman nyata (`R-24`):
  - `/` (`Beranda` / `Home`)
  - `/products` (`Produk` / `Products`)
  - `/business-package` (`Paket Bisnis` / `Business Package`)
  - `/factory` (`Pabrik & Profil` / `Factory & Heritage`)
  - `/contact` (`Kontak` / `Contact`)
  - Penanda halaman aktif: teks `#F3F6FA` + garis datum bawah `2px` `#38BDF8` (`aria-current="page"`).
- **Kanan (desktop):** switcher `ID | EN` (`<button>` dengan `aria-pressed`, `min-height: 44px`, menukar `document.documentElement.lang` dan `<title>`/`meta description`) + **1 tombol CTA Oranye** (`Minta Penawaran` / `Request Quote` menuju `https://wa.me/6281511977397?...`).
- **Perilaku scroll:** transparan di atas foto hero (`0px` scroll), lalu beralih ke `--header-scrolled` (`rgba(11, 15, 23, 0.92)` + `backdrop-filter: blur(8px)` + `border-bottom: 1px solid #1E2D45`) setelah `scrollY > 32px`. Gunakan `scroll-padding-top: 84px` agar anchor link tidak tertutup header.
- **Mobile (`375px`):** Logo kiri + switcher `ID | EN` ringkas + tombol berlabel **`Menu`** (`min-width: 44px; min-height: 44px`, bukan ikon hamburger polos tanpa label). Drawer mobile memakai focus trap, tombol tutup berlabel `Tutup` / `Close`, dan tertutup lewat tombol `Escape`.

### 5.2 Strip Telemetri 5 Poin (`TelemetryStrip`)
- **Fungsi:** ringkasan cepat 5 parameter inti terkonfirmasi di bagian atas `/products`, beradaptasi dari referensi CRG tanpa meniru warna putih belangnya.
- **Surface:** `--bg-navy` (`#0F2747`) dengan batas `1px` `#1E2D45` dan garis datum `2px` `#38BDF8` di sisi atas kiri.
- **5 Slot Wajib (seluruhnya terkonfirmasi owner, `tabular-nums` pada angka):**
  1. Kategori (`Kategori` / `Category`): `Cadet (Anak), Rental Dewasa, Racing/Custom`
  2. Mesin & Transmisi (`Mesin & Transmisi` / `Engine & Drive`): `Honda 4-tak 160 / 200 / 270 cc, gearbox matic`
  3. Sistem Rem (`Sistem Rem` / `Brake System`): `Rem hidrolik` / `Hydraulic brake`
  4. Sasis & Proteksi (`Sasis & Proteksi` / `Chassis & Protection`): `Pipa OD 32 mm, guard bemper HDPE, garansi rangka 1 tahun`
  5. Velg & Ban (`Velg & Ban` / `Wheels & Tires`): `Velg aluminium internal, ban Deli Tire`
- **Reflow grid:** Desktop `5 kolom` sejajar (`>= 1024px`) -> Tablet `3 + 2 kolom` (`768px`) -> Mobile `2 + 2 + 1 kolom` (`375px`, slot ke-5 melebar penuh agar tidak menyisakan ruang bolong).
- **Kejujuran data (`R-17`, `R-38`):** dimensi referensi (`mm`) dari standar racing + guard bemper HDPE selalu diberi label estimasi referensi, dan konfirmasi ukuran pasti diarahkan ke WhatsApp.

### 5.3 Showcase Detail Hardware dengan Tab Bernama (`HardwareTabs`)
- **Pola:** WAI-ARIA `role="tablist"`, `role="tab"`, `role="tabpanel"` dengan navigasi keyboard (`ArrowLeft`, `ArrowRight`, `Home`, `End`, `Enter`/`Space`).
- **Dilarang memakai angka `1 2 3 4 5` seperti referensi CRG lama.** Seluruh tab wajib memakai nama subsistem:
  1. `Sasis & Las` / `Chassis & Welding` -> `#3164`, `#3373`, `#3362` (`site/public/images/chassis-parts/3164-IMG_3759.webp`, `factory/3373-IMG_2864.webp`, `factory/3362-IMG_2852.webp`)
  2. `Setir & Pedal` / `Steering & Pedals` -> `#3431`, `#2545` (`chassis-parts/3431-IMG_3234.webp`, `chassis-parts/2545-IMG_20161209_103857.webp`)
  3. `Rem & Axle` / `Brakes & Axle` -> `#3165`, `#3630` (`chassis-parts/3165-IMG_3760.webp`, `chassis-parts/3630-IMG_3899.webp`)
  4. `Produksi Velg` / `Wheel Production` -> `#3139`, `#3178`, `#3601` (`chassis-parts/3139-IMG_3733.webp`, `chassis-parts/3178-IMG_3915.webp`, `chassis-parts/3601-IMG_3840.webp`)
  5. `Mesin & Penggerak` / `Engine & Drivetrain` -> `#3162`, `#3169`, `#1900` (`factory/3162-IMG_3757.webp`, `chassis-parts/3169-IMG_3766.webp`, `chassis-parts/1900-IMG_20161012_100840.webp`)
- **State tab:**
  - Inaktif: teks `#A8B3C5`, border bawah `1px` `#6B7F9E` (rasio `>= 3.68:1`), latar transparan.
  - Aktif (`aria-selected="true"`): teks `#F3F6FA`, latar `#13345E`, garis bawah `2px` `#38BDF8`.
  - Mobile `375px`: daftar tab boleh di-scroll horizontal di dalam wrapper `overflow-x: auto` dengan fade tepi kanan + `scroll-snap-type: x proximity` dan tinggi tiap tab `>= 44px`, sehingga halaman utama tetap `0` horizontal overflow.

### 5.4 Tabel Spesifikasi Teknis Terkelompok (`SpecTable`)
- **Kolom berbasis keputusan pembeli:** `Parameter` | `Detail Teknis` | `Catatan`. Hindari kolom generik `Actions` atau menu tiga titik tanpa fungsi (`R-26`).
- **Grouping:** dipisah baris sub-header `--bg-navy` (`01 Sasis, Proteksi & Dimensi`, `02 Mesin & Penggerak`, `03 Rem, Roda & Velg`, `04 Harga & Purna Jual`).
- **Pelabelan transparan:** baris yang berasal dari konfirmasi owner diberi status `Terkonfirmasi owner`; dimensi referensi standar racing + guard bemper HDPE diberi status `Estimasi referensi; detail pasti via WA`. Nilai angka wajib `tabular-nums`.
- **Responsive `375px`:** baris berubah menjadi tumpukan pasangan `label : nilai` vertikal (`display: grid` per baris `1fr`) agar terbaca utuh tanpa scroll horizontal halaman maupun kolom terjepit 2 karakter.
- **Tombol Spec Sheet PDF (Keputusan Owner v1):** **jangan tampilkan tombol unduh PDF di v1** karena file resmi belum tersedia. Ganti dengan tombol sekunder **`Minta Spec Sheet via WhatsApp`** / **`Request Spec Sheet on WhatsApp`** yang membuka chat WhatsApp pra-isi ke `+62 815 1197 7397` (`R-26`).

### 5.5 Blok Bukti Pabrik (`FactoryProofGrid`)
- **Komposisi asimetris (Home, nol foto kembar dengan Hero `#3373`):**
  - Baris 1 (`12 col` desktop): `7 col` foto utama jig sasis (`#3362`, `3:2`) + `5 col` foto percikan potong pipa (`#3375`, `3:2`). Jangan gunakan `#3419` sebagai foto utama pabrik.
  - Baris 2 (`12 col` desktop): pasangan transformasi `4 col` velg mentah (`#3139`) -> `4 col` velg coating hitam (`#3178`) + `4 col` perakitan mekanik (`#3162`).
- **Caption faktual:** tepat di bawah gambar (latar `--bg-surface`, bukan teks menumpuk di atas seluruh wajah foto). Format: nama proses singkat + lokasi workshop Cikarang + kapasitas terkonfirmasi (`50 unit/bulan`).
- **Rasio foto & CLS:** wajib `width` dan `height` eksplisit sesuai `assets-manifest.json` (`1200x800` untuk `3:2`, `1200x900` untuk `4:3`, `1920x1280` untuk slot `hero/`: `hero/3373-IMG_2864.webp` `124.8 KB`, `hero/3362-IMG_2852.webp` `163.3 KB`, dan `hero/3164-IMG_3759.webp` `169.4 KB`, seluruhnya native `1920x1280` q82 dari raw `5184x3456`; `circuit/3353-IMG_7422.webp` `105.7 KB` & `circuit/3347-IMG_7416.webp` `178.8 KB` juga native `1920x1280`).

### 5.6 CTA WhatsApp & Form Inquiry (`WhatsAppCTA` & `InquiryForm`)
- **CTA WhatsApp primer:** tombol `#F97316` dengan teks `#0B0F17` (`700`), `min-height: 48px`, `padding: 0 24px`, `border-radius: 4px`, membuka `https://wa.me/6281511977397?text=<pesan_terencode>` (`target="_blank" rel="noopener noreferrer"`).
- **Pendamping teks jujur:** selalu tampilkan nomor `+62 815 1197 7397` (Antok Suryanto), email bisnis `icad.albanna@gegazgokart.com` (plus email owner `antok.suryanto@gmail.com` pada `/contact`), dan jam operasional workshop **`Senin - Sabtu, 08.00 - 17.00 WIB (Minggu tutup)`**.
- **Pin Google Maps workshop resmi (`/contact`):** tombol aktif **`Buka Workshop di Google Maps`** / **`Open Workshop in Google Maps`** menuju `https://maps.app.goo.gl/67yAuAZ6egbiyxzc6?g_st=ac` (Sertajaya, Cikarang, Kab. Bekasi, Jawa Barat, koordinat `-6.296392, 107.181776`). Wajib mencantumkan keterangan bahwa titik tersebut adalah lokasi workshop manufaktur (sirkuit rental publik sebelumnya sudah tidak beroperasi). Jangan tampilkan alamat lama Jababeka II maupun listing Maps lama berstatus tutup (`-6.310334, 107.183305`).
- **Form Inquiry (`/contact`, Keputusan Owner v1):**
  - Setiap field wajib memiliki `<label for>` terlihat di atas input (placeholder hanya contoh format, bukan satu-satunya label).
  - Tinggi kontrol `>= 48px`, `font-size: 16px`, border `1px solid #6B7F9E`, latar `#172030`, teks `#F3F6FA`.
  - Input spesifik: `type="text" autocomplete="name"` untuk Nama, `type="text" autocomplete="organization"` untuk Kota/Perusahaan, `<select>` 4 kategori Kebutuhan (`Beli Unit`, `Paket Bisnis`, `Pengadaan Event / Korporat`, `Sparepart`), dan `<textarea>` Pesan.
  - **Perilaku terkonfirmasi tanpa backend (`R-26`, `R-27`):** saat submit, form memvalidasi field lalu menyusun pesan terformat (`Nama`, `Kota/Perusahaan`, `Kebutuhan`, `Pesan`) dan mengarahkan ke WhatsApp `https://wa.me/6281511977397?text=...`. Tidak ada backend, tidak ada form mati, dan label tombol wajib transparan: **`Kirim via WhatsApp`** / **`Send via WhatsApp`**.
  - **4 State Wajib (`R-27`, `C-4`):**
    - *Idle*: siap diisi.
    - *Submitting / Preparing*: tombol `disabled`, teks berubah `Menyiapkan pesan WhatsApp...` / `Preparing WhatsApp message...`.
    - *Success / Fallback*: banner `#121824` bertepi `#6EE7B7` + ikon centang + tautan cadangan langsung ke `+62 815 1197 7397`, `icad.albanna@gegazgokart.com`, dan `antok.suryanto@gmail.com`.
    - *Error / Validasi*: teks `#FCA5A5` + `aria-invalid="true"` + `aria-describedby` tepat di bawah field bermasalah (tidak warna saja; sebutkan penyebab dan langkah perbaikan).

### 5.7 Roster Klien Tipografi & Sorotan Kasus (`ClientRoster`)
- **Konten terverifikasi (seluruh 7 klien disetujui tayang owner 28 Des 2026):**
  - **Highlight B2B utama:** `PT Honda Prospect Motor` (pembelian `15 unit` gokart GEGAZ untuk penyelenggaraan event).
  - **Daftar 7 klien / operator:** `Bigs Bali`, `Champ Gokart`, `PT Honda Prospect Motor`, `Noah Park`, `Twofive`, `Zone 73`, `Karting Star Bali`.
- **Aturan visual anti-slop (`R-23`):** sampai file logo SVG/PNG monokrom resmi diterima, tampilkan daftar nama klien memakai tipografi bersih `Chakra Petch` `600` (`#F3F6FA`) di dalam sel berbatas `1px` `#1E2D45` pada permukaan `#121824`. **Dilarang menggambar ulang atau membuat logo SVG palsu/tiruan.**
- **Layout:** split asimetris (sorotan kasus `PT Honda Prospect Motor` 15 unit di `5 col` kiri + grid `2/3` kolom daftar tipografi 7 klien di `7 col` kanan; di mobile `375px` bertumpuk 1 kolom lalu 2 kolom).

---

## 6. Aturan Responsif Mobile `375px`, Breakpoint & Hygiene Aset

| Breakpoint | Rentang | Kolom Grid | Gutter | Tinggi Header | Aturan Utama |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Mobile S/M | `375px` - `639px` | `1` (telemetry `2+2+1`) | `20px` | `56px` | Zero overflow horizontal; header hanya `Logo + ID|EN + Menu`; tombol `>= 44x44px` dengan jarak `>= 8px`; input `16px`; tabel jadi tumpukan vertikal; hero memakai `--scrim-hero-mobile` |
| Tablet P | `640px` - `767px` | `2` | `24px` | `60px` | Foto gallery 2 kolom; CTA ganda berdampingan jika cukup lebar |
| Tablet L | `768px` - `1023px` | `2` - `3` (telemetry `3+2`) | `32px` | `64px` | Nav masih lewat tombol `Menu` agar 5 menu + switcher + CTA tidak sesak |
| Laptop / Desktop | `1024px` - `1440px+` | `12` (`max-width: 1280px`) | `48px` | `72px` | Nav 1 baris penuh tampil; layout asimetris `7:5` / `5:7` aktif |

Aturan ketahanan string panjang, media, dan kurasi aset (`antislop-layoutmobile`, `R-23`, `R-40`):
- Setiap slot teks di dalam flex/grid (terutama `icad.albanna@gegazgokart.com`, `antok.suryanto@gmail.com`, URL Google Maps, media sosial, dan judul produk) wajib memakai `min-width: 0; overflow-wrap: anywhere;` dan tombol/ikon di sebelahnya memakai `flex-shrink: 0;`.
- Jika memakai bar CTA WhatsApp sticky bawah khusus mobile (`< 640px`), wajib menambahkan `padding-bottom: calc(80px + env(safe-area-inset-bottom))` pada `<main>`/`<footer>` agar baris footer terakhir tidak pernah tertutup.
- Gambar Hero utama wajib berupa elemen `<img>` HTML dengan `fetchpriority="high"` dan `loading="eager"` (dilarang CSS background untuk gambar LCP utama atau `loading="lazy"` di atas fold). Semua gambar di bawah fold memakai `loading="lazy" decoding="async"`.
- **Inventaris aset terverifikasi (`c2df68b` + audit fix):** `104` file di `site/public/images/` (`63` WebP primer termasuk `3` file `hero/` native `1920x1280` + `1` PNG master logo + `40` WebP `optional-racing/` terisolasi; `103/103` entri `assets-manifest.json` ada di disk, total **`9.44 MB`**, `0` file `circuit/` > `220 KB`).
- **Status kurasi foto final (28 Des 2026):**
  - Seluruh slot Hero dan Produk GEGAZ **hanya** memakai file dari `hero/`, `circuit/`, `factory/`, `chassis-parts/`, `shipping/`, dan `logo/`.
  - **Dilarang memakai `#3419`** (`factory/3419-IMG_3187.webp`) sebagai foto utama pabrik karena pekerja bersandal dan APD minim terlihat jelas; gunakan `#3373` dan `#3362`.
  - **Dilarang memakai gambar penuh `#4114`** (`chassis-parts/4114-Steer_gegaz_17_.webp`) karena title block memuat nama perusahaan pihak ketiga (`PT METAPLAS CITRA CEMERLANG / Terra Engineering`) dan nama perorangan; di v1 dilewati dan diganti foto fisik setir embos `#3431`.
  - **Foto helm `#3621` (DISETUJUI OWNER 28 Des 2026):** `factory/3621-IMG_3863.webp` boleh tayang pada slot Heritage `/factory` dengan caption historis jujur (`M. Irsyad Al-Bana` dan identitas awal `Gegaz Kart Flow`).
  - **Konteks arsip foto sirkuit:** karena sirkuit rental publik sebelumnya sudah tidak beroperasi, foto `#3347`, `#3353`, `#3354`, `#3338`, `#157`, dan `#163` wajib selalu diberi caption arsip/uji lintasan historis (`2017 - 2018` / dokumentasi unit), tidak boleh mengklaim sirkuit rental publik masih buka hari ini.
  - **Lini listrik di-skip untuk v1:** tidak menampilkan kartu produk listrik dan tidak memakai 5 foto KMLI mahasiswa di `optional-racing/`.
- Landmarks semantik & SEO per dokumen (`R-39`): `<html lang="id">` atau `<html lang="en">`, skip link ke `#main-content`, `<header>`, `<nav aria-label="...">`, `<main id="main-content">`, `<footer>`, satu `<h1>` per halaman, tanpa `user-scalable=no`.

---

## 7. Alasan Satu Baris per Keputusan Utama (`R-31`)

| Keputusan Desain | Alasan Satu Baris |
| :--- | :--- |
| Tema gelap obsidian `#0B0F17` di semua 5 halaman | Menonjolkan percikan las, sasis biru, dan foto aspal sirkuit sekaligus menghilangkan tema belang seperti referensi CRG lama. |
| Biru tua `#0F2747` / `#13345E` sebagai surface struktural | Menurunkan identitas fisik langsung dari powdercoat sasis tubular biru GEGAZ (`#3159`/`#3164`). |
| Biru muda `#38BDF8` hanya untuk aksen teknis & fokus | Membedakan status/telemetri dan fokus keyboard secara konsisten tanpa menyebarkan aksen ke semua tombol. |
| Oranye `#F97316` dengan teks gelap `#0B0F17` (`6.84:1`) | Memberi aksen konversi balap yang menonjol di atas biru/karbon dan memenuhi WCAG AA (berbeda dengan teks putih yang hanya `2.80:1`). |
| Display `Chakra Petch` + Body `Plus Jakarta Sans` | Memadukan karakter mekanis-motorsport pada judul dan keterbacaan bersih dwibahasa pada paragraf dalam batas 2 keluarga font. |
| `tabular-nums` pada harga, kode, langkah, dan tabel spek | Menjaga angka teknis sejajar vertikal agar mudah dipindai pembeli B2B. |
| Ritme asimetris (`RHYTHM 3`) tanpa kotak-dalam-kotak | Mencegah tampilan kartu seragam ala template AI dan memberi bobot editorial pada bukti foto pabrik asli. |
| Radius tajam `2px` hingga `6px`, tanpa glow/pill | Mencerminkan estetika rangka baja las dan instrumen pit, bukan antarmuka SaaS konsumen. |
| Tab bernama (`Sasis & Las`, dll.) menggantikan tab angka `1-5` | Pembeli teknis langsung tahu isi tiap tab sebelum mengklik atau menavigasi dengan keyboard. |
| Label menu `Pabrik & Profil` pada rute `/factory` | Mencerminkan operasional aktif workshop manufaktur karena sirkuit rental publik sudah tidak beroperasi. |
| Roster tipografi 7 klien + kasus `PT Honda Prospect Motor (15 unit)` | Menampilkan klien yang sudah disetujui owner secara jujur tanpa memalsukan/menjiplak file logo SVG (`R-23`). |
| Tanpa section testimoni, rating, award, atau PDF fiktif | Mematuhi kejujuran fakta (`R-17`/`R-18`/`R-38`); PDF diganti CTA WhatsApp dan estimasi dimensi diberi label transparan. |
| Form `/contact` redirect WhatsApp terformat (`Kirim via WhatsApp`) | Menghindari form mati tanpa backend pada situs statis Cloudflare Pages dan langsung masuk ke jalur komunikasi aktif owner (`+62 815 1197 7397`). |
| Eksklusi `#3419` dan `#4114` penuh dari slot v1 | Menjaga kredibilitas visual K3 bengkel (`#3419` pekerja bersandal/APD minim) dan privasi title block pihak ketiga (`#4114`). |
| Alur bisnis 4 langkah (`01`-`04`) | Mengikuti proses nyata turnkey sirkuit dari `BRIEF-DESAIN-GEGAZ.md`, bukan template 3 langkah generik. |
| `MOTION 1` tanpa scroll-reveal/loop | Fokus pada kecepatan baca, keterandalan mobile, dan penghormatan `prefers-reduced-motion`. |
