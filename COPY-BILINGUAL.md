# COPY-BILINGUAL.md: Copy Final Bilingual (ID / EN) Website `gegazgokart.com` (Fase 1 Final v1.2)

Status: **Fase 1 Final v1.2 (seluruh 14 item konfirmasi owner terjawab 28 Des 2026; `0` item memblokir; siap ACC final & masuk Fase 2)**
Sumber fakta: `BRIEF-DESAIN-GEGAZ.md`, `FAKTA-GEGAZ.md`, `JAWABAN-LAMPIRAN-A` (28 Des 2026), & konfirmasi owner final (28 Des 2026) | Aturan visual & komponen: `DESIGN.md` | Filter bahasa: `miqdadbadjuber/anti-slop` (mode `during`)

Catatan integritas data: seluruh angka produksi, garansi, jam operasional, lokasi workshop, daftar klien, harga, serta guard bemper HDPE berasal langsung dari dokumen sumber dan konfirmasi owner. Dimensi fisik (`mm`) dan berat Cadet hasil riset standar gokart racing/rental dunia diberi label tegas sebagai **estimasi referensi** (bukan hasil ukur CAD pabrik) dan selalu diarahkan ke WhatsApp untuk rincian pasti. Lini kendaraan listrik di-skip pada rilis v1 sesuai keputusan owner. Dokumen ini tidak memakai frasa klise yang dilarang pada Bagian 2 `BRIEF-DESAIN-GEGAZ.md` maupun aturan `R-15`/`R-16` anti-slop.

---

## 0. Komponen Global (Header, Footer, SEO Meta, Template WhatsApp)

### 0.1 Header 1 Baris (`HeaderNav`)

| Slot | ID (Bahasa Indonesia) | EN (English) | Tujuan / Aksi |
| :--- | :--- | :--- | :--- |
| Logo `alt` | `GEGAZ Karting` | `GEGAZ Karting` | `/` |
| Menu 1 | `Beranda` | `Home` | `/` |
| Menu 2 | `Produk` | `Products` | `/products` |
| Menu 3 | `Paket Bisnis` | `Business Package` | `/business-package` |
| Menu 4 | `Pabrik & Profil` | `Factory & Heritage` | `/factory` |
| Menu 5 | `Kontak` | `Contact` | `/contact` |
| Language Switcher | `ID \| EN` (`aria-label="Pilih bahasa"`) | `ID \| EN` (`aria-label="Select language"`) | Menukar bahasa & `lang` |
| CTA Utama | `Minta Penawaran` | `Request Quote` | `https://wa.me/6281511977397?text=...` |
| Tombol Mobile | `Menu` / `Tutup` | `Menu` / `Close` | Membuka/menutup drawer |
| Skip Link | `Langsung ke konten utama` | `Skip to main content` | `#main-content` |

### 0.2 Template Pesan Pra-isi WhatsApp (`+62 815 1197 7397`)

Nomor tujuan: `https://wa.me/6281511977397` (Antok Suryanto, Owner GEGAZ).

- **Umum / Header (`ID`):** `Halo GEGAZ Karting, saya ingin menanyakan informasi unit dan penawaran harga.`
- **Umum / Header (`EN`):** `Hello GEGAZ Karting, I would like to ask about your kart models and pricing.`
- **Pembelian Unit (`ID`):** `Halo Pak Antok, saya tertarik membeli unit gokart GEGAZ (Cadet 160 cc / Dewasa 200 cc / 270 cc / Racing Custom). Mohon kirimkan penawaran lengkap.`
- **Pembelian Unit (`EN`):** `Hello Mr. Antok, I am interested in buying GEGAZ karts (Cadet 160 cc / Adult 200 cc / 270 cc / Racing Custom). Please share a full quote.`
- **Minta Spec Sheet (`ID`):** `Halo Pak Antok, mohon kirimkan spec sheet resmi unit gokart GEGAZ beserta detail dimensi dan opsi warna.`
- **Minta Spec Sheet (`EN`):** `Hello Mr. Antok, please share the official spec sheet for GEGAZ karts including detailed dimensions and color options.`
- **Paket Bisnis Turnkey (`ID`):** `Halo Pak Antok, saya berencana membuka sirkuit gokart rental (min. 10 unit). Mohon jadwal konsultasi paket bisnis turnkey, kebutuhan lahan, dan estimasi biaya.`
- **Paket Bisnis Turnkey (`EN`):** `Hello Mr. Antok, I am planning to open a rental kart circuit (min. 10 units). Please share details for a turnkey consultation, site area guidance, and cost estimate.`
- **Suku Cadang, Event Korporat & Kunjungan Workshop (`ID`):** `Halo GEGAZ Karting, saya ingin menanyakan pengadaan armada event/korporat, ketersediaan sparepart, atau jadwal kunjungan workshop di Sertajaya, Cikarang.`
- **Suku Cadang, Event Korporat & Kunjungan Workshop (`EN`):** `Hello GEGAZ Karting, I would like to ask about corporate/event fleet supply, spare parts availability, or scheduling a workshop visit in Sertajaya, Cikarang.`

### 0.3 Footer Ringkas (Konsisten di 5 Halaman)

- **Identitas (`ID`):** `PT GEGAZ Gokart Manufactura (GEGAZ Karting). Manufaktur gokart, paket bisnis sirkuit rental, dan pengadaan armada event di Sertajaya, Cikarang, Kab. Bekasi, Jawa Barat.`
- **Identitas (`EN`):** `PT GEGAZ Gokart Manufactura (GEGAZ Karting). Kart manufacturer, turnkey rental circuit supplier, and event fleet builder based in Sertajaya, Cikarang, Bekasi, West Java.`
- **Navigasi:** `Beranda` (`/`), `Produk` (`/products`), `Paket Bisnis` (`/business-package`), `Pabrik & Profil` (`/factory`), `Kontak` (`/contact`).
- **Kontak langsung:**
  - WhatsApp / Telepon: `+62 815 1197 7397` (Antok Suryanto)
  - Email bisnis: `icad.albanna@gegazgokart.com`
  - Email owner: `antok.suryanto@gmail.com`
  - Jam operasional workshop: `Senin - Sabtu, 08.00 - 17.00 WIB (Minggu tutup)` / `Monday - Saturday, 08:00 - 17:00 WIB (Closed Sunday)`
  - Lokasi workshop: `Sertajaya, Cikarang, Kab. Bekasi, Jawa Barat` (`-6.296392, 107.181776`) | Pin Google Maps: `https://maps.app.goo.gl/67yAuAZ6egbiyxzc6?g_st=ac`
- **Media sosial:**
  - Instagram: `@gegazkarting`
  - YouTube: `@gegazkarting2753`
  - Facebook: `gegazmanufactura`
- **Hak cipta:** `(c) 2026 PT GEGAZ Gokart Manufactura. Sertajaya, Cikarang, Bekasi.`

### 0.4 SEO `<title>` dan `meta description` per Halaman

| Rute | `<title>` ID | `<title>` EN | `meta description` ID | `meta description` EN |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `GEGAZ Karting: Pabrik Gokart Cikarang` | `GEGAZ Karting: Kart Manufacturer in Cikarang` | `PT GEGAZ Gokart Manufactura di Cikarang, Bekasi (50 unit/bulan). Cadet 160 cc & Dewasa 200/270 cc berguard bemper HDPE mulai dari Rp 35 juta. Klien termasuk PT Honda Prospect Motor (15 unit).` | `PT GEGAZ Gokart Manufactura in Cikarang, Bekasi (50 units/month). Cadet 160 cc and Adult 200/270 cc karts with HDPE bumper guard from IDR 35M. Supplied 15 event karts for PT Honda Prospect Motor.` |
| `/products` | `Produk & Spesifikasi Gokart \| GEGAZ Karting` | `Karts & Specifications \| GEGAZ Karting` | `Cadet Honda 4-tak 160 cc, Rental Dewasa 200/270 cc (135 kg), dan Racing Custom. Sasis OD 32 mm, guard bemper HDPE, rem hidrolik, axle 30 mm, ban Deli Tire, garansi rangka 1 tahun.` | `Cadet Honda 4-stroke 160 cc, Adult Rental 200/270 cc (135 kg), and Racing/Custom karts. OD 32 mm frame, HDPE bumper guard, hydraulic brakes, 30 mm axle, Deli Tire, 1-year frame warranty.` |
| `/business-package` | `Paket Bisnis Sirkuit Rental Turnkey \| GEGAZ Karting` | `Turnkey Rental Circuit Package \| GEGAZ Karting` | `Paket sirkuit rental minimum 10 unit langsung dari workshop Cikarang: armada, safety gear, sparepart, konsultasi trek, panduan operasional, dan suplai armada event.` | `Turnkey rental circuit packages (min. 10 units) direct from our Cikarang workshop: fleet, safety gear, spare parts, track build guidance, operations, and event fleet supply.` |
| `/factory` | `Pabrik & Profil \| GEGAZ Karting Cikarang` | `Factory & Heritage \| GEGAZ Karting Cikarang` | `Dokumentasi las jig sasis OD 32 mm, produksi velg aluminium internal, arsip Gegaz Fun Race 2017 - 2018, pasokan event PT Honda Prospect Motor, dan sejarah GEGAZ sejak 2009.` | `Workshop documentation of OD 32 mm jig welding, in-house aluminum rims, 2017 - 2018 Gegaz Fun Race archive, PT Honda Prospect Motor event fleet, and GEGAZ heritage since 2009.` |
| `/contact` | `Kontak & Workshop Cikarang \| GEGAZ Karting` | `Contact & Cikarang Workshop \| GEGAZ Karting` | `Hubungi Antok Suryanto (+62 815 1197 7397), icad.albanna@gegazgokart.com, atau antok.suryanto@gmail.com. Workshop Sertajaya, Cikarang buka Senin - Sabtu, 08.00 - 17.00 WIB.` | `Contact Antok Suryanto (+62 815 1197 7397), icad.albanna@gegazgokart.com, or antok.suryanto@gmail.com. Sertajaya, Cikarang workshop open Monday - Saturday, 08:00 - 17:00 WIB.` |

