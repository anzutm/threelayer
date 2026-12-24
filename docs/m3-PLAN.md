# M3 — Pola piksel sebagai visual utama ThreeLayer

**M3.1–M3.4 selesai secara lokal pada 24 Desember 2026.** Cakupan visual utama meliputi halaman Multimedia [ID](../src/pages/multimedia.astro) dan [EN](../src/pages/en/multimedia.astro).

## Temuan sebelum M3

Pada desktop 1440 × 900 dan simulasi ponsel 390 × 844, [Craft by Wild](https://craft.wild.as/) menampilkan kelompok piksel besar yang terbaca sejak halaman dibuka. Kotak-kotaknya punya jarak teratur, sementara batas luarnya tidak beraturan. Kepadatan dan perubahan warna membentuk pusat perhatian. Saat halaman digulir di ponsel, sebagian warna masuk ke area teks.

Di ThreeLayer, lekukan Silk Flow sudah memberi arah gerak. Namun, titik abu-abu yang jarang dan redup membuat pita tampak tipis, terutama di ponsel. Efek piksel paling jelas justru muncul di sekitar kursor, sehingga pengguna layar sentuh melewatkannya.

## Arah visual

Jadikan ruang antara tombol hero dan Tentang sebagai **bidang piksel selebar layar**. Pertahankan tinggi area animasi saat ini sebagai titik awal. Nama, perkenalan, dan tombol tetap rata kiri mengikuti grid. Biarkan ruang kanan judul kosong.

Gunakan tiga lapisan mengikuti lipatan Silk Flow. Lapisan abu-abu arang membentuk siluet lebar, jingga ember menandai lipatan depan, dan beberapa piksel putih hangat menyala di persilangan. Sisipkan tiga celah miring mengikuti sudut logo. Gunakan palet [Noir Ember](../DESIGN.md). Kurangi jumlah kotak secara bertahap di tepi hingga latar kembali bersih sebelum judul Tentang.

| Tampilan | Titik awal untuk pratinjau |
| --- | --- |
| Desktop | Kotak 8–10 px dengan sela 1–2 px. Bentangkan gelombang hingga tepi layar dan tempatkan persilangan paling terang sedikit di kanan tengah. |
| Ponsel | Kotak 5–6 px dengan sela 1 px. Pusatkan satu persilangan utuh dan biarkan kedua ujung keluar layar. Pertahankan ketebalan lipatan. |

## Perilaku visual

- Sejak bingkai pertama, tampilkan pola penuh. Saat logo muncul, bentuk tiga garis melalui ruang kosong di dalam gelombang agar bidang tetap terlihat sepanjang siklus.
- Pertahankan gerak Silk Flow. Saat kursor lewat, kotak setempat menghangat lalu kembali perlahan. Satukan respons klik menjadi satu riak. Pertahankan pengecualian efek kursor pada tombol dan navbar.
- Saat menggulir, uraikan tepi bawah lebih dahulu. Pastikan teks Tentang bebas piksel. Robot tetap bisa diklik dan diseret tanpa memicu riak ganda.
- Pada layar sentuh, komposisi utuh terlihat tanpa hover. Untuk pengurangan gerak atau JavaScript nonaktif, tampilkan satu komposisi statis yang mewakili gelombang.

## Tahapan dan hasil

### M3.1 — Pratinjau statis

Siapkan komposisi desktop dan ponsel pada posisi awal serta transisi menuju Tentang. Bandingkan dengan tampilan sekarang. Periksa ukuran kotak, kepadatan, dan posisi lipatan langsung di halaman. Nama dan tombol harus mudah dibaca, sementara gelombang langsung dikenali tanpa interaksi.

### M3.2 — Bentuk dan warna

[ParticleSilk](../src/components/ParticleSilk.astro) di dalam Hero memakai [grid bersama](../src/components/silkGrid.ts) untuk [pratinjau SVG](../src/pages/silk/%5Bsize%5D.svg.ts) dan [animasi kanvas](../src/components/particleSilk.ts). Gunakan kembali proyeksi Silk Flow. Akumulasikan kepadatan dan kedalaman dalam grid yang dipakai ulang, lalu gambar setiap sel terisi sekali per bingkai. Hindari kanvas tambahan dan dependensi baru. Periksa hasil statis dan animasi terhadap pratinjau.

### M3.3 — Interaksi dan performa

[Kanvas](../src/components/particleSilk.ts) memakai koordinat layar dari batas aktual elemen, termasuk zoom halaman 80%. [Riak global](../src/components/PixelField.astro) melewati bidang Silk Flow dan [robot](../src/components/PixelScout.astro). Bidang menangani klik dan ketukan sendiri. [Kursor](../src/components/CustomCursor.astro) memakai ulang ukuran kanvas dan menghindari pembersihan berulang saat tersembunyi.

Grid menyimpan nilai sinus dan kosinus melintang hingga ukuran berubah. Renderer membatasi perubahan warna dan opasitas, menargetkan 60 fps pada lebar mulai 600 px dan 30 fps di bawahnya. Batas rasio piksel masing-masing 1,75 dan 1,25. Animasi berhenti saat bidang keluar layar, tab tersembunyi atau pengurangan gerak aktif.

### M3.4 — Validasi produksi

Build Astro menghasilkan 16 halaman dan dua SVG. Pemeriksaan memakai pratinjau produksi lokal di Chromium 159.

| Ukuran | Waktu rata-rata sebelum M3.3 | Sesudah | Laju sebelum dan sesudah |
| --- | --- | --- | --- |
| 1440 × 900 | 2,11 ms | 1,77 ms | 60 fps |
| 390 × 844 | 1,15 ms | 1,00 ms | 30 fps |

Angka di atas mengukur durasi callback JavaScript yang menggambar kanvas selama 3,6 detik setelah pemanasan 12 bingkai pada mesin yang sama, tanpa gerakan kursor dan dengan rasio piksel 1. Pengukuran ini tidak mencakup seluruh pekerjaan GPU. Ukuran ponsel disimulasikan di Chromium desktop. Performa perangkat fisik belum diukur.

- Kedua bahasa diuji pada 320 × 740, 390 × 844, 768 × 1024, 1366 × 768, 1440 × 900 dan 1876 × 944. Tidak ada gulir horizontal atau tumpang tindih kanvas dengan Tentang. Di ketiga ukuran desktop, judul dan bio terlihat utuh dan Pendidikan dimulai di bawah layar pertama.
- Chromium desktop dengan mouse mendeteksi riak global di luar bidang dan nol riak global ketika mengklik bidang atau menyeret robot. Selisih posisi ujung kursor dari titik uji di tengah bidang kurang dari 1 px. Kursor khusus tersembunyi di tombol dan tautan navbar. Penggambaran berhenti saat bidang keluar layar dan berlanjut setelah kembali.
- Simulasi sentuh pada rasio piksel 3 menghasilkan satu klik per ketukan tanpa kursor khusus. Pengurangan gerak menampilkan SVG sesuai ukuran dan menyembunyikan robot. SVG desktop juga terpasang saat JavaScript dimatikan.
- Fokus Tab, pilihan bahasa, tujuan tombol karya dan email, PDF CV, rincian pengalaman dan konfirmasi salin email diperiksa. Sepuluh halaman detail dari kedua jalur dan bahasa terbuka dengan tujuan kembali yang sesuai.

Perluasan pola ke galeri, halaman Code, atau latar global tetap di luar cakupan M3.
