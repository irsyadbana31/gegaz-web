# BRIEF-DESAIN-GEGAZ - Website `gegazgokart.com`

Sumber kebenaran untuk arah brand, copy, struktur halaman, design tokens, dan pemetaan foto asli. Semua informasi tanpa sumber pasti diberi label **`[PERLU KONFIRMASI OWNER]`** dan **tidak boleh dikarang**.

> **Sinkronisasi v1.2 (28 Des 2026):** Dokumen ini telah diselaraskan dengan `DESIGN.md` dan `COPY-BILINGUAL.md` v1.2 berdasarkan jawaban owner (`JAWABAN-LAMPIRAN-A` + konfirmasi final). Keputusan kunci: **sirkuit rental publik lama sudah tutup** (fokus aktif adalah workshop manufaktur di Sertajaya, Cikarang), **lini kendaraan listrik di-skip pada v1**, **guard bemper keliling bahan HDPE** terkonfirmasi, **seluruh 7 klien disetujui tayang** (`PT Honda Prospect Motor` membeli `15 unit` untuk event), dan foto `#3621` disetujui sementara `#3419` & `#4114` penuh dieksklusi.

---

## 1. Profil Brand & Fakta Terverifikasi

- **Nama Brand:** GEGAZ Karting / PT GEGAZ Gokart Manufactura (`gegazgokart.com`)
- **Lokasi Workshop Manufaktur:** Sertajaya, Cikarang, Kab. Bekasi, Jawa Barat (`-6.296392, 107.181776`, pin `https://maps.app.goo.gl/67yAuAZ6egbiyxzc6?g_st=ac`). **Catatan:** sirkuit rental publik sebelumnya di belakang Stadion Wibawa Mukti sudah **tidak beroperasi**; jangan cantumkan alamat lama Jababeka II atau listing Maps lama `-6.310334, 107.183305` (`Permanently Closed`) - `[TERKONFIRMASI OWNER]`
- **Jam Operasional Workshop:** Senin - Sabtu, 08.00 - 17.00 WIB (Minggu tutup) - `[TERKONFIRMASI OWNER]`
- **Bidang Usaha (3 Lini Inti):**
  1. **Manufaktur & Penjualan Gokart Lokal:** Unit Cadet (anak, Honda 4-tak 160 cc), Rental Dewasa (Honda 4-tak 200 / 270 cc, berat 135 kg), dan Racing/Custom dengan sasis pipa OD 32 mm, guard bemper keliling HDPE, rem hidrolik, axle 30 mm, velg aluminium internal, ban Deli Tire, garansi rangka 1 tahun. Kapasitas `50 unit/bulan` (lini listrik di-skip v1) - `[TERKONFIRMASI OWNER]`
  2. **Paket Bisnis Sirkuit Rental (Turnkey):** Minimum armada `10 unit`, safety gear, sparepart, konsultasi desain/konstruksi/maintenance trek, serta panduan operasional & marketing - `[TERKONFIRMASI OWNER]`
  3. **Pengadaan Armada Event & Suku Cadang:** Suplai armada event korporat (termasuk `PT Honda Prospect Motor` sebanyak `15 unit`) dan suku cadang langsung dari workshop Sertajaya - `[TERKONFIRMASI OWNER]`
- **Kontak & Kanal Sosial:**
  - Email bisnis: `icad.albanna@gegazgokart.com` - `[DIKUNCI OWNER]`
  - Email owner: `antok.suryanto@gmail.com` - `[DIKUNCI OWNER]`
  - WhatsApp / Telepon: `+62 815 1197 7397` (`https://wa.me/6281511977397`, aktif - Antok Suryanto, Owner GEGAZ) - `[DIKUNCI OWNER]`
  - Instagram: `@gegazkarting`
  - YouTube: `@gegazkarting2753`
  - Facebook: `gegazmanufactura`
- **Bahasa & Kebijakan Harga (`[DIKUNCI OWNER]`):**
  - Bahasa website: **Bilingual (`ID / EN`)** - switcher ringkas `ID | EN` di header.
  - Harga unit gokart: tampilkan **`Mulai dari Rp 35 juta`** (`Starting from IDR 35M` untuk versi EN). Penawaran lengkap / spec sheet / paket bisnis diminta langsung via WhatsApp (`[DIKUNCI OWNER]`).
- **Daftar Klien yang Disetujui Tayang (`28 Des 2026`):**
  - `Bigs Bali`, `Champ Gokart`, `PT Honda Prospect Motor` (`15 unit` untuk event), `Noah Park`, `Twofive`, `Zone 73`, `Karting Star Bali`. Tampilkan sebagai roster tipografi bersih hingga file logo SVG/PNG resmi diterima (`R-23`).