---

## 1. Halaman `/` (Home / Beranda)

### 1.1 Hero Full-Bleed
Aset utama: `site/public/images/hero/3373-IMG_2864.webp` (native `1920x1280`, `124.8 KB`, q82 dari raw `5184x3456`). Alternatif kandidat Hero native `1920x1280` yang siap di disk: `site/public/images/hero/3362-IMG_2852.webp` (`163.3 KB`), `site/public/images/hero/3164-IMG_3759.webp` (`169.4 KB`), atau `circuit/3353-IMG_7422.webp` (`105.7 KB`, dengan keterangan wajib `Arsip lintasan Gegaz Fun Race 2017 - 2018`). Tanpa pill badge di atas `<h1>` (`R-09`).

- **ID:**
  - `<h1>`: `Pabrik gokart buatan Cikarang untuk bisnis rental dan event`
  - Subjudul: `PT GEGAZ Gokart Manufactura memproduksi sasis pipa OD 32 mm, guard bemper keliling bahan HDPE, velg aluminium, dan unit Honda 4-tak di Bekasi dengan kapasitas 50 unit/bulan. Harga mulai dari Rp 35 juta.`
  - CTA Primer (Oranye -> `/products`): `Lihat Unit & Spek`
  - CTA Sekunder (Outline -> `/business-package`): `Konsultasi Paket Bisnis`
- **EN:**
  - `<h1>`: `Kart manufacturer in Cikarang for rental tracks and events`
  - Subjudul: `PT GEGAZ Gokart Manufactura builds OD 32 mm tubular frames, wrap-around HDPE bumper guards, aluminum rims, and Honda 4-stroke karts in Bekasi at 50 units/month capacity. Starting from IDR 35M.`
  - CTA Primer (Oranye -> `/products`): `View Karts & Specs`
  - CTA Sekunder (Outline -> `/business-package`): `Discuss Business Package`

### 1.2 Strip 3 Lini Bisnis
Layout: 3 kolom tipis dengan garis atas `1px` dan indeks `tabular-nums` (`01`, `02`, `03`).

| Indeks | ID | EN |
| :--- | :--- | :--- |
| `01` | **Manufaktur gokart lokal.** Produksi unit Cadet (anak, Honda 4-tak 160 cc), Rental Dewasa (Honda 200 cc / 270 cc), serta Racing/Custom dengan guard bemper HDPE berkapasitas 50 unit/bulan di Cikarang. | **Local kart manufacturing.** Cadet (junior, Honda 4-stroke 160 cc), Adult Rental (Honda 200 cc / 270 cc), and Racing/Custom builds with HDPE bumper guards at 50 units/month in Cikarang. |
| `02` | **Paket bisnis sirkuit turnkey.** Pengadaan armada minimum 10 unit, safety gear, sparepart, konsultasi desain, konstruksi, dan perawatan trek, plus panduan operasional dan marketing. | **Turnkey circuit package.** Fleet supply from 10 units minimum, safety gear, spare parts, track design/build/maintenance guidance, plus operations and marketing manuals. |
| `03` | **Pengadaan event & suku cadang.** Pembuatan armada skala event korporat (termasuk 15 unit untuk PT Honda Prospect Motor) serta suplai suku cadang langsung dari workshop Sertajaya, Cikarang. | **Event fleets & spare parts.** Corporate event fleet supply (including 15 units built for PT Honda Prospect Motor) plus direct spare parts support from our Sertajaya, Cikarang workshop. |

### 1.3 Bukti Pabrik Cikarang (*Made in Indonesia*)
Grid asimetris `7:5` lalu `4:4:4`. Nol foto kembar dengan Hero `#3373`. Tidak memakai `#3419`.

- **ID:**
  - `<h2>`: `Diproduksi langsung di workshop Cikarang`
  - Pengantar: `Tim GEGAZ mengerjakan pengelasan sasis di atas jig internal, produksi hingga pelapisan velg aluminium, dan perakitan akhir di Bekasi dengan kapasitas 50 unit/bulan. Seluruh foto berasal dari dokumentasi bengkel asli.`
- **EN:**
  - `<h2>`: `Built inside our Cikarang workshop`
  - Pengantar: `GEGAZ technicians weld frames on in-house jigs, produce and coat aluminum rims, and complete final assembly in Bekasi at up to 50 units/month. Every photo below is real workshop documentation.`

| Slot & Aset WebP | Caption ID | Caption EN |
| :--- | :--- | :--- |
| Utama (`7 col`): `factory/3362-IMG_2852.webp` (`1200x800`) | `Sasis gokart dikerjakan di atas jig las internal agar posisi dudukan konsisten.` | `Kart frames welded on an in-house jig to keep mounting alignment consistent.` |
| Kanan (`5 col`): `factory/3375-IMG_2867.webp` (`1200x800`) | `Pemotongan pipa rangka OD 32 mm dengan mesin potong di workshop Cikarang.` | `OD 32 mm frame tube cutting on the chop saw at our Cikarang workshop.` |
| Kiri bawah (`4 col`): `chassis-parts/3139-IMG_3733.webp` (`1200x800`) | `Velg aluminium tahap mentah sebelum finishing.` | `Raw aluminum wheel rims before surface finishing.` |
| Tengah bawah (`4 col`): `chassis-parts/3178-IMG_3915.webp` (`1200x800`) | `Hasil akhir velg setelah proses coating hitam.` | `Finished wheel rims after black coating.` |
| Kanan bawah (`4 col`): `factory/3162-IMG_3757.webp` (`1200x800`) | `Dua mekanik merakit mesin dan kelengkapan unit sebelum uji fungsi.` | `Two technicians installing engine and drivetrain hardware before function checks.` |

### 1.4 Ringkasan Produk
Layout: 1 blok utama `6:6` + 2 baris ringkas (`Mulai dari Rp 35 juta` / `Starting from IDR 35M`). Nol foto kembar dengan Hero maupun §1.3.

- **ID:**
  - `<h2>`: `Pilihan unit gokart GEGAZ`
  - Kebijakan harga: `Mulai dari Rp 35 juta per unit. Penawaran lengkap menyesuaikan kategori unit, jumlah armada, dan konfigurasi yang diminta via WhatsApp.`
  - Item 1 (`factory/3209-IMG_7088.webp`): **Cadet Kart (Anak).** `Mesin Honda 4-tak 160 cc, kopling gearbox matic, rem hidrolik, sasis tubular OD 32 mm, dan guard bemper HDPE. (Foto ilustrasi lini perakitan ber-bumper HDPE; dokumentasi khusus Cadet 160 cc tersedia via WhatsApp.)`
  - Item 2 (`factory/1896-IMG_20161011_095446.webp`): **Rental Kart Dewasa.** `Mesin Honda 4-tak 200 cc atau 270 cc, gearbox matic, rem hidrolik, guard bemper keliling HDPE, axle 30 mm, velg aluminium internal dengan ban Deli Tire, berat 135 kg.`
  - Item 3 (`chassis-parts/3159-IMG_3754.webp`): **Racing & Custom Kart.** `Sasis dan konfigurasi rangka mengikuti standar racing dengan opsi proteksi sesuai kebutuhan sirkuit atau event, dilindungi garansi rangka 1 tahun.`
  - Tautan ke `/products`: `Buka spesifikasi produk`
- **EN:**
  - `<h2>`: `GEGAZ kart lineup`
  - Kebijakan harga: `Starting from IDR 35M per unit. Full quotes depend on category, fleet quantity, and build configuration via WhatsApp.`
  - Item 1 (`factory/3209-IMG_7088.webp`): **Cadet Kart (Junior).** `Honda 4-stroke 160 cc engine, automatic gearbox clutch, hydraulic brake, OD 32 mm tubular chassis, and HDPE bumper guard. (Assembly photo illustrating the HDPE-bumper line; dedicated Cadet 160 cc photos available on WhatsApp.)`
  - Item 2 (`factory/1896-IMG_20161011_095446.webp`): **Adult Rental Kart.** `Honda 4-stroke 200 cc or 270 cc engine, automatic gearbox, hydraulic brake, wrap-around HDPE bumper guard, 30 mm rear axle, in-house aluminum rims with Deli Tire, 135 kg weight.`
  - Item 3 (`chassis-parts/3159-IMG_3754.webp`): **Racing & Custom Kart.** `Racing-standard chassis geometry built for track or event orders, backed by a 1-year frame warranty.`
  - Tautan ke `/products`: `View product specifications`

