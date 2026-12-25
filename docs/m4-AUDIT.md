# Audit gerak Multimedia setelah M4.3

**Kesimpulan** — Efek yang dilihat pengunjung bergantung pada cara mereka menuju Karya. Dahulukan kestabilan teks dan waktu munculnya konten sebelum mengubah gaya visual.

## Bukti dari pratinjau produksi

Uji Chromium lokal pada rute Indonesia dengan gerak aktif. Ukuran utama 1280 × 720 dan 390 × 844. Rekaman audit desktop berdurasi 7,2 detik. Setiap skenario dimulai dari muat ulang. Video menggabungkan tiga pengujian, dengan jeda antarpengujian dipotong.

| Waktu | Cara masuk ke Karya | Hasil |
| --- | --- | --- |
| 0–2 dtk | Gulir mulus dari akhir Tentang | Sapuan judul tampak. Label Video sudah terang saat judul baru menampilkan beberapa huruf. |
| 2–5,2 dtk | Berhenti 1,2 detik ketika kotak judul baru masuk 5 px, lalu lanjut | Judul sudah selesai sebelum terlihat utuh. Dua belas animasi huruf aktif saat berhenti, nol saat dilanjutkan. |
| 5,2–7,2 dtk | Klik Lihat karya dari Hero | Animasi Tentang dan proses kerja aktif saat dilewati. Karya tiba dengan judul statis. |

## Prioritas perbaikan

1. **Teks yang sudah terbaca menghilang sesaat.** Pada [AboutProcess](../src/components/AboutProcess.astro#L35), teks baris pertama terlihat saat 34% blok masuk layar. Ketika mencapai 37%, animasi memotongnya kembali hingga 100% sebelum muncul lagi. Terulang pada lebar 390, 640, 844 dan 1280 px. Pertahankan teks di tempat dan gerakkan ikon saja. Uji dengan menggulir perlahan melewati ambang 35%. Perbaikan diterapkan pada AboutProcess dengan membatasi animasi pada ikon.
2. **Pemicu terlalu dini.** [ScrollTrigger](../src/components/multimediaMotion.ts#L60) memulai animasi sekali saat tepi atas menyentuh batas bawah layar. Kartu juga selesai bila gulir berhenti ketika baru 4 px terlihat. Di lebar 390 px, ketiga poster ikut dianimasikan meski poster ketiga bermula di x = 619 px. Uji ambang berdasarkan bagian yang benar-benar terlihat dan pantau poster terhadap area geser horizontalnya. Jaga konten terbaca sebelum pemicu agar tidak muncul kedipan baru.
3. **Lompatan navigasi menghabiskan animasi bagian perantara.** Pengecualian untuk target langsung memang disengaja di [M4](m4-PLAN.md). Pertahankan fokus, URL langsung dan navigasi keyboard yang instan. Ketika pengguna mengeklik Lihat karya, lewati gerak bagian perantara. Jangan tandai bagian yang dilewati sebagai sudah dibaca. Saat kembali ke Tentang, periksa bahwa teks tetap stabil dan ikon bisa tampil satu kali.
4. **Urutan visual belum jelas.** Pada rekaman Aren sekitar 6,75–8 detik, judul menjadi fokus, lalu deskripsi dan deretan kartu. Pada ThreeLayer, [label Video](../src/pages/multimedia.astro#L36) sudah paling terang ketika judul baru mulai. [Kartu](../src/styles/multimedia.css#L101) berada pada opasitas 20% selama jeda awal. Usulan desain untuk pengujian berikutnya adalah menyelaraskan label dengan deskripsi dan memperpendek waktu kartu tampak redup.
5. **Perubahan latar sulit terlihat selama galeri.** Karya menempati 4.397 dari 8.616 px di desktop dan 4.325 dari 8.389 px di ponsel. [Pendar](../src/components/multimediaMotion.ts#L133) baru mulai ketika Pengalaman memasuki layar. Coba satu transisi lembut di peralihan video ke fotografi, tetap di belakang media. Tinjau setelah tiga masalah pemicu di atas diperbaiki.

## Batas audit

Hasil ini membahas navigasi dan ritme visual versi lokal. Rekaman Aren menjadi acuan urutan yang tampak. Durasi internal situs referensi tidak diukur. Belum ada uji perangkat fisik atau profil beban GPU. Belum ada perubahan implementasi dari audit ini.