- **Status Item Bisnis:**
  - `0` item memblokir untuk Fase 2 - 4. Dimensi fisik (`mm`) dan berat Cadet di tabel spek memakai estimasi referensi kelas racing standar + bumper HDPE (rincian aktual produksi via WhatsApp).

---

## 2. Arah Visual, Palet & Standar Anti-AI-Slop

### Tema & Palet Warna (dari `Website gokart.pdf` + identitas fisik sasis GEGAZ)
- **Kanvas Utama (Konsisten di SEMUA Halaman):** Dark Motorsport Engineering (obsidian/karbon gelap `#0B0F17`-`#121824` agar foto bengkel, las, sasis biru, dan trek menonjol; **jangan** belang dark/light seperti referensi CRG 2015).
- **Biru Tua (Struktural / Surface Primer):** Turunan navy teknis `#0F2747` / `#13345E` (selaras dengan sasis tubular biru powdercoat GEGAZ).
- **Biru Muda (Highlight Teknis / Telemetry):** Biru elektrik terukur `#38BDF8` / `#4DA3FF` (hanya untuk garis aksen, badge teknis, angka aktif, hover state).
- **Oranye (CTA Utama & Aksen Balap):** `#F97316` / `#FF6B1A` (untuk tombol aksi utama seperti *Minta Penawaran*, *Konsultasi Paket Bisnis*, *Chat WhatsApp* - pastikan kontras teks memenuhi WCAG AA `>= 4.5:1`).
- **Teks:** Putih bersih `#F3F6FA` untuk heading/primer, abu-abu sejuk terbaca `#A8B3C5` untuk sekunder (jangan abu-abu pucat sulit dibaca).

### Tipografi & Layout
- **Maksimal 2 keluarga font:**
  1. Display geometris/motorsport tegas (mis. `Chakra Petch` / `Space Grotesk` / `Barlow Condensed` - diputuskan final di `DESIGN.md`).
  2. Body sans bersih (mis. `Plus Jakarta Sans` / `DM Sans` / `Manrope`) dengan `font-variant-numeric: tabular-nums` pada angka spesifikasi, kode unit, dan harga.
- **Navigasi:** 1 baris ringkas, logo master GEGAZ kiri (`#4112`), 5 menu utama + switcher bahasa **`ID | EN`** + 1 tombol CTA kanan. Header transparan di atas Hero dan solid dengan border halus saat di-scroll.

### Pelajaran dari Referensi CRG (`Website gokart.pdf` hal. 2-4)
- **Yang Diambil:**
  - Atmosfer gelap motorsport ber-kontras tinggi.
  - **5-Point Quick-Spec Telemetry Strip** pada halaman produk (Target/Usia, Mesin/Motor, Sistem Rem, Garansi Rangka, Opsi Kustomisasi - isi hanya data terkonfirmasi!).
  - **Macro Hardware Detail Showcase** dengan **tab bernama** (bukan angka `1 2 3 4 5` seperti CRG): *Sasis & Las*, *Setir & Pedal*, *Rem & Axle*, *Produksi Velg*, *Mesin & Penggerak*.
  - Tabel spesifikasi teknis terkelompok + bukti foto pabrik nyata.
- **Yang Dibuang:**
  - Tema belang (Home gelap, Product putih polos), sidebar kanan kosong 25% untuk 2 link, dinding teks abu-abu pucat, strip counter media sosial jadul, dan teks terjemahan mesin.

### Larangan Keras Copywriting & Struktur (Anti-AI-Slop)
- **Dilarang memakai frasa klise web lama/AI:** *"premier destination"*, *"meticulously crafted"*, *"cutting-edge design"*, *"unleash high torque"*, *"unforgettable karting adventure"*, *"take your business to the next level"*, tanda em dash berlebihan.
- **Tulis fakta konkret & langsung:** contoh *"Sasis tubular dilas di atas jig internal di Cikarang"*, *"Produksi velg aluminium dari bahan mentah hingga coating hitam"*, *"Pengiriman peti kayu ke seluruh Indonesia"*.
- **Dilarang menambah section kosong/fiktif:** buang *Job Listings*, *Employee Benefits*, *Award Logos*, *Financing Options*, dan *Testimoni/Rating Bintang* jika belum ada data nyata dari owner.

---

## 3. Sitemap Final (5 Halaman Ramping)