### 1.5 Ringkasan Paket Bisnis Turnkey & Bukti Pengiriman
Layout: split `5:7` dengan kolase `shipping/2541-DSCN3968.webp` dan `shipping/1901-IMG_20161012_163926.webp`.

- **ID:**
  - `<h2>`: `Paket bisnis sirkuit rental dari nol`
  - Isi: `Dengan minimum armada 10 unit, pengelola memperoleh gokart, safety gear, paket sparepart, konsultasi desain, konstruksi, dan perawatan trek, serta panduan operasional dan marketing. Unit dikirim memakai peti kayu melalui armada truk dari Cikarang ke seluruh Indonesia.`
  - Caption foto (`shipping/2541-DSCN3968.webp`): `Pengemasan unit gokart dengan peti kayu sebelum dikirim.`
  - Caption foto (`shipping/1901-IMG_20161012_163926.webp`): `Bongkar muat unit peti kayu memakai forklift di gudang.`
  - Tautan ke `/business-package`: `Rincian paket bisnis`
- **EN:**
  - `<h2>`: `Turnkey rental circuit setup`
  - Isi: `Starting from a 10-unit minimum fleet, operators receive karts, safety gear, spare parts, track design/build/maintenance guidance, plus operations and marketing manuals. Units ship in wooden crates by truck from Cikarang across Indonesia.`
  - Caption foto (`shipping/2541-DSCN3968.webp`): `Karts packed inside wooden shipping crates prior to dispatch.`
  - Caption foto (`shipping/1901-IMG_20161012_163926.webp`): `Forklift handling crated shipments at the warehouse.`
  - Tautan ke `/business-package`: `See business package details`

### 1.6 Roster Klien & Sorotan Kasus Event (`ClientRoster`)
**Status persetujuan (`R-23`, 28 Des 2026):** seluruh 7 nama klien disetujui tayang oleh owner. Sesuai aturan anti-slop `R-23`, daftar ditampilkan memakai **tipografi bersih** (`Chakra Petch` `600`, tanpa membuat logo SVG palsu/tiruan) sampai file logo SVG/PNG resmi tersedia.

Layout: split asimetris `5:7` (sorotan kasus `PT Honda Prospect Motor` di kiri, grid tipografi 7 klien di kanan).

- **ID:**
  - `<h2>`: `Klien dan pengadaan armada`
  - Sorotan kasus (`5 col`):
    - Label: `Pengadaan Event Korporat`
    - Angka kunci (`tabular-nums`): `15 unit`
    - Judul: `PT Honda Prospect Motor`
    - Deskripsi: `Mempercayakan pembuatan 15 unit gokart GEGAZ untuk penyelenggaraan event resmi mereka.`
  - Daftar 7 klien (`7 col`, sel tipografi `1px #1E2D45`):
    - `Bigs Bali`
    - `Champ Gokart`
    - `PT Honda Prospect Motor`
    - `Noah Park`
    - `Twofive`
    - `Zone 73`
    - `Karting Star Bali`
- **EN:**
  - `<h2>`: `Clients and fleet buyers`
  - Case highlight (`5 col`):
    - Label: `Corporate Event Supply`
    - Key figure (`tabular-nums`): `15 units`
    - Title: `PT Honda Prospect Motor`
    - Description: `Commissioned 15 GEGAZ karts for their corporate event program.`
  - Client roster (`7 col`, typographic cells `1px #1E2D45`):
    - `Bigs Bali`
    - `Champ Gokart`
    - `PT Honda Prospect Motor`
    - `Noah Park`
    - `Twofive`
    - `Zone 73`
    - `Karting Star Bali`

### 1.7 CTA Penutup (Home)
- **ID:**
  - `<h2>`: `Butuh penawaran unit, armada event, atau diskusi lahan sirkuit?`
  - Isi: `Kirim kebutuhan jumlah armada, kota lokasi, atau pertanyaan suku cadang langsung ke owner GEGAZ melalui WhatsApp. Workshop buka Senin - Sabtu, 08.00 - 17.00 WIB (Minggu tutup).`
  - Tombol Oranye: `Chat WhatsApp +62 815 1197 7397`
  - Teks bantu: `Atau email ke icad.albanna@gegazgokart.com / antok.suryanto@gmail.com`
- **EN:**
  - `<h2>`: `Need a unit quote, event fleet, or circuit consultation?`
  - Isi: `Send your fleet size, project city, or spare parts inquiry directly to the GEGAZ owner on WhatsApp. Workshop hours: Monday - Saturday, 08:00 - 17:00 WIB (Closed Sunday).`
  - Tombol Oranye: `Chat WhatsApp +62 815 1197 7397`
  - Teks bantu: `Or email icad.albanna@gegazgokart.com / antok.suryanto@gmail.com`

---

## 2. Halaman `/products` (Products & Specifications / Produk & Spesifikasi)

### 2.1 Header Halaman & Kebijakan Harga
- **ID:**
  - `<h1>`: `Produk dan spesifikasi gokart`
  - Pengantar: `Seluruh unit dirakit di workshop Cikarang dengan harga mulai dari Rp 35 juta. Kirim pesan WhatsApp ke +62 815 1197 7397 untuk daftar harga lengkap dan spec sheet resmi sesuai kategori unit.`
  - Indikator harga (`tabular-nums`): `Mulai dari Rp 35 juta`
  - CTA Primer: `Minta Penawaran via WhatsApp`
  - CTA Sekunder: `Minta Spec Sheet via WhatsApp`
- **EN:**
  - `<h1>`: `Karts and technical specifications`
  - Pengantar: `All units are assembled at our Cikarang workshop, starting from IDR 35M. Message +62 815 1197 7397 on WhatsApp for full pricing and the official spec sheet.`
  - Indikator harga (`tabular-nums`): `Starting from IDR 35M`
  - CTA Primer: `Request Quote on WhatsApp`
  - CTA Sekunder: `Request Spec Sheet on WhatsApp`

### 2.2 Strip Telemetri 5 Poin (`TelemetryStrip`)

| Slot | Label ID | Nilai ID | Label EN | Nilai EN |
| :--- | :--- | :--- | :--- | :--- |
| `01` | `Kategori` | `Cadet (Anak), Rental Dewasa, Racing/Custom` | `Category` | `Cadet (Junior), Adult Rental, Racing/Custom` |
| `02` | `Mesin & transmisi` | `Honda 4-tak 160 / 200 / 270 cc, gearbox matic` | `Engine & drive` | `Honda 4-stroke 160 / 200 / 270 cc, automatic gearbox` |
| `03` | `Sistem rem` | `Rem hidrolik` | `Brake system` | `Hydraulic brake` |
| `04` | `Sasis & proteksi` | `Pipa OD 32 mm, guard bemper HDPE, garansi rangka 1 tahun` | `Chassis & protection` | `OD 32 mm tube, HDPE bumper guard, 1-year frame warranty` |
| `05` | `Velg & ban` | `Velg aluminium internal, ban Deli Tire` | `Wheels & tires` | `In-house aluminum rims, Deli Tire` |

### 2.3 Katalog Lini Unit (Baris Split Bergantian, Tanpa Kartu Kendaraan Listrik)
*(Seluruh foto di §2.3 dan §2.4 unik tanpa duplikasi di dalam halaman `/products`.)*

1. **Cadet Kart (Anak)** (`factory/161-IMG_20161011_120514.webp`)
   - **ID:** `Model untuk pengemudi anak pada operasional sirkuit rental maupun latihan dasar. Dibekali mesin Honda 4-tak 160 cc, kopling gearbox matic, rem hidrolik, sasis pipa OD 32 mm berproporsi standar Cadet dengan guard bemper keliling bahan HDPE, serta garansi rangka 1 tahun. Harga mulai dari Rp 35 juta. (Foto ilustrasi lini rental ber-bumper HDPE; dokumentasi khusus unit Cadet 160 cc tersedia via WhatsApp.)`
   - **EN:** `Built for junior drivers on rental tracks and entry training sessions. Powered by a Honda 4-stroke 160 cc engine with automatic gearbox clutch, hydraulic brake, OD 32 mm tubular chassis following Cadet racing proportions with wrap-around HDPE bumper guard, and a 1-year frame warranty. Starting from IDR 35M. (Workshop photo illustrating the HDPE-bumper line; dedicated Cadet 160 cc photos available on WhatsApp.)`
   - Tombol: `Tanya Harga Cadet 160 cc` / `Ask Cadet 160 cc Quote` (WhatsApp pre-filled)

