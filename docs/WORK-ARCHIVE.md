# Work Archive · A1–A7

Tahap A1 menyiapkan katalog lokal ID dan EN. Tahap A2 menyediakan [halaman arsip](../src/pages/multimedia/archive.astro) dan filter kategori. [Selected Work](../src/pages/multimedia.astro) menampilkan enam karya video terlebih dahulu, lalu tiga poster dan 12 foto dari katalog dari [works.ts](../src/data/works.ts). Tidak ada perubahan URL atau halaman detail pada A1.

## Inventaris A1

| Kategori | Berkas lokal | Entri | Pengelompokan |
| --- | ---: | ---: | --- |
| Desain | 28 | 22 | Enam poster Afila dalam satu koleksi, satu brosur bersama mockup, dan 20 desain tunggal |
| Video | 6 | 5 | Tiga MP4 dan tiga gambar sampul. Dua video lain diputar dari YouTube |
| Fotografi | 16 | 16 | Satu foto per entri, termasuk 13 lanskap dan tiga potret |
| Total | 50 | 43 | 49 media utama, tiga sampul pendukung |

- Poster Hari Maritim merupakan bagian koleksi Afila. Detail desain juga memakainya sebagai contoh terkait pada proyek aset antarmuka. Jangan menyamakan kedua proyek tersebut.
- Legaltag berdurasi sekitar 24 detik. E-Monev dan E-Sakip masing-masing lima detik, 1920 × 1080. A4 mengambil poster kedua animasi logo dari detik ketiga video sumber.
- Judul foto dan dua desain bernama Untitled memakai keterangan visual sementara. Tidak ada penambahan nama klien, lokasi, tahun atau peran berdasarkan perkiraan. Tinjau pengelompokan dan izin publikasi sebelum menerbitkan. Label `fan art / personal project` menandai 17 desain bertema karakter dan anime.
- Empat poster Snapinst berisi WebP meskipun berekstensi JPG. Gunakan metadata hasil impor Astro untuk format dan dimensi. Pertahankan rasio asli masing-masing gambar.

## Menggunakan katalog

Impor `getArchive(lang)` dari [archive.ts](../src/data/archive.ts) di bagian frontmatter halaman arsip. Filter berdasarkan `category` dengan nilai `design`, `video` atau `photo`. Gunakan `id` yang sama pada kedua bahasa sebagai identitas entri. Angka kategori dihitung dari hasil filter.

- Desain menggunakan `images` berisi satu atau beberapa gambar dengan teks alternatif. Gambar pertama menjadi sampul koleksi.
- Foto menggunakan `image`. Gambar dan sampul lokal membawa metadata untuk komponen Image Astro.
- Video menggunakan `source` bernilai `local` atau `youtube` dan masing-masing memiliki `video` atau `youtubeId`. Gunakan `detailSlug` hanya jika tersedia. E-Monev dan E-Sakip memakai data yang sama dengan proyek Motion Logo.
- Penambahan file di folder tidak otomatis memublikasikannya. Daftarkan media yang disetujui di katalog dan sertakan file sumber saat commit. Hindari mengirim seluruh objek katalog ke browser.

## Pemeriksaan A1

Katalog dimuat melalui server pengembangan Astro. Kedua bahasa memiliki 43 ID unik dengan urutan sama. Seluruh 50 file terpetakan satu kali per bahasa, tanpa duplikat identik menurut SHA-256. Gambar utama memiliki dimensi dan teks alternatif. Build reguler hanya memproses halaman yang sudah mengimpor modul terkait.

## A2 · Navigasi dan filter

Buka Arsip karya melalui menu Multimedia atau tautan Lihat semua karya di akhir Karya pilihan. Rute tersedia di `/multimedia/archive/` dan `/id/multimedia/archive/`. Gunakan `?category=design`, `?category=video` atau `?category=photo` untuk membagikan hasil filter. Semua kini menampilkan 45 entri, termasuk tujuh karya video. Kategori yang tidak dikenali juga menampilkan seluruh indeks.

