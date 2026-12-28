# GEGAZ Karting · Sistem desain produksi

## Fase 4 | Keputusan pemilik, 28 Desember 2026

**Racing Pink terkunci dua kali.** Aksen terang `#D9166F`, aksen gelap `#F43F8E`. Semua bagian mengikuti pilihan tema, termasuk hero, area pabrik, pengiriman, kontak, penutup, dan footer. Mode terang sepenuhnya terang. Acuan Fase 3 sebelum koreksi tersimpan di [95f4c43](https://github.com/irsyadbana31/gegaz-web/blob/95f4c43/DESIGN.md).

Situs ini ditujukan bagi pengelola lintasan, pembeli armada dan penyelenggara event. Foto asli bengkel Cikarang memperlihatkan proses kerja. Angka kapasitas, ukuran pipa, harga awal dan jumlah unit untuk event membantu pembeli memilih apa yang perlu dibahas melalui WhatsApp.

- **ENERGY 2**. Huruf Chakra Petch dan foto sasis biru menonjolkan pekerjaan mekanis di bengkel.
- **RHYTHM 3**. Pembuka asimetris, metrik, filmstrip, baris produk bergantian, tabel dan daftar klien memisahkan bukti produksi dari rincian pembelian.
- **Gerak**. Judul beranda muncul per baris selama 500 ms dengan jeda 80 ms. Foto bergerak maksimal 20 px ke setiap arah, angka berhenti setelah 850 ms, dan garis Racing Pink 2 px mengikuti posisi baca.
- Pengaturan pengurangan gerak menampilkan angka akhir dan logo dalam kisi statis. Tombol jeda, fokus keyboard, dan penunjuk di atas logo menghentikan pergerakan logo dalam mode biasa.

## Warna dan identitas

| Peran | Terang, default | Gelap |
| --- | --- | --- |
| Kanvas | `#F5F5F0` | `#08111F` |
| Permukaan | `#FFFFFF` | `#101D33` |
| Teks utama | `#08111F` | `#F8FAFC` |
| Teks sekunder | `#475569` | `#CBD5E1` |
| Pemisah 1 px | `#DCE3EE` | `#1F2D45` |
| Fokus keyboard | `#0A3D8F` | `#38BDF8` |
| Aksen Racing Pink | `#D9166F` | `#F43F8E` |
| CTA primer | Putih di `#D9166F` | Putih di `#D9166F` |
| Logo header, menu dan footer | `GEGAZ_KART_Logo_transparent.webp` | `GEGAZ_KART_Logo_dark.webp` |

- Warna aksen mengisi kurang dari 10% tampilan. Rasio putih di atas tombol utama adalah 4,89∶1. Hover `#BE1260` mencapai 6,10∶1 dan aktif `#9D0E4F` mencapai 8,05∶1.
- Teks pink terang berada pada permukaan putih. Di kanvas krem rasionya hanya 4,47∶1. Teks pink gelap mencapai 5,36∶1 di kanvas dan 4,78∶1 di permukaan gelap.
- Gunakan garis tipis dan ruang kosong untuk mengelompokkan informasi. Kategori, metrik dan logo klien bebas bingkai. Tidak ada gradien, glow, bayangan atau WebGL.
- Logo transparan mempertahankan bentuk asli di latar putih. Varian gelap memakai garis luar putih. Logo Master tidak transparan.

## Tipografi dan tata letak

- Chakra Petch 600/700 untuk judul dan angka tabular menyerupai papan waktu di lintasan. Plus Jakarta Sans untuk teks dan formulir. Berkas Latin WOFF2 dan lisensi font disajikan dari situs sendiri.
- Judul utama beranda `clamp(2.25rem, 5.5vw, 5.25rem)`. Metrik 56–76 px menampilkan RP 35 JT, 50 UNIT/BLN, OD 32 MM dan 15 UNIT. Spasi tak terputus mempertahankan Rp 35 juta dalam satu baris.
- Container 1280 px dengan gutter 24 px, turun ke 16 px di ponsel. Jarak vertikal bagian utama desktop `clamp(112px, 9vw, 144px)`. Tablet 72 px dan ponsel sekitar 52 px.
- Header desktop memuat logo, popover Produk, Paket Bisnis, Kontak, ID | EN, tema dan Minta Penawaran. Di bawah 1024 px menu memakai dialog native. Instagram, YouTube dan Facebook hanya di footer. Pabrik terhubung lewat beranda, menu ponsel dan footer.
- Preferensi tersimpan di `gegaz-theme` dan `gegaz-lang`. Meta color-scheme dan CSS memakai pilihan yang sama. Kontrol memiliki target minimal 44 × 44 px dan fokus tampak.
- Foto dipotong sesuai konteks dalam wadah dengan overflow tersembunyi. Hover memperbesar foto 1,03 kali selama 350 ms dengan `cubic-bezier(0.22,1,0.36,1)`. IntersectionObserver memicu satu animasi dari 16 px ke posisi akhir. Konten langsung terlihat tanpa observer. Reduced motion mematikan kedua efek.

## Komposisi lima halaman

| Rute | Tujuan dan bukti |
| --- | --- |
| `/` | Foto sasis GEGAZ 3164, tiga lini bisnis, pengelasan dan filmstrip, tiga kategori, pengiriman dan enam logo klien monokrom di samping kasus PT Honda Prospect Motor. |
| `/products` | Lima poin spesifikasi, tiga model, lima tab hardware, empat grup tabel dan empat FAQ. 16 baris Standar Pabrik / Standard Spec dan 2 baris Estimasi Referensi / Reference Estimate. Ukuran pasti diminta lewat WhatsApp. Caption memisahkan arsip dan foto armada dari uraian model. |
| `/business-package` | Estimasi harga unit saja untuk 10–50 gokart dengan kenaikan 5 unit, berdasarkan harga awal Rp 35 juta per unit. Jumlah terpilih masuk ke pesan WhatsApp. Ruang lingkup, empat langkah, lima foto produksi dan pengiriman, empat FAQ. Foto kelima melebar 2∶1. |
| `/factory` | Lima foto fabrikasi bisa digeser, dipilih dengan tombol panah dan diperbesar. Arsip sirkuit 2017–2018 yang sudah tutup, event dan sejarah sejak sekitar 1999. Kedua tombol hero selebar kolom di bawah 640 px. |
| `/contact` | Kontak langsung, select native dengan chevron, fokus pada kolom pertama yang salah, pesan WhatsApp siap ditinjau, pin Sertajaya dan tombol salin koordinat. |

Konten mengacu pada keputusan pemilik, BRIEF-DESAIN-GEGAZ.md, COPY-BILINGUAL.md dan FAKTA-GEGAZ.md. Lihat [hasil audit produksi](anti-slop/audit-001-2026-12-28.md).
