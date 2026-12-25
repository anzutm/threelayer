# M5.4 · Audit akhir Multimedia

25 Desember 2026 · [Rencana M5](m5-PLAN.md)

**Lulus pada skenario yang dijalankan.** Tidak ditemukan kegagalan yang bisa direproduksi. Pengujian perangkat fisik dan pembaca layar masih terbuka. Publikasi menunggu tinjauan pemilik.

Audit memakai hasil build lokal M5.3 (24 halaman, termasuk perubahan yang belum di-commit) dan pembanding sebelum M5 dari commit `7dfb815`. Keduanya disajikan melalui Astro preview di mesin yang sama. Browser uji Chromium 159.0.8154.58 headless. Batch ini hanya memperbarui dokumentasi.

## Hasil ID dan EN

| Pemeriksaan | Status | Bukti pengamatan |
| --- | --- | --- |
| Multimedia pada 320 × 720, 390 × 844, 768 × 960, 1440 × 900 dan 844 × 390 mendatar | Lulus | Sepuluh kombinasi tanpa luapan horizontal halaman atau kesalahan JavaScript yang tertangkap. |
| Berhenti di tepi layar dan berbalik arah | Lulus | Judul dengan 5 px terlihat dan kartu dengan 4 px terlihat menunggu. Keduanya bergerak saat masuk lebih jauh. Judul yang sudah selesai tidak diputar ulang. |
| Proses dan navigasi bagian | Lulus | Teks tetap utuh pada 34% dan 37%. Lihat karya mendarat di bawah navbar dengan selisih kurang dari 2 px. Animasi Tentang masih tersedia saat kembali. Lompatan ke kontak, pembatalan gulir dan tautan langsung ke Pengalaman diperiksa terpisah. |
| Galeri sentuh pada 390 px | Lulus simulasi | Poster ketiga menunggu hingga masuk area pandang saat digeser. Fokus keyboard menuntaskan animasi kartu. |
| Pengurangan gerak saat halaman terbuka | Lulus | Penanda animasi dibersihkan dan seluruh gambar galeri tampil dengan opasitas penuh. |
| Zoom browser 200% | Lulus | Lebar jendela 1280 px menghasilkan area 640 × 406 CSS px. Beranda, Multimedia dan Code muat secara horizontal. Hero, Karya, Pengalaman dan Kontak diperiksa pada kedua bahasa. |
| Jalur, bahasa dan keyboard | Lulus | Pilihan jalur, pergantian bahasa, menu, Escape, pengembalian fokus dan pembukaan rincian dengan Enter berfungsi. Kedua periode kerja cocok dengan bahasa aktif. |
| Karya dan tautan kembali | Lulus | Per bahasa, 15 tautan gambar merespons dan 7 detail Multimedia serta 1 detail Code dapat dibuka dan kembali ke tujuan yang benar. Fokus kembali ke kartu Multimedia saat JavaScript aktif. |
| CV dan kontak | Lulus | Unduhan Hero dan footer berisi PDF. Salin email di kedua jalur menghasilkan alamat yang sesuai serta umpan balik di Chromium dengan izin clipboard. |
| Tanpa JavaScript | Lulus | Navigasi, tautan detail dan kembali, rincian pekerjaan, unduhan dan tautan email tetap tersedia. Tombol salin disembunyikan. |

## Performa sebelum dan sesudah

Tiga pengulangan per versi dan ukuran pada `/id/multimedia/`, bergantian dengan konteks browser baru. Setelah font siap dan jeda 1,1 detik, skrip menggulir dari atas ke Pengalaman selama 4,7 detik, membuka rincian pertama dengan Enter, menunggu 650 ms lalu menggulir ke bawah selama 1,5 detik. Interval diukur melalui requestAnimationFrame selama gulir. PerformanceObserver merekam tugas panjang dan pergeseran tata letak sejak pemuatan.

| Ukuran | Versi | Jumlah interval | p95 tiap percobaan (ms) | Interval > 33,4 ms | Tugas ≥ 50 ms |
| --- | --- | ---: | --- | ---: | ---: |
| 1280 × 720 | M4 | 1118 | 16,7 / 16,7 / 16,8 | 0 | 0 |
| 1280 × 720 | M5.3 | 1119 | 16,7 / 16,7 / 16,7 | 0 | 0 |
| 390 × 844 | M4 | 1119 | 16,7 / 16,7 / 16,8 | 0 | 0 |
| 390 × 844 | M5.3 | 1117 | 16,7 / 16,8 / 16,7 | 0 | 0 |

**Tidak terukur penurunan pada lintasan ini.** Median p95 sama di keempat kelompok, 16,7 ms. Semua gambar galeri selesai dimuat. Interval callback tidak menjamin setiap frame tampil di layar perangkat fisik.

Pada kedua versi, jumlah skor pergeseran tanpa input terkini adalah 0,003235 di desktop dan 0 di layar kecil. Jejak desktop menunjuk ke simpul teks saat pemuatan awal. Penyebabnya belum dipastikan. Saat rincian dibuka, skor pergeseran dengan input terkini mencapai 0,032232 dan 0,042316 sesuai urutan ukuran di tabel. Pergeseran ini mengikuti ekspansi rincian dan dicatat terpisah dari pergeseran tak terduga.

## Bukti dan batas pengujian

Paket bukti pendamping memuat data mentah M54-perf.json, log pengujian, empat tangkapan layar zoom 200% dan struktur aksesibilitas ID/EN. Pada log gerak, awalan kosong berarti EN dan daftar kosong berarti tidak ada kegagalan.

**Belum diuji** — Sentuhan dan performa pada ponsel fisik, keluaran suara serta urutan baca pembaca layar, dan performa jaringan produksi. Struktur aksesibilitas hanya menunjukkan elemen yang dikenali browser. Perbandingan waktu dilakukan pada ID saja.

Sebelum publikasi, tinjau ritme masuk judul dan poster, periksa geser galeri serta fokus kembali pada ponsel, lalu dengarkan judul, tanggal dan status salin email dengan pembaca layar.