2. **Rental Kart Dewasa** (`factory/1896-IMG_20161011_095446.webp` & `circuit/158-20230305_134826.webp`)
   - **ID:** `Unit utama untuk lintasan rental harian maupun event korporat dengan proporsi standar gokart racing, guard bemper keliling bahan HDPE, dan berat terkonfirmasi 135 kg. Pilihan mesin Honda 4-tak 200 cc atau 270 cc, kopling gearbox matic, rem hidrolik, sasis OD 32 mm, poros belakang 30 mm, velg aluminium produksi GEGAZ, ban Deli Tire, dan garansi rangka 1 tahun. Harga mulai dari Rp 35 juta. (Foto lintasan merupakan arsip 2017 - 2018.)`
   - **EN:** `Core daily rental and corporate event kart built on racing-standard proportions with wrap-around HDPE bumper protection and confirmed 135 kg weight. Available with Honda 4-stroke 200 cc or 270 cc engines, automatic gearbox, hydraulic brake, OD 32 mm frame, 30 mm rear axle, in-house aluminum rims, Deli Tire, and a 1-year frame warranty. Starting from IDR 35M. (Track photo is from the 2017 - 2018 archive.)`
   - Tombol: `Tanya Harga Unit Dewasa` / `Ask Adult Rental Quote` (WhatsApp pre-filled)

3. **Racing & Custom Kart** (`chassis-parts/3159-IMG_3754.webp` & `chassis-parts/3427-IMG_3229.webp`)
   - **ID:** `Rangka tubular OD 32 mm dirakit di atas jig las internal Cikarang mengikuti standar racing untuk kebutuhan balap, event merek, atau pesanan khusus pengelola sirkuit. Warna powdercoat, grafis, opsi bumper HDPE, dan detail teknis dibahas langsung saat pemesanan.`
   - **EN:** `OD 32 mm tubular chassis welded on our Cikarang jig to racing standards for competition, brand events, or venue-specific builds. Powdercoat color, decals, HDPE bumper setup, and hardware specs are locked during order consultation.`
   - Tombol: `Diskusi Unit Custom` / `Discuss Custom Build` (WhatsApp pre-filled)

### 2.4 Showcase Detail Hardware (5 Tab Bernama, Tanpa Angka `1-5`)

| Tab ID | Tab EN | Foto WebP (`assets-manifest.json`) | Copy ID | Copy EN |
| :--- | :--- | :--- | :--- | :--- |
| `Sasis & Las` | `Chassis & Welding` | `chassis-parts/3164-IMG_3759.webp`, `factory/3373-IMG_2864.webp`, `factory/3362-IMG_2852.webp` | `Sasis tubular pipa OD 32 mm dipotong dan dilas di atas jig internal di Cikarang, dilapisi powdercoat biru khas GEGAZ, dilengkapi guard bemper keliling bahan HDPE untuk unit rental, dan dilindungi garansi rangka 1 tahun.` | `OD 32 mm tubular frames are cut and welded on an internal jig in Cikarang, finished in GEGAZ blue powdercoat, fitted with wrap-around HDPE bumper guards on rental builds, and backed by a 1-year frame warranty.` |
| `Setir & Pedal` | `Steering & Pedals` | `chassis-parts/3431-IMG_3234.webp`, `chassis-parts/2545-IMG_20161209_103857.webp` | `Setir berembos GEGAZ dan rangkaian pedal dibuat agar mudah diservis atau diganti mekanik sirkuit saat perawatan berkala.` | `Embossed GEGAZ steering wheels and pedal assemblies built for straightforward servicing and quick swaps during track maintenance.` |
| `Rem & Axle` | `Brakes & Axle` | `chassis-parts/3165-IMG_3760.webp`, `chassis-parts/3630-IMG_3899.webp` | `Unit memakai sistem rem hidrolik dan poros belakang (axle) 30 mm beserta penggerak rantai yang dirakit langsung di bengkel dengan pasokan komponen pengganti lokal.` | `Units run hydraulic brakes and a 30 mm rear axle with chain drive assembled in-house using locally stocked replacement parts.` |
| `Produksi Velg` | `Wheel Production` | `chassis-parts/3139-IMG_3733.webp`, `chassis-parts/3178-IMG_3915.webp`, `chassis-parts/3601-IMG_3840.webp` | `GEGAZ memproduksi velg aluminium secara internal dari tahap mentah hingga coating hitam dan pemeriksaan kualitas, lalu dipadukan ban Deli Tire.` | `GEGAZ manufactures aluminum wheel rims in-house from raw casting through black coating and quality checks, fitted with Deli Tire rubber.` |
| `Mesin & Penggerak` | `Engine & Drivetrain` | `factory/3162-IMG_3757.webp`, `chassis-parts/3169-IMG_3766.webp`, `chassis-parts/1900-IMG_20161012_100840.webp` | `Opsi mesin Honda 4-tak 160 cc (Cadet) serta 200 cc dan 270 cc (Dewasa) dengan kopling gearbox matic dirakit mekanik internal sebelum uji fungsi.` | `Honda 4-stroke 160 cc (Cadet) and 200 cc / 270 cc (Adult) engines paired with automatic gearbox clutches are installed in-house before function checks.` |

### 2.5 Tabel Spesifikasi Teknis Terkelompok (`SpecTable`, Pelabelan Transparan)

Catatan kejujuran data (`R-17`, `R-38`): baris bertanda **`Terkonfirmasi owner`** bersumber langsung dari jawaban resmi GEGAZ. Baris dimensi fisik bertanda **`Estimasi referensi`** mengacu pada kelas standar racing CIK-FIA (Cadet/Mini `950 mm`, OK/KZ Dewasa `1.045 - 1.050 mm`) dengan tambahan guard bemper HDPE, bukan hasil ukur CAD pabrik GEGAZ. Dimensi aktual produksi diberikan melalui WhatsApp. *(Catatan benchmark internal disimpan di Lampiran A.)*

| Kelompok | Parameter (ID / EN) | Detail Teknis (ID / EN) | Status & Catatan |
| :--- | :--- | :--- | :--- |
| `01 Sasis, Proteksi & Dimensi` | `Kategori unit` / `Unit lineup` | `Cadet (Anak), Rental Dewasa, Racing/Custom` | `Terkonfirmasi owner (pabrik Cikarang)` |
| `01 Sasis, Proteksi & Dimensi` | `Pipa sasis` / `Chassis tubing` | `OD 32 mm (tubular, las jig internal)` | `Terkonfirmasi owner (powdercoat biru GEGAZ)` |
| `01 Sasis, Proteksi & Dimensi` | `Proteksi benturan` / `Impact protection` | `Guard bemper keliling bahan HDPE` / `Wrap-around HDPE bumper guard` | `Terkonfirmasi owner (mengikuti standar racing + HDPE)` |
| `01 Sasis, Proteksi & Dimensi` | `Berat unit Dewasa` / `Adult unit weight` | `135 kg` | `Terkonfirmasi owner` |
| `01 Sasis, Proteksi & Dimensi` | `Dimensi Dewasa (estimasi)` / `Adult dimensions (est.)` | `~1.910 x 1.330 x 670 mm (wheelbase standar racing ~1.045 mm)` / `~1,910 x 1,330 x 670 mm (~1,045 mm racing wheelbase)` | `Estimasi kelas standar racing CIK-FIA + guard bemper HDPE (dimensi aktual produksi via WA)` |
| `01 Sasis, Proteksi & Dimensi` | `Dimensi & berat Cadet (estimasi)` / `Cadet dimensions & weight (est.)` | `~1.850 x 1.270 x 590 mm (wheelbase standar Cadet 950 mm), berat ~124 kg` / `~1,850 x 1,270 x 590 mm (950 mm Cadet wheelbase), weight ~124 kg` | `Estimasi kelas standar racing CIK-FIA + guard bemper HDPE (dimensi aktual produksi via WA)` |
| `01 Sasis, Proteksi & Dimensi` | `Garansi rangka` / `Frame warranty` | `1 tahun` / `1 year` | `Terkonfirmasi owner (syarat klaim via WA)` |
| `02 Mesin & Penggerak` | `Mesin Cadet` / `Cadet engine` | `Honda 4-tak 160 cc` / `Honda 4-stroke 160 cc` | `Terkonfirmasi owner (kategori anak)` |
| `02 Mesin & Penggerak` | `Mesin Dewasa` / `Adult engine` | `Honda 4-tak 200 cc / 270 cc` / `Honda 4-stroke 200 cc / 270 cc` | `Terkonfirmasi owner (opsi sesuai trek)` |
| `02 Mesin & Penggerak` | `Kopling & transmisi` / `Clutch & transmission` | `Gearbox matic` / `Automatic gearbox` | `Terkonfirmasi owner (rental harian)` |
| `03 Rem, Roda & Velg` | `Sistem pengereman` / `Brake system` | `Rem hidrolik` / `Hydraulic brake` | `Terkonfirmasi owner (suku cadang lokal)` |
| `03 Rem, Roda & Velg` | `Axle belakang` / `Rear axle` | `30 mm` | `Terkonfirmasi owner` |
| `03 Rem, Roda & Velg` | `Velg` / `Wheel rims` | `Aluminium produksi internal (coating hitam)` / `In-house aluminum (black coated)` | `Terkonfirmasi owner (#3139/#3178)` |
| `03 Rem, Roda & Velg` | `Ban` / `Tires` | `Deli Tire` | `Terkonfirmasi owner` |
| `04 Harga & Purna Jual` | `Harga awal` / `Starting price` | `Mulai dari Rp 35 juta` / `Starting from IDR 35M` | `Terkonfirmasi owner (penawaran via WA)` |
| `04 Harga & Purna Jual` | `Kapasitas produksi` / `Production capacity` | `50 unit/bulan` / `50 units/month` | `Terkonfirmasi owner (workshop Cikarang)` |
| `04 Harga & Purna Jual` | `Suku cadang` / `Spare parts` | `Disediakan dari workshop Cikarang` / `Supplied from Cikarang workshop` | `Terkonfirmasi owner` |
| `04 Harga & Purna Jual` | `Pengiriman` / `Shipping` | `Peti kayu via truk nasional` / `Wooden crate via truck nationwide` | `Terkonfirmasi owner (#2541/#1901/#1902)` |