1. **`/` - Home**
   - Hero full-bleed (`site/public/images/hero/3373-IMG_2864.webp`, native `1920x1280`, `124.8 KB`; alternatif `hero/3362-IMG_2852.webp`, `hero/3164-IMG_3759.webp`, atau arsip `circuit/3353-IMG_7422.webp` + headline tajam + 2 CTA: *Lihat Unit & Spek* & *Konsultasi Paket Bisnis*).
   - Strip 3 Lini Bisnis (Manufaktur Unit, Paket Bisnis Turnkey, Pengadaan Event & Suku Cadang).
   - **Bukti Pabrik Cikarang (*Made in Indonesia*):** grid editorial proses nyata (tanpa duplikasi Hero) - jig sasis `#3362`, potong pipa `#3375`, velg mentah -> coating `#3139`/`#3178`, rakit mekanik `#3162`.
   - Highlight Produk (Cadet 160 cc, Rental Dewasa 200/270 cc, Racing & Custom; lini listrik di-skip v1) -> link ke `/products`.
   - Ringkasan Paket Bisnis Turnkey + bukti pengiriman peti kayu/forklift (`#2541`, `#1901`) -> link ke `/business-package`.
   - Roster tipografi 7 klien yang disetujui + sorotan kasus `PT Honda Prospect Motor` (`15 unit` untuk event).
   - CTA Penutup + Footer ringkas (kontak, 2 email, workshop Sertajaya, jam `Senin - Sabtu 08.00 - 17.00 WIB`, sosial).
2. **`/products` - Products & Specifications**
   - Katalog model unit GEGAZ (foto unik per baris + indikator harga **`Mulai dari Rp 35 juta`**).
   - *5-Point Quick-Spec Telemetry Strip* (termasuk guard bemper keliling HDPE).
   - *Interactive Hardware Detail Showcase* (5 tab bernama memakai foto close-up asli unik: Sasis & Las, Setir & Pedal, Rem & Axle, Produksi Velg, Mesin & Penggerak).
   - Tabel spesifikasi teknis terkelompok (tanpa nama kompetitor di tabel publik; dimensi estimasi referensi berlabel transparan) + tombol *Minta Penawaran via WhatsApp* & *Minta Spec Sheet via WhatsApp* (tanpa tombol unduh PDF di v1).
   - FAQ singkat produk (garansi, kustomisasi, bumper HDPE, sparepart).
3. **`/business-package` - Turnkey Rental Business Package**
   - Proposisi nilai membangun sirkuit rental dari nol bersama produsen lokal (`min. 10 unit`, `50 unit/bulan`).
   - Apa saja yang termasuk (armada kart, safety gear, sparepart, konsultasi layout/barrier, panduan operasional & marketing).
   - Alur kerja 4 langkah (Konsultasi Lahan -> Desain & Produksi -> Pengiriman & Instalasi -> Servis & Sparepart).
   - Bukti skala produksi & pengiriman (`#3427`, `#3643`, `#2541`, `#1901`, `#1902`) + bukti kasus `PT Honda Prospect Motor` (`15 unit`).
   - FAQ bisnis & CTA konsultasi langsung.
4. **`/factory` - Pabrik & Profil (`Factory & Heritage`)**
   - Profil singkat workshop manufaktur GEGAZ di Sertajaya, Cikarang (`50 unit/bulan`, Hero `site/public/images/hero/3362-IMG_2852.webp` `1920x1280`).
   - Blok fabrikasi & produksi velg (memakai `#3373`, tanpa duplikasi Hero `#3362`, tanpa `#3419`).
   - Blok arsip historis lintasan Wibawa Mukti & *Gegaz Fun Race* `2017 - 2018` (`#3347`, `#3353`, `#3354`, `#3338`) dengan keterangan tegas bahwa sirkuit rental publik lama sudah tidak beroperasi.
   - Rekam jejak balap (`Eshark Rok Cup Indonesia 2018 Seri 1`, Sentul) & pasokan event `PT Honda Prospect Motor` (`15 unit`).
   - Sentuhan heritage lokal (setir embos `#3431` & helm `#3621` disetujui owner; `#4114` penuh dieksklusi).
5. **`/contact` - Contact & Workshop Location**
   - Kartu aksi cepat: **WhatsApp** (utama `+62 815 1197 7397`), Telepon, 2 Email (`icad.albanna@gegazgokart.com`, `antok.suryanto@gmail.com`), Jam Operasional (`Senin - Sabtu, 08.00 - 17.00 WIB`), Sosial (`@gegazkarting`, `@gegazkarting2753`, `gegazmanufactura`).
   - Form inquiry redirect WhatsApp (`Kirim via WhatsApp`, tanpa backend): Nama, Kota/Perusahaan, Kebutuhan (`Beli Unit` / `Paket Bisnis` / `Pengadaan Event / Korporat` / `Sparepart`), Pesan.
   - Lokasi workshop Sertajaya, Cikarang (`-6.296392, 107.181776`) + tombol aktif `Buka Workshop di Google Maps` (`https://maps.app.goo.gl/67yAuAZ6egbiyxzc6?g_st=ac`).

---

## 4. Peta Aset Foto Terkurasi (103 Aset Manifest Terverifikasi)

