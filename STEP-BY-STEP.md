# STEP-BY-STEP — Rebuild Web `gegazgokart.com` (Repo `gegaz-web`)

Dokumen kerja utama untuk membangun ulang website **GEGAZ Karting / PT GEGAZ Gokart Manufactura** dari nol dengan standar visual & performa tinggi, bebas AI slop, dan berbasis **100 aset asli** (99 foto kamera/DSLR + 1 logo master).

---

## Aturan Keras (Wajib Dipegang Semua Agent)

1. **Single-writer per repo/fase:** Hanya satu agent (Muse / AGY / Gemini) yang boleh mengedit file atau branch pada satu waktu. Selesai tugas -> commit -> serah terima.
2. **Real-photo-first:** Dilarang membuat mockup dengan kotak placeholder abu-abu atau lorem ipsum. Gunakan foto asli WebP & copy faktual sejak Fase 2.
3. **Nol data karangan:** Dilarang mengarang harga, spesifikasi mesin/kecepatan, testimoni, rating bintang, atau klaim penghargaan. Semua yang belum pasti wajib diberi label `[PERLU KONFIRMASI OWNER]`.
4. **Livery & konteks hygiene:** Slot Hero utama dan Produk GEGAZ wajib memakai unit/sasis GEGAZ murni. Foto ber-livery pihak ketiga (Red Bull, Ferrari/Shell, Pertamina) dan 5 foto EV mahasiswa (KMLI) disimpan di folder terpisah (`optional-racing/`) dan tidak boleh tampil sebagai produk GEGAZ tanpa ACC owner atau crop ketat.
5. **Satu sumber kebenaran:** `BRIEF-DESAIN-GEGAZ.md` adalah acuan konten & aset; `DESIGN.md` (dibuat di Fase 1) adalah acuan warna, tipografi, dan komponen.

---

## Fase 0 — Fondasi Repo & Asset Pipeline (Muse / AGY Box)

1. **Aktifkan `ChromeDevTools MCP`** di AGY Box untuk audit DOM, console, network, screenshot multi-viewport, dan Lighthouse.
2. **Buat repo `gegaz-web` (GitHub Public — `[DIKUNCI OWNER]`)** dengan struktur ramping:
   *(Hygiene repo Public: dilarang commit `.env`/kredensial, dokumen internal/invoice/NPWP, maupun `assets-raw/` — pastikan semuanya masuk `.gitignore`.)*
   ```text
   gegaz-web/
   ├── AGENTS.md
   ├── BRIEF-DESAIN-GEGAZ.md
   ├── STEP-BY-STEP.md
   ├── DESIGN.md                 # dikunci di Fase 1
   ├── skills/                   # panduan singkat per fase (brief, mockup, build, release)
   ├── assets-raw/               # DI-.gitignore! Jangan commit foto mentah 5–7 MB ke Git
   ├── mockup/                   # 3 varian Home + halaman dalam statis
   └── site/                     # kode produksi + site/public/images/*.webp
   ```
   *(Catatan: jangan masukkan `foto-web-gegaz-lama.zip` ke repo karena 0 foto valid di dalamnya — isinya hanya wrapper HTML Wayback yang gagal.)*
3. **Asset Pipeline Wajib (sebelum masuk Git & mockup):**
   - Gabungkan seluruh **100 file asli hasil kurasi Drive** (`57` foto Batch 1+2 + `25` foto Batch 3a + `17` foto Batch 3b + `GEGAZ_KART_Logo_Master.png`).
   - Pisahkan ke subfolder semantik di `assets-raw/` dan hasil WebP-nya di `site/public/images/`:
     - `logo/` (`GEGAZ_KART_Logo_Master.png` -> optimize PNG transparan + WebP)
     - `hero/` & `circuit/` (panorama sirkuit Cikarang, banner, pit, event)
     - `factory/` (las `#3373`, jig `#3362`, gerinda, potong pipa, mekanik, bengkel)
     - `chassis-parts/` (sasis biru `GEGAZ`, setir embos `#3431`, rem/axle, pedal, velg mentah -> coating, mesin, CAD setir)
     - `shipping/` (peti kayu, forklift, truk pengiriman)
     - `optional-racing/` (aksi balap Canon 7D, unit livery pihak ketiga, EV KMLI — terpisah agar tidak salah pakai)
   - Konversi seluruh foto ke **WebP** + strip metadata EXIF:
     - Hero / Banner: lebar maks **`1920 px`**, quality `82`
     - Card / Galeri / Detail Part: lebar maks **`1200 px`**, quality `80`
     - Target ukuran: **`< 250 KB/foto`** (total `~488 MB` mentah turun menjadi `~12–20 MB` siap web).
   - Simpan pemetaan file asli -> WebP (`id`, `path`, `width`, `height`, `size_kb`, `slot`, `livery_flag`) ke `assets-manifest.json`.