Tombol memperbarui URL tanpa muat ulang serta mendukung riwayat browser dan perpindahan bahasa. Tanpa JavaScript seluruh daftar dan tautan tetap tersedia. Menu cadangan mengambil ruang di atas konten sehingga tautan Karya pilihan dapat diklik meski menu membungkus ke beberapa baris. Koleksi desain memakai elemen details. Gambar terbuka sebagai WebP, karya video menuju detail proyek. Kedua animasi logo membuka detail Motion Logo.

Uji kedua bahasa, fokus keyboard, tombol kembali dan maju, buka koleksi serta periksa tautan langsung setiap kategori. Pastikan aset lokal dalam katalog ikut tersedia saat menjalankan build.

## A3 · Galeri desain

Filter Desain menampilkan 22 entri dalam tiga kolom mulai 64rem dan dua kolom di bawahnya. Urutan baca dan Tab mengikuti katalog. Bingkai pratinjau menampilkan poster utuh tanpa memotong tulisan.

Judul dan label karya personal berada di bawah gambar. Koleksi Afila dan brosur dapat dibuka langsung untuk melihat semua gambar. Poster tunggal dan gambar koleksi menautkan versi WebP yang lebih besar.

## A4 · Galeri video dan pemutar

Filter Video menampilkan tujuh karya. Reels Afila dengan dua sampul potret langsung membuka halaman detail sambil menunggu tautan Instagram. Semua video memakai bingkai 16:9, termasuk profil TIK PNUP dan Reels Afila. Kisi memakai tiga kolom mulai 64rem, dua mulai 40rem dan satu di bawahnya. Poster lokal memakai pratinjau senyap saat disorot mouse dan preferensi gerak mengizinkannya. Pratinjau dilepas saat penunjuk keluar atau pemutar dibuka.

Kartu membuka dialog dengan kontrol video bawaan untuk MP4 atau pemutar YouTube untuk Smartick, Afila dan profil TIK PNUP. Media baru dimuat saat dialog dibuka. Escape atau tombol Tutup menghentikan pemutaran dan mengembalikan fokus. Tautan detail dan sumber disediakan di dialog. Tanpa JavaScript, kartu membuka detail proyek atau file MP4.

## A5 · Fotografi dan lightbox

Filter Fotografi menampilkan 16 foto. Kisi memakai tiga kolom mulai 64rem dan dua di bawahnya. Pratinjau mengisi bingkai 4:3. Dialog dan tautan gambar besar menampilkan foto utuh.

Klik foto untuk membuka dialog layar penuh. Tombol panah, tombol arah pada keyboard, dan swipe horizontal berpindah sesuai urutan galeri. Penghitung, keterangan dan tautan gambar besar tersedia di dalam dialog. Escape atau tombol Tutup mengembalikan fokus ke foto pembuka. Tanpa JavaScript, tautan langsung membuka gambar WebP berukuran besar.

## A6 · Gerak, aksesibilitas, dan pemuatan media

Klik filter dengan mouse memudarkan hasil selama 200 ms. Aktivasi keyboard, riwayat browser, dan preferensi pengurangan gerak memperbarui hasil langsung. Jika hasil yang berisi fokus disembunyikan oleh filter atau oleh ringkasan Semua saat memakai Back, fokus kembali ke filter aktif. Target filter berukuran minimal 44 × 44 px.

URL kategori menyembunyikan grup lain sebelum gambar lazy dimuat. Ukuran kandidat gambar desain mengikuti lebar kolom dan gambar galeri didekode secara asinkron. Pratinjau video berhenti ketika tab tersembunyi dan dilewati saat browser melaporkan penghemat data. Pemutar memakai tinggi lebih ringkas pada viewport pendek.

Pada pratinjau produksi Chromium dengan cache kosong dan tanpa menggulir, transfer gambar untuk filter Desain setelah 700 ms turun dari 94.226 ke 60.128 byte pada lebar 390 px dan dari 355.804 ke 218.712 byte pada 1440 px. Pada pengujian yang sama, transfer gambar Video dan Fotografi setara dengan versi sebelumnya.

## A7 · Integrasi galeri pilihan