Seluruh file berikut sudah lolos audit visual dari Google Drive `Backup ayah` (**nol** foto Google/internet kompetitor, **nol** drift trike/non-gokart, **nol** foto blur/rusak).

### A. Aset Utama - 100% GEGAZ & Lokal Murni *(Prioritas Utama)*

| Slot Web | `#IDX` Terpilih | Catatan Visual & Penggunaan |
| :--- | :--- | :--- |
| **Logo Master** | `#4112` | `GEGAZ_KART_Logo_Master.png` (`2480×1187`). Header & footer. |
| **Hero Native `1920x1280`** | `hero/3373`, `hero/3362`, `hero/3164` | Konversi q82 dari raw `5184x3456` (`c2df68b`, `124.8 - 169.4 KB`): Home Hero `hero/3373`, Factory Hero `hero/3362`, kandidat alternatif `hero/3164`. |
| **Hero & Sirkuit Cikarang** | `#3353`, `#3347`, `#3354`, `#3338`, `#3339`, `#3340`, `#157`, `#158`, `#159`, `#162`, `#163`, `#165`, `#166` | Panorama sirkuit kosong `#3353`, pit + Stadion Wibawa Mukti `#3347`, banner `GEGAZ KARTING - READY TO RACE` `#3338`/`#3339`, barisan armada `#157`, aksi start/finish `#163`. |
| **Las, Jig, Gerinda & Bengkel** | `#3373`, `#3362`, `#3383`, `#3375`, `#3162`, `#3372`, `#3422`, `#3430`, `#3363`, `#3205`, `#3209`, `#1899`, `#1896`, `#161`, `#160`, `#4326`, `#4327` | Las busur `#3373`, jig sasis `#3362`, potong pipa `#3375`, rakit 2 mekanik `#3162`, gerinda `#3383`. **`#3419` DIEKSKLUSI** (pekerja bersandal/APD minim). |
| **Sasis & Part Asli GEGAZ** | `#3431`, `#3159`, `#3164`, `#3165`, `#3168`, `#3427`, `#2545`, `#3203`, `#3169`, `#3630`, `#1900`, `#2552` | **Signature GEGAZ:** setir embos `#3431`, sasis biru `GEGAZ` `#3159`/`#3164`, rem/axle `#3165` + rantai/gir `#3630`, pedal `#2545`, stok sasis wrapped `#3427`. **`#4114` penuh DIEKSKLUSI** (title block pihak ketiga). |
| **Produksi Velg (Before-After & QC)** | `#3139`, `#3178`, `#3643`, `#3631`, `#3628`, `#3627`, `#3619`, `#3604`, `#3601`, `#3589`, `#3595` | Pasangan cerita manufaktur kuat: aluminium mentah `#3139` -> coating hitam `#3178` / tumpukan `#3643` -> QC teknisi `#3628` -> studio `#3601`/`#3589`/`#3604`. |
| **Pengiriman Nasional** | `#2541`, `#1901`, `#1902` | Peti kayu outdoor `#2541`, forklift gudang `#1901`, truk pengiriman `#1902` - bukti kuat B2B. |
| **Heritage / About** | `#3621` | Helm Arai `M. IRSYAD AL-BANA` / decal `Gegaz Kart Flow` - **DISETUJUI OWNER** (28 Des 2026) dengan caption historis jujur. |

### B. Aset Sekunder / Opsional (`optional-racing/` - Review Sebelum Tayang)
- **Aksi Balap Panning Canon 7D (Atmosfer Motorsport):** `#3546`, `#3545`, `#3513`, `#3510`, `#3528`, `#3516`, `#3548`, `#3544`, `#3525`, `#3521`, `#3515`, `#3514`, `#3502`, `#3500`, `#3487`, `#3486`, `#3483`, `#3519`, `#3495`, `#3309`, `#3341`, `#2546`. *(Terisolasi; jangan dipakai di v1 tanpa izin eksplisit.)*
- **Unit Ber-livery Pihak Ketiga (Red Bull / Ferrari / Shell / Pertamina):** `#3148`, `#3145`, `#3141`, `#1897`, `#1898`, `#3564`, `#3569`, `#3577`, `#3275`, `#3269`, `#3303`, `#3479`, `#3476`. *(Terisolasi.)*
- **Proyek Mahasiswa KMLI (5 foto):** `#3412`, `#3396`, `#3403`, `#3401`, `#3411`. *(Lini listrik di-skip pada v1; tetap terisolasi.)*

### C. Gap Aset untuk Iterasi v1.1 (Opsional, Tidak Memblokir Fase 2 - 4)
1. **2 - 3 foto unit terbaru 2026** (khususnya unit Cadet 160 cc) & workshop Sertajaya (landscape bersih).
2. **File logo klien resmi** (PNG transparan atau SVG seragam monokrom) untuk mengganti roster tipografi 7 klien.