4. **Commit & push** fondasi repo ke GitHub.

- **Gate Fase 0:** `assets-manifest.json` berisi 100 aset valid, nol file `> 500 KB` di `site/public/images/`, `assets-raw/` masuk `.gitignore`.

---

## Fase 1 — Kunci Brief, Copy Faktual & Design Tokens (Owner + AGY/Muse)

1. Owner menjawab semua poin `[PERLU KONFIRMASI OWNER]` di `BRIEF-DESAIN-GEGAZ.md`.
2. Kunci **`DESIGN.md`**:
   - Tema gelap konsisten di seluruh halaman (obsidian/karbon — **bukan** belang dark/light).
   - Palet brand: **Biru Tua** (struktur/permukaan utama), **Biru Muda** (aksen teknis/telemetry), **Oranye** (CTA utama & aksen balap dengan kontras WCAG AA `>= 4.5:1`).
   - Maksimal **2 keluarga font** + `font-variant-numeric: tabular-nums` untuk spek/angka teknis.
   - Daftar komponen inti: header ramping 1 baris, 5-point quick-spec telemetry strip, tab bernama detail hardware (bukan angka `1–5`), tabel spek terstruktur, blok bukti pabrik, CTA WhatsApp jelas.
3. Siapkan **copy final bilingual (`ID / EN`) bebas AI slop**. Hapus frasa klise lama (*"premier destination"*, *"meticulously crafted"*, *"cutting-edge"*, *"unforgettable"*). Harga publik mengacu keputusan owner: **`Mulai dari Rp 35 juta`** (`Starting from IDR 35M`), penawaran detail via WhatsApp.

- **Gate Fase 1:** `BRIEF-DESAIN-GEGAZ.md` & `DESIGN.md` di-ACC owner.

---

## Fase 2 — Mockup Home Real-Photo (3 Varian -> Pilih 1)

1. Bangun **3 varian static HTML/CSS** untuk halaman **Home** (Desktop `1440×900` + Mobile `375×812`) yang langsung memakai **foto WebP asli** dan **copy faktual**:
   - **Varian A — Industrial Motorsport Editorial:** kanvas gelap karbon tegas, dominan foto las `#3373`, jig `#3362`, dan sasis `GEGAZ` `#3164` / setir embos `#3431`.
   - **Varian B — Technical Showcase (CRG-Spirit):** grid presisi, *5-point telemetry spec strip*, dan tab interaktif komponen sasis/mesin/velg.
   - **Varian C — Track-First High-Energy:** hero lebar sirkuit Cikarang berlatar Stadion Wibawa Mukti (`#3347`/`#3353`) + aksi event (`#163`/`#3546`) penuh layar.
2. **Evaluasi read-only** (sesi Gemini web terpisah): audit visual terhadap tipografi, kontras, keseimbangan ruang, mobile framing, dan ciri AI slop. Output wajib: `PASS/FAIL` per varian + alasan konkret + saran perbaikan spesifik.
3. **Gerbang ACC Owner:** Owner memilih 1 varian (atau kombinasi elemen terbaik dari 2 varian) dan meminta revisi sampai puas. **Dilarang lanjut ke Fase 3 sebelum owner ACC.**

---

## Fase 3 — Mockup 4 Halaman Dalam

1. Perluas varian pemenang ke 4 halaman dalam dengan sistem desain & tone gelap yang konsisten:
   - **Products** (katalog unit rental/racing/custom/electric + spec strip + macro hardware showcase + tabel spek + CTA penawaran)
   - **Business Package** (paket turnkey bangun sirkuit dari nol: armada, safety gear, konsultasi trek, sparepart, bukti kirim `#2541`/`#1901`, FAQ bisnis)
   - **Factory & Circuit** (kisah & kapasitas manufaktur Cikarang, galeri pabrik/velg/sirkuit, event & heritage `#3621`)
   - **Contact** (tombol WhatsApp langsung, email, alamat & embed peta Cikarang, form inquiry ringan)