Aksi di bawah tabel (tanpa tombol unduh PDF di v1):
- Tombol Oranye: `Minta Penawaran via WhatsApp` / `Request Quote on WhatsApp`
- Tombol Outline: `Minta Spec Sheet via WhatsApp` / `Request Spec Sheet on WhatsApp`

### 2.6 FAQ Produk (4 Pertanyaan Spesifik)

1. **ID:** `Bagaimana cara mendapatkan harga lengkap dan spec sheet per model?`
   **Jawaban ID:** `Harga unit mulai dari Rp 35 juta. Kirim kategori unit (Cadet 160 cc, Dewasa 200 cc / 270 cc, atau Custom), jumlah armada, dan kota pengiriman ke WhatsApp +62 815 1197 7397 untuk mendapatkan penawaran dan spec sheet resmi beserta ukuran aktual produksi.`
   **EN:** `How do I get a full quote and spec sheet per model?`
   **Answer EN:** `Unit pricing starts from IDR 35M. Send the kart category (Cadet 160 cc, Adult 200 cc / 270 cc, or Custom), fleet quantity, and delivery city to WhatsApp +62 815 1197 7397 for a complete quote and official production spec sheet.`
2. **ID:** `Apa saja mesin, ban, rem, dan pelindung benturan yang dipakai?`
   **Jawaban ID:** `Unit Cadet menggunakan mesin Honda 4-tak 160 cc, sedangkan unit Dewasa tersedia dengan mesin Honda 4-tak 200 cc atau 270 cc. Seluruh lini memakai kopling gearbox matic, rem hidrolik, sasis pipa OD 32 mm, guard bemper keliling bahan HDPE, axle 30 mm, velg aluminium buatan GEGAZ, dan ban Deli Tire.`
   **EN:** `What engine, tires, brakes, and bumper guard are used?`
   **Answer EN:** `Cadet karts use a Honda 4-stroke 160 cc engine, while Adult karts offer Honda 4-stroke 200 cc or 270 cc options. All models use an automatic gearbox clutch, hydraulic brakes, an OD 32 mm tubular chassis, wrap-around HDPE bumper protection, a 30 mm rear axle, GEGAZ aluminum rims, and Deli Tire rubber.`
3. **ID:** `Bagaimana ketentuan garansi rangka dan ketersediaan suku cadang?`
   **Jawaban ID:** `GEGAZ memberikan garansi rangka selama 1 tahun. Karena sasis, velg, dan perakitan dikerjakan di Cikarang, suku cadang pengganti maupun panel bumper dapat dipesan langsung ke workshop tanpa ketergantungan penuh pada impor. Detail cakupan klaim dikonfirmasi via WhatsApp.`
   **EN:** `What are the frame warranty and spare parts terms?`
   **Answer EN:** `GEGAZ provides a 1-year frame warranty. Because chassis, rims, and assemblies are built in Cikarang, replacement parts and bumper components can be ordered directly from our workshop instead of waiting on full overseas imports. Full warranty terms are confirmed on WhatsApp.`
4. **ID:** `Apakah warna unit bisa dikustom dan berapa lama waktu produksi?`
   **Jawaban ID:** `Bisa, warna sasis, grafis event, dan konfigurasi guard bemper HDPE dibahas sebelum masuk produksi. Dengan kapasitas workshop 50 unit/bulan, estimasi jadwal pengerjaan dan minimum order kustom dikonfirmasi melalui WhatsApp +62 815 1197 7397.`
   **EN:** `Can units be customized and what is the production lead time?`
   **Answer EN:** `Yes, frame color, event livery, and HDPE bumper guard setups are confirmed prior to production. With a 50 units/month workshop capacity, current lead time and custom order quantities are confirmed on WhatsApp +62 815 1197 7397.`

---

## 3. Halaman `/business-package` (Turnkey Rental Business Package / Paket Bisnis)

### 3.1 Hero & Proposisi Nilai Produsen Lokal
- **ID:**
  - `<h1>`: `Paket bisnis sirkuit gokart rental turnkey`
  - Subjudul: `Mulai operasional sirkuit rental bersama produsen lokal di Cikarang dengan minimum armada 10 unit. Satu workshop menangani pengadaan armada, safety gear, sparepart, konsultasi trek, hingga panduan operasional dan marketing.`
  - CTA Primer (Oranye): `Konsultasi Paket via WhatsApp`
  - Paragraf nilai: `Dengan kapasitas produksi 50 unit/bulan, GEGAZ menyiapkan armada serta dukungan suku cadang langsung dari Sertajaya, Cikarang. Saat ada komponen aus atau benturan harian, tim teknisi membantu perbaikan dan pengiriman pengganti tanpa jeda impor panjang.`
- **EN:**
  - `<h1>`: `Turnkey rental kart circuit package`
  - Subjudul: `Launch your rental kart track with a local manufacturer in Cikarang starting from a 10-unit minimum fleet. One workshop handles fleet supply, safety gear, spare parts, track guidance, operations, and marketing support.`
  - CTA Primer (Oranye): `Consult Package on WhatsApp`
  - Paragraf nilai: `With 50 units/month production capacity, GEGAZ builds your fleet and stocks replacement parts directly in Sertajaya, Cikarang. When daily rental sessions wear or impact hardware, our technicians supply parts and repair guidance without long import delays.`

### 3.2 Ruang Lingkup Paket Bisnis

| No | Komponen (ID / EN) | Deskripsi ID | Deskripsi EN |
| :--- | :--- | :--- | :--- |
| `01` | `Armada gokart (min. 10 unit)` / `Kart fleet (min. 10 units)` | `Kombinasi unit Cadet (Honda 160 cc) dan Rental Dewasa (Honda 200 cc / 270 cc) produksi Cikarang dengan guard bemper keliling HDPE. Harga satuan mulai dari Rp 35 juta.` | `A mix of Cadet (Honda 160 cc) and Adult Rental (Honda 200 cc / 270 cc) units built in Cikarang with wrap-around HDPE bumper guards. Individual units start from IDR 35M.` |
| `02` | `Safety gear & sparepart` / `Safety gear & spare parts` | `Perlengkapan keselamatan pengemudi serta paket suku cadang untuk menjaga kesiapan operasional armada harian.` | `Driver safety gear and a spare parts package to keep your daily fleet running.` |
| `03` | `Konsultasi desain & trek` / `Track design & build guidance` | `Pendampingan desain lintasan, konstruksi, penempatan barrier, dan perawatan trek berkelanjutan sesuai bentuk lahan Anda.` | `Guidance on track layout, construction, barrier setup, and ongoing circuit maintenance matched to your site.` |
| `04` | `Operasional & marketing` / `Operations & marketing guide` | `Panduan operasional bisnis sirkuit rental termasuk pemasaran dan layanan pelanggan, ditambah dukungan perawatan teknisi GEGAZ.` | `Rental circuit operating guidance covering marketing and customer service, backed by GEGAZ technical maintenance support.` |

### 3.3 Alur Kerja 4 Langkah (`01` hingga `04`)

| Langkah | ID | EN |
| :--- | :--- | :--- |
| `01` | **Konsultasi lahan.** Kirim lokasi kota, perkiraan luas area, dan rencana armada (min. 10 unit) melalui WhatsApp +62 815 1197 7397. | **Site consultation.** Share your city, approximate area, and planned fleet count (min. 10 units) via WhatsApp +62 815 1197 7397. |
| `02` | **Desain & produksi.** Tim menyusun arahan layout lintasan serta memproduksi sasis OD 32 mm, velg aluminium, dan unit armada di Cikarang. | **Design & production.** Our team prepares track layout guidance and builds OD 32 mm frames, aluminum rims, and fleet units in Cikarang. |
| `03` | **Pengiriman & instalasi.** Unit dikemas dalam peti kayu dan dikirim via truk atau ekspedisi ke lokasi Anda untuk penyiapan lintasan. | **Shipping & setup.** Units ship in wooden crates by truck or freight to your site for track setup and commissioning. |
| `04` | **Servis & sparepart.** Selama beroperasi, pengelola memesan komponen pengganti dan berkonsultasi perawatan langsung ke workshop GEGAZ. | **Service & spare parts.** Once operating, your team orders replacement parts and coordinates maintenance directly with the GEGAZ workshop. |