Karya pilihan memuat enam karya video, empat poster dan 12 foto. Judul Desain, Fotografi dan Video membuka filter terkait. Tautan Lihat semua karya membuka ringkasan Semua. Seluruh 45 entri tersedia melalui filter kategori. Tautan Karya pilihan di atas arsip menuju galeri Desain atau Fotografi jika filter terkait aktif dan menuju `#karya` untuk kategori lainnya. Menu Multimedia menyediakan akses ke arsip dari mana pun di jalur Multimedia.

Data pratinjau dan arsip memakai [archive.ts](../src/data/archive.ts). Tujuh detail proyek Multimedia memakai slug yang terdaftar di [works.ts](../src/data/works.ts). Dengan JavaScript aktif, detail dari arsip video menyimpan ID kartu asal di parameter `archive` dan mempertahankan filter Semua atau Video. Tautan langsung tanpa parameter kembali ke Karya pilihan. Language switcher arsip meneruskan kategori aktif bila JavaScript tersedia. Tautan lompat di arsip Desain memisahkan lima entri Desain & tata letak dari 17 entri Fan art. Pergantian bahasa mempertahankan filter dan tujuan lompat. Tanpa JavaScript, tautan arsip menampilkan seluruh katalog dan media tetap bisa dibuka.

Pemeriksaan akhir mencakup navigasi ID dan EN, tautan kategori, perpindahan bahasa, Back dan Forward, akses keyboard, fallback tanpa JavaScript, galeri desain, pemutar MP4, konfigurasi embed YouTube dan lightbox dengan swipe emulasi.

## A8.1 · Judul dan filter

Judul dua warna dibuat lebih ringkas dan filter dirapatkan ke hasil. Efek ketik tetap berjalan satu kali saat membuka halaman. Target filter tetap minimal 44 px.

Pada preview ID, gambar pertama di filter Semua mulai pada 338 px dari atas di ponsel 390 × 844, sebelumnya 470 px. Di desktop 1440 × 900, posisi awal berubah dari 645 ke 502 px. Kartu Desain pertama terlihat utuh pada ponsel yang diuji.

## A8.2 · Kisi galeri

Desain, Video dan Fotografi memakai jarak antarkartu yang sama. Poster desain memakai bingkai 4:5 dengan tinggi maksimum 23rem. Rasio pratinjau mengikuti jenis karya, dengan 16:9 untuk video dan 4:3 untuk foto. Ukuran kandidat gambar mengikuti lebar kolom.

## A8.3 · Ringkasan Semua

Filter Semua menampilkan tiga cuplikan pertama dari Desain, Video dan Fotografi. Angka pada filter menunjukkan jumlah di katalog. Tautan lihat semua membuka kategori lengkap dan memindahkan fokus ke filter yang aktif. Riwayat browser memulihkan pilihan. Dialog foto mengikuti foto yang tersedia pada tampilan, yaitu tiga foto untuk ringkasan dan 16 ketika filter Fotografi aktif.

Jangkar kartu video lama tetap membuka kartu tujuan di ringkasan. Jangkar Desain dan Fan art tetap menampilkan kelompok desain. Halaman tanpa JavaScript menyediakan seluruh katalog.

## A8.4 · Uji akhir

Jika Back membawa pengunjung ke ringkasan Semua dan kartu yang sedang fokus menghilang, fokus sekarang berpindah ke filter aktif. Perubahan ini juga berlaku ketika hasil disembunyikan oleh filter lain.

Build produksi lokal menghasilkan 24 halaman. Chromium memeriksa arsip ID/EN pada 320, 390, 640, 768, 1024 dan 1440 px. Kisi, jumlah hasil, Back/Forward, 14 alur kembali dari detail video, koleksi desain, serta reduced motion lulus. Dialog foto diuji dengan keyboard dan simulasi sentuh pada ringkasan dan galeri lengkap. Seluruh katalog dapat dibuka tanpa JavaScript. Pemeriksaan 1.476 referensi internal lulus.

Perangkat fisik, pembaca layar, dan playback YouTube belum diuji pada tahap ini.
