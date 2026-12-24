# M3 — Silk Flow dan gerak piksel

## Implementasi saat ini

- Beranda utama ID dan EN menampilkan gelombang di bawah pilihan jalur. Kontak Multimedia dan Code memakai [ember.svg](../src/assets/ember.svg) sebagai latar statis pada [Contact](../src/components/Contact.astro). Robot dekoratif tetap tersedia pada linimasa dan perangkat kerja.
- [ParticleSilk](../src/components/ParticleSilk.astro) menampilkan gelombang di beranda. [Grid](../src/components/silkGrid.ts) dipakai bersama oleh [renderer canvas](../src/components/particleSilk.ts) dan [rute SVG](../src/pages/silk/%5Bsize%5D.svg.ts). Build menghasilkan varian desktop dan ponsel untuk beranda di `/silk/desktop.svg` dan `/silk/mobile.svg`.
- Kursor menghangatkan piksel di bidang gelombang dan klik memicu riak. Di beranda, gulir juga mengurai bentuk gelombang. [PixelField](../src/components/PixelField.astro) terpasang di bingkai galeri dan memberi umpan balik pada hover serta fokus.
- Renderer menargetkan 60 fps mulai lebar 600 px dan 30 fps di bawahnya. Batas rasio piksel masing-masing 1,75 dan 1,25. Canvas berhenti saat keluar layar, tab tersembunyi, atau pengurangan gerak aktif. SVG tetap tersedia untuk pengurangan gerak dan JavaScript nonaktif.
- Hero Multimedia menampilkan potret asli dengan animasi masuk bertahap. Konten Multimedia mengikuti gulir bawaan tanpa paralaks. Divider menandai bagian aktif dan robot dekoratif mengikuti linimasa saat gerak diizinkan.

## Gerak editorial Multimedia

[Hero](../src/components/Hero.astro) mengatur animasi masuk foto dan teks. [CSS Multimedia](../src/styles/multimedia.css) mengatur kemunculan judul dan gambar mengikuti posisi di layar. [Transisi proyek](../src/components/WorkTransition.astro) berlaku untuk galeri Multimedia dan detailnya. Seluruh navigasi tetap memakai tautan HTML. Lihat [panduan visual](../DESIGN.md) untuk durasi dan perilaku pengurangan gerak.

[Hasil B5](IMPROVEMENT-BATCHES.md#hasil-b5--gerak-dan-performa) mencatat pengukuran sebelum perubahan Hero ke fotografi. Angka tersebut hanya mencerminkan versi yang diuji.

## Hasil historis M3.4

Pada M3.4, build Astro menghasilkan 16 halaman dan dua SVG. Angka dan perilaku berikut berasal dari snapshot saat itu. Pemeriksaan memakai pratinjau produksi lokal di Chromium 159.

| Ukuran | Waktu rata-rata sebelum M3.3 | Sesudah | Laju sebelum dan sesudah |
| --- | --- | --- | --- |
| 1440 × 900 | 2,11 ms | 1,77 ms | 60 fps |
| 390 × 844 | 1,15 ms | 1,00 ms | 30 fps |

Angka di atas mengukur durasi callback JavaScript yang menggambar kanvas selama 3,6 detik setelah pemanasan 12 bingkai pada mesin yang sama, tanpa gerakan kursor dan dengan rasio piksel 1. Pengukuran ini tidak mencakup seluruh pekerjaan GPU. Ukuran ponsel disimulasikan di Chromium desktop. Performa perangkat fisik belum diukur.

- Kedua bahasa diuji pada 320 × 740, 390 × 844, 768 × 1024, 1366 × 768, 1440 × 900 dan 1876 × 944. Tidak ada gulir horizontal atau tumpang tindih kanvas dengan Tentang. Di ketiga ukuran desktop, judul dan bio terlihat utuh dan Pendidikan dimulai di bawah layar pertama.
- Chromium desktop dengan mouse mendeteksi riak global di luar bidang dan nol riak global ketika mengklik bidang atau menyeret robot. Selisih posisi ujung kursor dari titik uji di tengah bidang kurang dari 1 px. Kursor khusus tersembunyi di tombol dan tautan navbar. Penggambaran berhenti saat bidang keluar layar dan berlanjut setelah kembali.
- Simulasi sentuh pada rasio piksel 3 menghasilkan satu klik per ketukan tanpa kursor khusus. Pengurangan gerak menampilkan SVG sesuai ukuran dan menyembunyikan robot. SVG desktop juga terpasang saat JavaScript dimatikan.
- Fokus Tab, pilihan bahasa, tujuan tombol karya dan email, PDF CV, rincian pengalaman dan konfirmasi salin email diperiksa. Sepuluh halaman detail dari kedua jalur dan bahasa terbuka dengan tujuan kembali yang sesuai.