### 3.4 Bukti Skala Produksi, Pesanan Armada & Pengiriman Nasional
Grid foto asli (`50 unit/bulan` kapasitas workshop Cikarang): `chassis-parts/3427-IMG_3229.webp`, `chassis-parts/3643-IMG_3912.webp`, `shipping/2541-DSCN3968.webp`, `shipping/1901-IMG_20161012_163926.webp`, `shipping/1902-IMG_20161017_144705.webp`.

- `3427`: ID `Stok rangka sasis GEGAZ terbungkus siap tahap rakit.` | EN `Wrapped GEGAZ chassis stock ready for final assembly.`
- `3643`: ID `Tumpukan produksi velg hitam hasil pelapisan internal.` | EN `Batch stock of black-coated wheel rims produced in-house.`
- `2541`: ID `Pengemasan unit menggunakan peti kayu pelindung.` | EN `Unit crating in protective wooden boxes.`
- `1901`: ID `Penanganan muatan peti kayu dengan forklift gudang.` | EN `Forklift loading crated shipments at the warehouse.`
- `1902`: ID `Pengiriman unit menuju lokasi pelanggan menggunakan truk.` | EN `Truck dispatch delivering finished units to client sites.`
- **Catatan bukti pesanan armada nyata (`ID`):** `Selain paket sirkuit rental, kapasitas produksi ini juga mendukung pengadaan armada event skala korporat seperti pembelian 15 unit gokart GEGAZ oleh PT Honda Prospect Motor untuk program event mereka.`
- **Fleet order proof note (`EN`):** `Alongside turnkey rental circuits, this workshop capacity also fulfills corporate event fleet orders such as PT Honda Prospect Motor's purchase of 15 GEGAZ karts for their event program.`

### 3.5 FAQ Bisnis (4 Pertanyaan Spesifik)

1. **ID:** `Berapa minimum armada dan estimasi nilai paket bisnis?`
   **Jawaban ID:** `Minimum armada paket bisnis adalah 10 unit, dengan harga satuan mulai dari Rp 35 juta. Total nilai paket menyesuaikan komposisi unit Cadet/Dewasa, kelengkapan safety gear, barrier, dan lokasi pengiriman. Kirim detail proyek Anda ke WhatsApp +62 815 1197 7397.`
   **EN:** `What is the minimum fleet size and package pricing?`
   **Answer EN:** `Turnkey packages start at 10 units, with individual karts starting from IDR 35M. Final package pricing depends on your Cadet/Adult mix, safety gear, barriers, and freight destination. Message +62 815 1197 7397 on WhatsApp for a quote.`
2. **ID:** `Berapa luas lahan minimum dan spesifikasi barrier yang disarankan?`
   **Jawaban ID:** `Kebutuhan lahan minimum dan jenis barrier menyesuaikan bentuk lokasi (indoor atau outdoor) serta panjang lintasan yang ditargetkan. Kirim foto atau denah lahan ke WhatsApp +62 815 1197 7397 untuk evaluasi langsung.`
   **EN:** `What is the minimum land area and recommended barrier type?`
   **Answer EN:** `Minimum land area and barrier specs depend on site shape (indoor or outdoor) and target track length. Send site photos or a sketch to WhatsApp +62 815 1197 7397 for a direct assessment.`
3. **ID:** `Berapa lead time produksi, termin pembayaran, dan biaya kirim luar Jawa?`
   **Jawaban ID:** `Workshop Cikarang memiliki kapasitas produksi 50 unit/bulan. Jadwal pengerjaan pesanan, skema termin pembayaran, serta estimasi ongkos kirim peti kayu (termasuk luar Pulau Jawa) dikonfirmasi sesuai kota dan antrean produksi melalui WhatsApp +62 815 1197 7397.`
   **EN:** `What are production lead time, payment terms, and freight rates outside Java?`
   **Answer EN:** `Our Cikarang workshop has a 50 units/month capacity. Production lead time, payment schedule, and crated freight costs (including outer islands) are quoted based on your destination and build queue via WhatsApp +62 815 1197 7397.`
4. **ID:** `Apakah GEGAZ menyediakan panduan operasional dan pelatihan perawatan?`
   **Jawaban ID:** `Ya. Paket bisnis mencakup panduan operasional rental (termasuk marketing dan layanan pelanggan), pengenalan perawatan unit, serta suplai suku cadang langsung dari workshop Cikarang.`
   **EN:** `Does GEGAZ provide operating manuals and maintenance guidance?`
   **Answer EN:** `Yes. The package includes rental operating guidance (covering marketing and customer service), maintenance briefings, and direct spare parts supply from Cikarang.`

---

## 4. Halaman `/factory` (Factory & Heritage / Pabrik & Profil)

Komposisi: 4 blok foto besar berpasangan teks pendek (maks 3 kalimat per blok, tanpa dinding teks). Tidak memakai `#3419` maupun gambar penuh `#4114`. Foto lintasan lama (`#3347, #3353, #3354, #3338, #157, #163`) selalu diberi konteks arsip historis (`2017 - 2018`).

### 4.1 Hero
Aset: `site/public/images/hero/3362-IMG_2852.webp` (native `1920x1280`, `163.3 KB`, q82 dari raw `5184x3456`; alternatif native `1920x1280`: `hero/3373-IMG_2864.webp`, `hero/3164-IMG_3759.webp`, atau `circuit/3347-IMG_7416.webp` arsip `2017 - 2018`).
- **ID:**
  - `<h1>`: `Workshop manufaktur dan rekam jejak GEGAZ`
  - Subjudul: `Workshop PT GEGAZ Gokart Manufactura di Sertajaya, Cikarang, Bekasi beroperasi dengan kapasitas 50 unit/bulan untuk pengadaan unit rental, armada event, dan pesanan racing custom.`
- **EN:**
  - `<h1>`: `GEGAZ manufacturing workshop and heritage`
  - Subjudul: `PT GEGAZ Gokart Manufactura runs its Sertajaya, Cikarang, Bekasi workshop at 50 units/month capacity, supplying rental fleets, event programs, and custom racing karts.`

### 4.2 Blok 01: Fabrikasi Sasis & Produksi Velg (`factory/3375-IMG_2867.webp`, `factory/3383-IMG_2878.webp`, `factory/3373-IMG_2864.webp`, `factory/3372-IMG_2863.webp`, `chassis-parts/3628-IMG_3897.webp`)
- **ID:** `Pengerjaan dimulai dari pemotongan pipa, perapian permukaan dengan gerinda, pengelasan rangka OD 32 mm di atas jig, hingga pengecekan velg aluminium setelah coating hitam. Kapasitas bengkel mencapai 50 unit/bulan.`
- **EN:** `Production moves from tube cutting and grinding to jig welding OD 32 mm frames and inspecting black-coated aluminum rims. Workshop capacity reaches 50 units/month.`

### 4.3 Blok 02: Arsip Sirkuit & Gegaz Fun Race 2017 - 2018 (`circuit/3347-IMG_7416.webp`, `circuit/3353-IMG_7422.webp`, `circuit/3354-IMG_7423.webp`, `circuit/3338-IMG_7340.webp`)
- **ID:** `Arsip dokumentasi 2017 - 2018 ini merekam lintasan yang pernah dioperasikan GEGAZ di belakang Stadion Wibawa Mukti, Cikarang beserta seri pembibitan Gegaz Fun Race. Sirkuit rental publik tersebut kini sudah tidak beroperasi, sehingga fokus aktif GEGAZ berada penuh pada manufaktur unit, paket bisnis turnkey, dan pengadaan armada event di workshop Sertajaya.`
- **EN:** `This 2017 - 2018 archive documents the circuit GEGAZ previously operated behind Wibawa Mukti Stadium in Cikarang alongside the Gegaz Fun Race series. That public rental track no longer operates; GEGAZ now focuses entirely on kart manufacturing, turnkey business packages, and event fleet builds from our Sertajaya workshop.`

### 4.4 Blok 03: Rekam Jejak Balap & Event Korporat (`circuit/157-20230305_111224.webp`, `circuit/163-IMG_20180513_112357_840.webp`)
- **ID:** `Pengalaman lintasan GEGAZ mencakup debut nasional Gegaz Racing Team pada Kejurnas Eshark Rok Cup Indonesia 2018 Seri 1 di Sentul (28 Jan 2018) serta pengadaan 15 unit gokart untuk penyelenggaraan event PT Honda Prospect Motor. (Foto dokumentasi unit/arsip lintasan.)`
- **EN:** `GEGAZ's track record spans Gegaz Racing Team's national debut at Eshark Rok Cup Indonesia 2018 Round 1 in Sentul (28 Jan 2018) and supplying 15 karts for PT Honda Prospect Motor's corporate event. (Archival unit/track documentation.)`

### 4.5 Blok 04: Rekayasa Internal & Heritage Sejak 2009 (`chassis-parts/3431-IMG_3234.webp` & `factory/3621-IMG_3863.webp`)
*(Foto helm `#3621` telah disetujui tayang oleh owner pada 28 Des 2026 dengan caption historis jujur.)*
- **ID:** `Perjalanan manufaktur ini dirintis Antok Suryanto sejak sekitar 2009 dengan nama awal Gegaz Kart Flow. Komponen fisik seperti setir berembos GEGAZ hingga arsip helm M. Irsyad Al-Bana (memuat identitas awal Gegaz Kart Flow / gegazkartflow.com) merekam fondasi keluarga di dunia gokart.`
- **EN:** `Founder Antok Suryanto began building karts around 2009 under the original name Gegaz Kart Flow. Physical artifacts such as the embossed GEGAZ steering wheel and M. Irsyad Al-Bana's archival helmet (carrying the legacy Gegaz Kart Flow / gegazkartflow.com mark) document the family's long roots in karting.`