2. **Gerbang ACC Owner:** Owner memeriksa & menyetujui tiap halaman (desktop & mobile).

---

## Fase 4 — Build Produksi & Audit Kuantitatif (AGY CLI Box — Single Writer)

1. Bangun `site/` dari mockup yang sudah di-ACC (stack statis cepat untuk Cloudflare Pages, direkomendasikan **Astro + Tailwind v4** atau Vite static sesuai pilihan di repo) dengan mematuhi Google Modern Web Guidance:
   - Tepat **1 tag `<h1>`** per halaman, struktur heading semantik (`h1 -> h2 -> h3`).
   - Gambar responsif (`srcset`/WebP, `width`/`height` eksplisit agar CLS `0`, `loading="lazy"` di bawah fold, `fetchpriority="high"` hanya di gambar Hero).
   - Metadata SEO lengkap (`title`, `description`, canonical, OpenGraph image untuk preview share WhatsApp).
   - Zero dead links, zero console warnings, zero dummy forms.
   - **Header & i18n:** switcher bahasa `ID | EN` bekerja mulus di seluruh 5 halaman (beserta tag `lang` & `<title>`/`description` sesuai bahasa aktif).
   - **Audit Kuantitatif & Visual via `ChromeDevTools MCP`** pada 3 viewport (`375px`, `768px`, `1440px`):
   - `0` console error & `0` failed network request.
   - `0` broken image (`naturalWidth > 0` semua) & `0` horizontal overflow.
   - **Target Lighthouse:** Performance **`>= 90`**, Accessibility **`>= 95`**, Best Practices **`>= 95`**, SEO **`>= 95`**.
   - Verifikasi semua tautan keluar: WhatsApp, Instagram, YouTube, email, dan Google Maps lokasi Cikarang.
3. **Evaluasi akhir read-only** (sesi Gemini web terpisah + cek antislop) dari screenshot desktop & mobile semua 5 halaman.

- **Gate Fase 4:** Semua metrik hijau + screenshot 5 halaman desktop/mobile disetujui owner.

---

## Fase 5 — Deploy Cloudflare Pages & Live QA (Muse)

1. Deploy ke **Cloudflare Pages** (URL preview dulu) dan cek langsung dari HP & desktop asli.
2. Setelah ACC owner, arahkan DNS domain **`gegazgokart.com`** di Cloudflare (HTTPS/SSL otomatis, redirect `www` -> root atau sebaliknya secara konsisten).
3. Verifikasi live: halaman cepat terbuka di jaringan seluler, link WhatsApp langsung membuka chat dengan pesan pra-isi rapi, dan **preview OpenGraph** tampil benar saat link dikirim ke WhatsApp.
4. **Backlog v1.1 (Opsional):** Tambahkan foto 2026 terbaru (unit e-kart / model terbaru & 1 hero *golden hour* sirkuit Cikarang 2026) serta logo klien format PNG transparan/SVG jika sudah terkumpul.

---

## Status Keputusan Owner Sebelum Memulai Fase 0 — **100% TERKUNCI (Siap Eksekusi)**

**Seluruh keputusan utama sudah dikunci (`2026-12-28`):**
- **Repo GitHub `gegaz-web`:** **Public** *(jaga `.gitignore`: nol `.env`, nol NPWP/invoice/dokumen pribadi, nol `assets-raw/` mentah)*.
- **Bahasa web:** **Bilingual (`ID / EN`)** dengan switcher `ID | EN`.
- **WhatsApp bisnis aktif:** **`+62 815 1197 7397`** (`https://wa.me/6281511977397` — Antok Suryanto, Owner GEGAZ).
- **Email bisnis resmi:** **`icad.albanna@gegazgokart.com`**.
- **Harga:** tampilkan **`Mulai dari Rp 35 juta`** (`Starting from IDR 35M`), penawaran lengkap/kustom diminta via WhatsApp.

*(Item konten lanjutan yang boleh menyusul sebelum rilis final di Fase 1/4: daftar nama model & spek resmi per unit, alamat lengkap + pin Maps Cikarang, serta izin/SVG logo klien.)*
