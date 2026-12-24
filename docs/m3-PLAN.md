# M3 — Pola piksel sebagai visual utama ThreeLayer

**Status usulan.** Belum ada implementasi. Cakupan awal meliputi halaman Multimedia [ID](../src/pages/multimedia.astro) dan [EN](../src/pages/en/multimedia.astro). Setiap tahap menunggu persetujuan sebelum berlanjut.

## Temuan dari halaman langsung

Pada desktop 1440 × 900 dan simulasi ponsel 390 × 844, [Craft by Wild](https://craft.wild.as/) menampilkan kelompok piksel besar yang terbaca sejak halaman dibuka. Kotak-kotaknya punya jarak teratur, sementara batas luarnya tidak beraturan. Kepadatan dan perubahan warna membentuk pusat perhatian. Saat halaman digulir di ponsel, sebagian warna masuk ke area teks.

Di ThreeLayer, lekukan Silk Flow sudah memberi arah gerak. Namun, titik abu-abu yang jarang dan redup membuat pita tampak tipis, terutama di ponsel. Efek piksel paling jelas justru muncul di sekitar kursor, sehingga pengguna layar sentuh melewatkannya.

## Arah visual

Jadikan ruang antara tombol hero dan Tentang sebagai **bidang piksel selebar layar**. Pertahankan tinggi area animasi saat ini sebagai titik awal. Nama, perkenalan, dan tombol tetap rata kiri mengikuti grid. Biarkan ruang kanan judul kosong.

Gunakan tiga lapisan mengikuti lipatan Silk Flow. Lapisan abu-abu arang membentuk siluet lebar, jingga ember menandai lipatan depan, dan beberapa piksel putih hangat menyala di persilangan. Sisipkan tiga celah miring mengikuti sudut logo. Gunakan palet [Noir Ember](../DESIGN.md). Kurangi jumlah kotak secara bertahap di tepi hingga latar kembali bersih sebelum judul Tentang.

| Tampilan | Titik awal untuk pratinjau |
| --- | --- |
| Desktop | Kotak 8–10 px dengan sela 1–2 px. Bentangkan gelombang hingga tepi layar dan tempatkan persilangan paling terang sedikit di kanan tengah. |
| Ponsel | Kotak 5–6 px dengan sela 1 px. Pusatkan satu persilangan utuh dan biarkan kedua ujung keluar layar. Pertahankan ketebalan lipatan. |

## Perilaku yang diusulkan

- Sejak bingkai pertama, tampilkan pola penuh. Saat logo muncul, bentuk tiga garis melalui ruang kosong di dalam gelombang agar bidang tetap terlihat sepanjang siklus.
- Pertahankan gerak Silk Flow. Saat kursor lewat, kotak setempat menghangat lalu kembali perlahan. Satukan respons klik menjadi satu riak. Pertahankan pengecualian efek kursor pada tombol dan navbar.
- Saat menggulir, uraikan tepi bawah lebih dahulu. Pastikan teks Tentang bebas piksel. Robot tetap bisa diklik dan diseret tanpa memicu riak ganda.
- Pada layar sentuh, komposisi utuh terlihat tanpa hover. Untuk pengurangan gerak atau JavaScript nonaktif, tampilkan satu komposisi statis yang mewakili gelombang.

## Tahapan dan kriteria persetujuan

### M3.1 — Pratinjau statis

Siapkan komposisi desktop dan ponsel pada posisi awal serta transisi menuju Tentang. Bandingkan dengan tampilan sekarang. Setujui ukuran kotak, kepadatan, dan posisi lipatan sebelum menulis kode. Nama dan tombol harus mudah dibaca, sementara gelombang langsung dikenali tanpa interaksi.

### M3.2 — Bentuk dan warna

Sesuaikan [Hero](../src/components/Hero.astro), [ParticleSilk](../src/components/ParticleSilk.astro), dan [renderer](../src/components/particleSilk.ts). Gunakan kembali proyeksi Silk Flow. Akumulasikan kepadatan dan kedalaman dalam grid yang dipakai ulang, lalu gambar setiap sel terisi sekali per bingkai. Hindari kanvas tambahan dan dependensi baru. Periksa hasil statis dan animasi terhadap pratinjau.

### M3.3 — Interaksi dan performa

Periksa koordinat terhadap batas kanvas dengan memperhitungkan zoom halaman. Uji [kursor](../src/components/CustomCursor.astro), [riak](../src/components/PixelField.astro), dan [robot](../src/components/PixelScout.astro) bersama. Pertahankan batas resolusi, target 30 fps di ponsel, serta jeda saat bidang keluar layar atau tab tersembunyi. Bandingkan waktu render sebelum dan sesudah pada perangkat yang sama.

### M3.4 — Validasi dan dokumentasi

- Uji kedua bahasa pada lebar 320, 390, dan 768 px serta desktop 1366 × 768, 1440 × 900, dan 1876 × 944.
- Di desktop, usahakan judul dan bio Tentang terbaca utuh di layar pertama dengan Pendidikan di bawah lipatan. Di ponsel, utamakan keterbacaan dan pastikan tidak ada gulir horizontal.
- Periksa navigasi keyboard, tombol hero, unduhan CV, kartu karya, detail pekerjaan, salin email, dan mode pengurangan gerak.
- Jalankan `npm run build` sekali di akhir setiap batch implementasi. Periksa hasil produksi melalui `npm run preview` dan catat hasil pengujian.

Perluasan pola ke galeri, halaman Code, atau latar global menunggu evaluasi terpisah setelah hero disetujui.