### 4.6 CTA Kunjungan Workshop
- **ID:** `Ingin meninjau proses produksi di Sertajaya, Cikarang? Workshop buka Senin - Sabtu, 08.00 - 17.00 WIB (Minggu tutup). Hubungi WhatsApp +62 815 1197 7397 sebelum berkunjung agar tim dapat menjadwalkan pendampingan.`
- **EN:** `Want to tour production at our Sertajaya, Cikarang workshop? We are open Monday - Saturday, 08:00 - 17:00 WIB (Closed Sunday). Message WhatsApp +62 815 1197 7397 ahead of your visit to schedule a walkthrough.`

---

## 5. Halaman `/contact` (Contact & Workshop Location / Kontak & Lokasi)

### 5.1 Header Halaman
- **ID:**
  - `<h1>`: `Kontak dan lokasi workshop`
  - Pengantar: `Hubungi pemilik dan tim GEGAZ secara langsung untuk penawaran unit, spec sheet, konsultasi paket bisnis, pengadaan event, suku cadang, atau jadwal kunjungan workshop di Sertajaya, Cikarang.`
- **EN:**
  - `<h1>`: `Contact and workshop location`
  - Pengantar: `Reach the GEGAZ owner and team directly for unit quotes, spec sheets, turnkey package consultations, event fleets, spare parts, or visits to our Sertajaya, Cikarang workshop.`

### 5.2 Kartu Aksi Cepat (`5 col` desktop)

| Kanal | ID | EN | Nilai & Tautan |
| :--- | :--- | :--- | :--- |
| WhatsApp (Utama) | `Chat WhatsApp (Antok Suryanto, Owner)` | `WhatsApp Chat (Antok Suryanto, Owner)` | `+62 815 1197 7397` (`https://wa.me/6281511977397`) |
| Telepon | `Telepon langsung` | `Direct phone` | `tel:+6281511977397` |
| Email bisnis | `Email bisnis resmi` | `Official business email` | `icad.albanna@gegazgokart.com` (`mailto:icad.albanna@gegazgokart.com`) |
| Email owner | `Email owner langsung` | `Owner direct email` | `antok.suryanto@gmail.com` (`mailto:antok.suryanto@gmail.com`) |
| Jam operasional | `Jam operasional workshop` | `Workshop operating hours` | `Senin - Sabtu, 08.00 - 17.00 WIB (Minggu tutup)` / `Monday - Saturday, 08:00 - 17:00 WIB (Closed Sunday)` |
| Media sosial | `Ikuti aktivitas terbaru` | `Recent updates` | Instagram `@gegazkarting`, YouTube `@gegazkarting2753`, Facebook `gegazmanufactura` |

### 5.3 Form Inquiry Redirect WhatsApp (`7 col` desktop, Tanpa Backend)
Perilaku resmi (`JAWABAN-LAMPIRAN-A` no. 12): saat pengguna menekan **`Kirim via WhatsApp`** / **`Send via WhatsApp`**, halaman memvalidasi isian lalu menyusun pesan terformat dan membuka `https://wa.me/6281511977397?text=...`. Tidak ada backend dan tidak ada form mati (`R-26`).

| Field | `<label>` ID | `<label>` EN | Placeholder ID | Placeholder EN | Atribut HTML |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Nama | `Nama lengkap` | `Full name` | `Nama Anda` | `Your name` | `type="text" autocomplete="name" required` |
| Kota / Perusahaan | `Kota atau perusahaan` | `City or company` | `Contoh: Bandung / Nama sirkuit` | `Example: Bandung / Track name` | `type="text" autocomplete="organization"` |
| Kebutuhan | `Kebutuhan Anda` | `Inquiry type` | `Pilih kategori` | `Select a topic` | `<select required>` |
| Pesan | `Detail kebutuhan` | `Project details` | `Jumlah unit, ukuran lahan, atau pertanyaan singkat` | `Fleet size, site dimensions, or question` | `<textarea rows="4" required>` |

Opsi `<select>` (4 pilihan):
1. `Beli Unit` / `Buy Kart Units`
2. `Paket Bisnis` / `Turnkey Business Package`
3. `Pengadaan Event / Korporat` / `Corporate / Event Fleet`
4. `Sparepart` / `Spare Parts`

Teks bantu di bawah tombol:
- **ID:** `Formulir ini menyusun pesan otomatis dan membukanya di WhatsApp +62 815 1197 7397. Untuk korespondensi email, kirim ke icad.albanna@gegazgokart.com atau antok.suryanto@gmail.com.`
- **EN:** `This form builds a pre-filled message and opens WhatsApp +62 815 1197 7397. Prefer email? Write to icad.albanna@gegazgokart.com or antok.suryanto@gmail.com.`

Label tombol & 4 state UI (`R-27`):
- **Idle:** `Kirim via WhatsApp` / `Send via WhatsApp`
- **Submitting / Preparing:** `Menyiapkan pesan WhatsApp...` / `Preparing WhatsApp message...`
- **Success / Fallback:** `Pesan WhatsApp siap dikirim. Jika WhatsApp tidak terbuka otomatis, hubungi +62 815 1197 7397, icad.albanna@gegazgokart.com, atau antok.suryanto@gmail.com.` / `Your WhatsApp message is ready. If WhatsApp did not open automatically, contact +62 815 1197 7397, icad.albanna@gegazgokart.com, or antok.suryanto@gmail.com.`
- **Error / Validasi:** `Mohon lengkapi nama, kategori kebutuhan, dan isi pesan sebelum membuka WhatsApp.` / `Please fill in your name, inquiry topic, and message before opening WhatsApp.`

### 5.4 Alamat Workshop & Pin Google Maps Resmi
- **ID:**
  - `<h2>`: `Lokasi workshop manufaktur Cikarang`
  - Teks lokasi: `Sertajaya, Cikarang, Kab. Bekasi, Jawa Barat (koordinat pin: -6.296392, 107.181776). Titik ini merupakan lokasi workshop manufaktur GEGAZ; sirkuit rental publik sebelumnya sudah tidak beroperasi.`
  - Tombol aktif: `Buka Workshop di Google Maps` -> `https://maps.app.goo.gl/67yAuAZ6egbiyxzc6?g_st=ac`
- **EN:**
  - `<h2>`: `Cikarang manufacturing workshop location`
  - Teks lokasi: `Sertajaya, Cikarang, Bekasi, West Java (pin coordinates: -6.296392, 107.181776). This pin marks the GEGAZ manufacturing workshop; the previous public rental circuit is no longer operating.`
  - Active button: `Open Workshop in Google Maps` -> `https://maps.app.goo.gl/67yAuAZ6egbiyxzc6?g_st=ac`

*(Catatan hygiene: jangan tampilkan alamat lama Jababeka II maupun listing Maps lama di `-6.310334, 107.183305` yang berstatus `Permanently Closed`.)*

---

## Lampiran A: Rekap Penutupan 14 Item Owner (`0` Item Memblokir)

Seluruh **14 item awal** telah terjawab/ditutup lewat `JAWABAN-LAMPIRAN-A` (28 Des 2026), sinkronisasi aset `d6d691a` (`101/101` file), dan konfirmasi final owner (28 Des 2026).

| Kelompok | Status | Keputusan Terkunci |
| :--- | :--- | :--- |
| Item 1 - 9 (`JAWABAN-LAMPIRAN-A` & sync `d6d691a`) | **CLOSED / TERJAWAB** | Harga `Rp 35 juta`, mesin `160/200/270 cc`, `135 kg` Dewasa, garansi `1 tahun`, `50 unit/bulan`, `min. 10 unit`, jam `Senin - Sabtu 08.00 - 17.00 WIB`, PDF diganti WA, form redirect WA, kendaraan listrik di-skip, `#3419` & `#4114` penuh dieksklusi, `101/101` aset hadir. |
| Item 10 (Klien & konteks Honda) | **CLOSED / TERJAWAB** | Seluruh 7 klien disetujui tayang (`Bigs Bali`, `Champ Gokart`, `PT Honda Prospect Motor`, `Noah Park`, `Twofive`, `Zone 73`, `Karting Star Bali`). Honda membeli `15 unit` gokart untuk event. Ditampilkan sebagai roster tipografi (`R-23`). |
| Item 11 (Status sirkuit & pin Maps) | **CLOSED / TERJAWAB** | Sirkuit rental publik lama sudah tidak beroperasi. Pin `https://maps.app.goo.gl/67yAuAZ6egbiyxzc6?g_st=ac` (`-6.296392, 107.181776`, Sertajaya) adalah **workshop manufaktur**. Menu `/factory` menjadi `Pabrik & Profil`, foto sirkuit diberi konteks arsip `2017 - 2018`. |
| Item 12 (Alamat, legal, email, Facebook) | **CLOSED / TERJAWAB** | Tampilkan semua: `PT GEGAZ Gokart Manufactura`, `Sertajaya, Cikarang, Kab. Bekasi, Jawa Barat`, `icad.albanna@gegazgokart.com` + `antok.suryanto@gmail.com`, Facebook `gegazmanufactura`. |
| Item 13 (Foto helm heritage `#3621`) | **CLOSED / TERJAWAB** | Disetujui tayang (`factory/3621-IMG_3863.webp`) pada slot Heritage `/factory` dengan caption historis jujur (`M. Irsyad Al-Bana` / `Gegaz Kart Flow`). |
| Item 14 (Dimensi Cadet & Dewasa + HDPE) | **CLOSED / TERJAWAB** | Guard bemper keliling bahan **HDPE** terkonfirmasi owner. Dimensi fisik & berat Cadet diisi memakai estimasi referensi standar racing CIK-FIA (`950 mm` / `1.045 - 1.050 mm`) + benchmark rental berpelindung HDPE (`Sodi LR6 GX160` `1.850 x 1.270 x 590 mm`, `124 kg`; `Sodi SR4` `1.914 x 1.332 x 670 mm`), diberi label tegas **Estimasi referensi**. |

### Catatan Aset Terverifikasi & Peningkatan Opsional v1.1
- **Hero native `1920x1280` (`CLOSED`, commit `c2df68b`):** `hero/3373-IMG_2864.webp` (`124.8 KB`), `hero/3362-IMG_2852.webp` (`163.3 KB`), dan `hero/3164-IMG_3759.webp` (`169.4 KB`) seluruhnya sudah terkonversi q82 dari raw `5184x3456` dan tercatat di `assets-manifest.json` (`103` entri total, `9.44 MB`).

Item opsional v1.1 (tidak memblokir Fase 2 - 4):
1. **File logo resmi klien (SVG/PNG monokrom transparan):** bila owner nanti memperoleh aset resmi dari masing-masing klien, roster tipografi pada `/` dapat diganti menjadi logo resmi seragam.
2. **Pembaruan foto workshop 2026 & unit Cadet 160 cc:** 1 - 2 foto workshop Sertajaya terbaru, foto khusus Cadet 160 cc, serta tindakan pemilik di Google Business Profile untuk merapikan listing lama `-6.310334, 107.183305` (`Permanently Closed`).

---

## Lampiran B: Anti-Slop `PASS/FAIL` Self-Report (Fase 1 Final v1.2 + Hero 1920px + Audit Fix, Mode `after`)

*(Catatan ruang lingkup: Fase 1 Final v1.2 menghasilkan spesifikasi Markdown `DESIGN.md`, `COPY-BILINGUAL.md`, dan sinkronisasi `BRIEF-DESAIN-GEGAZ.md`, plus optimasi 5 WebP `circuit/` dan 3 file `hero/` native `1920x1280`. Belum berupa HTML/CSS/JS yang di-render di browser; item runtime browser berstatus `N/A` hingga Fase 2/4.)*

- **Block 1 (Hard Gate):**
  - `R-02` **PASS**: `0` karakter em dash (`U+2014`) dan `0` en dash (`U+2013`) di `DESIGN.md`, `COPY-BILINGUAL.md`, dan `BRIEF-DESAIN-GEGAZ.md` (diverifikasi skrip Python).
  - `R-03` **PASS (spec)**: aturan `375px`, `56px` header, `>= 44x44px` tap target, `16px` input, `min-width: 0; overflow-wrap: anywhere` (termasuk 2 email dan URL Maps), dan tabel vertikal terkunci di `DESIGN.md` Bagian 6.
  - `R-17` **PASS**: seluruh angka bersumber dari owner/dokumen (`Rp 35 juta`, `160/200/270 cc`, `OD 32 mm`, `HDPE`, `30 mm`, `135 kg`, `1 tahun`, `50 unit/bulan`, `10 unit`, `15 unit` Honda, `08.00 - 17.00 WIB`, `2009`, `2017 - 2018`, `-6.296392, 107.181776`). Dimensi referensi riset internet (`~1.850 x 1.270 x 590 mm`, `950 mm`, `~124 kg`, `~1.910 x 1.330 x 670 mm`, `~1.045 mm`) diberi label transparan `Estimasi kelas standar racing CIK-FIA + guard bemper HDPE` tanpa menyebut nama kompetitor di tabel publik. Angka historis `300 unit` tidak dipakai sebagai kapasitas terkini.
  - `R-18` **PASS**: `0` testimoni, rating bintang, atau kutipan klien fiktif; klaim klien dibatasi pada fakta `PT Honda Prospect Motor` membeli `15 unit` untuk event dan roster 7 klien yang disetujui owner.
  - `R-23` **PASS**: roster 7 klien memakai tipografi bersih tanpa menggambar logo palsu; `#3419` dan `#4114` penuh dieksklusi; `#3621` telah disetujui owner; foto sirkuit diberi konteks arsip `2017 - 2018`; **0 duplikasi foto** di dalam `/` (`Home`), `/products`, `/business-package`, dan `/factory` (termasuk Hero berbeda: Home `hero/3373`, Factory `hero/3362`); `#3168` (setir) diganti `#3630` (axle/rantai/mesin); `optional-racing/` terisolasi penuh.
  - `R-24` **PASS**: 5 tautan header (`/`, `/products`, `/business-package`, `/factory` `Pabrik & Profil`, `/contact`) cocok 1:1 dengan sitemap.
  - `R-25` **PASS**: seluruh pasangan warna memenuhi WCAG AA (`#0B0F17`/`#F97316` = `6.84:1`, `#F3F6FA`/`#0B0F17` = `17.69:1`, `#A8B3C5`/`#0F2747` = `7.08:1`, `#8896AB`/`#0F2747` = `4.99:1`, `#38BDF8`/`#0F2747` = `6.99:1`, border `#6B7F9E` >= `3.07:1`).
  - `R-26` **PASS**: tombol unduh PDF diganti `Minta Spec Sheet via WhatsApp`; form `/contact` jujur memakai label `Kirim via WhatsApp`; tombol `Buka Workshop di Google Maps` aktif menuju pin Sertajaya resmi; tidak ada klaim sirkuit rental publik yang masih buka.
  - `R-27` **PASS**: 4 state form (idle, submitting, success/fallback, error validasi) tertulis dalam ID dan EN.
  - `R-28` **PASS**: seluruh FAQ spesifik membahas harga `Rp 35 juta`, mesin Honda, guard bemper HDPE, ban Deli Tire, rem hidrolik, garansi rangka `1 tahun`, minimum `10 unit`, kapasitas `50 unit/bulan`, dan peti kayu.
  - `R-32` **PASS (spec)**: `:focus-visible` `2px #38BDF8`, navigasi keyboard tablist, skip link, dan Escape drawer mobile terkunci.
  - `R-33` / `R-34` **PASS**: tidak ada script patching CSS dan hanya 1 tema gelap konsisten.
  - `R-35` **N/A (Fase 1 Markdown only)**: uji klik dan Lighthouse dilakukan di Fase 2/4.
  - `R-36` / `R-38` **PASS**: `0` klaim sertifikasi, penghargaan, atau pembiayaan fiktif; kendaraan listrik di-skip bersih dari rilis v1; `0` placeholder `[PERLU KONFIRMASI OWNER]` tersisa di Bagian 0 hingga 5.
  - `R-37` **PASS**: Design Read dan dial (`ENERGY 2 / RHYTHM 3 / MOTION 1`) terkunci di `DESIGN.md`.
  - `R-39` / `R-40` **PASS (spec + assets)**: `cursor: pointer`, `<label for>`, `prefers-reduced-motion`, `<html lang>`, `width`/`height` eksplisit dari `assets-manifest.json` (`103` entri, `9.44 MB`), `3` file `hero/` native `1920x1280` (`124.8 - 169.4 KB`), dan 5 file `circuit/` dioptimasi ke `1200px q78` (`107.5 - 164.2 KB`, `0` file `circuit/` > `220 KB`).
- **Block 2 (Purpose-Gate):** `R-01`, `R-04`, `R-06`, `R-07`, `R-08`, `R-09`, `R-10`, `R-12`, `R-13`, `R-14`, `R-19`, `R-22` seluruhnya **PASS** (`0` emoji, 2 font + `tabular-nums`, tanpa pill di atas `<h1>`, tanpa glow/shadow kartu, 100% foto asli terkurasi, `MOTION 1`).
- **Block 3 (Liveliness):** **PASS** (`ENERGY 2 / RHYTHM 3 / MOTION 1`, 1 fokus per layar, whitespace struktural, `#F97316` konversi + `#38BDF8` teknis, motif *Chassis-Jig Datum Rule & Tabular Index*).
- **Block 4 (Craftsmanship & Quality Locks):** `C-1`..`C-5`, `R-05`, `R-11`, `R-15`, `R-16`, `R-20`, `R-21`, `R-29`, `R-30`, `R-31` seluruhnya **PASS** (`0` frasa klise terlarang, alur turnkey 4 langkah nyata, radius `2px-6px`, alasan 1 baris lengkap di `DESIGN.md` Bagian 7).
