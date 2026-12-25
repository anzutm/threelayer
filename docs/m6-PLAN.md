# M6 · Penyempurnaan portofolio

## M6.1 · Beranda dan identitas

Diterapkan secara lokal pada [beranda bersama](../src/pages/index.astro) untuk Inggris dan Indonesia. Nama dari profil menjadi judul utama dan bagian dari judul tab. Logo ThreeLayer dan bahasa tetap di atas. Keterangan Code menyebut proyek HIMATIK PNUP.

Beranda kini memakai komposisi tipografi yang mengikuti Multimedia. Dua baris tautan memperkenalkan pilihan Multimedia Designer dan Code. Ilustrasi tiga lapisan tersedia dalam studi M2.5. Uji Enter, pergantian bahasa, dan layar pendek.

Pada layar ponsel, dua pilihan jalur kini mengikuti informasi profil dengan jarak yang lebih rapat. Baris tautan diringkas agar kedua pilihan muncul lebih awal pada layar pendek.

## Urutan bagian Multimedia

Halaman dan menu ID/EN menempatkan 02 Pengalaman setelah 01 Tentang, diikuti 03 Karya pilihan, 04 Perangkat kerja dan 05 Kontak. Tautan Hero tetap langsung menuju `#karya`. Pendar Pengalaman berakhir saat Karya mencapai navbar.

## Penyesuaian Karya pilihan

Kisi enam video ID dan EN kini memakai tiga kolom mulai 64rem, dua mulai 40rem dan satu di bawahnya. Ukuran unduhan sampul mengikuti lebar kartu. Urutan karya dan arsip tetap sama. Semua pratinjau video memakai bingkai 16:9. Logo E-Monev dan E-Sakip berada di tengah dua panel putih. Judul, deskripsi dan peran sejajar per baris dengan CSS subgrid.

Fotografi ID dan EN menampilkan 12 foto dalam satu kisi, empat kolom mulai 64rem, tiga mulai 40rem dan dua di bawahnya. Urutan dan tautan foto utuh tetap sama.

Desain menampilkan Eid Mubarak, Evangelion, Kaguya-sama dan Friends dalam empat kolom mulai 64rem, dua mulai 40rem dan satu deret geser pada ponsel. Tautan di kanan bawah kisi video dan poster membuka arsip dengan filter Video dan Desain masing-masing.

## Judul arsip

Work Archive dan Arsip Karya memakai efek ketik sekali saat halaman dibuka, termasuk lewat tautan kategori. Posisi filter tetap selama animasi.

## Gerak teks Multimedia

Animasi ID dan EN mengadaptasi ritme [Aren](https://www.aren.com/). Nama dan judul muncul per huruf dengan sapuan jingga dan ambar. Paragraf naik 16 px tanpa blur. Efek ketik arsip tetap terpisah. Pemicu teks kartu dan sampul terpisah. Uji gulir balik, fokus keyboard, akses melalui #karya dan perubahan preferensi pengurangan gerak.

## M6.2 · Audit navigasi dan gerak

Diterapkan secara lokal. Pemilih bahasa di navbar dan dialog Multimedia mengikuti bagian aktif. Di Karya, tautan menuju kartu video yang ditargetkan atau kartu pertama di baris yang sama, awal Desain atau awal Fotografi. Di Code, bagian Kontak dipertahankan. Perpindahan memakai jangkar halaman sesuai bahasa.

Saat hanya 4 px teks terlihat di bagian bawah layar, perpindahan 16 px sebelumnya dapat membatalkan animasinya sendiri. Pemicu ulang sekarang menunggu sampai teks keluar setidaknya 32 px dari batas bawah. Uji label Video, judul kartu dan tautan kategori saat guliran berhenti, kemudian gulir balik.

### M6.2 · Kembali dari detail dan arsip

Tautan detail video dari arsip membawa ID kartu asal dan filter aktif. Perpindahan bahasa membawa informasi itu ke rute pasangan. Detail hanya menerima ID yang cocok dengan proyek. Kedua klip Motion Logo memiliki jangkar tersendiri. Tautan tanpa konteks arsip tetap menuju Karya pilihan. Tanpa JavaScript, tautan statis detail tetap tersedia.

Dari arsip Desain dan Fotografi, Karya pilihan mengarah ke awal galeri terkait. Memilih filter lain menghapus jangkar kartu lama. Tombol Back dan Forward mengikuti riwayat filter.

### Verifikasi lokal

Build menghasilkan 24 halaman. Chromium memuat semua halaman pada lebar 320, 390 dan 1440 px tanpa luapan horizontal halaman. Pemeriksaan statis menemukan 678 referensi internal pada atribut href, src dan poster, termasuk referensi berulang. Seluruh berkas dan tujuan fragmen ditemukan.

- Pergantian bahasa diuji pada 390 dan 1440 px melalui navbar dan dialog. Tautan bagian, galeri Desain dan Fotografi serta kontak Code mendarat di bawah navbar. Jangkar video diperiksa di tujuh ukuran layar.
- Dengan 4 px teks terlihat, label Video, judul kartu dan tautan kategori masing-masing menyelesaikan satu animasi. Tinggi sampul dan kesejajaran teks video diperiksa di tujuh lebar dari 320 hingga 1876 px.
- Seluruh 16 detail ID dan EN kembali ke jangkar yang tersedia. Empat poster dan 12 foto merespons pada kedua bahasa. Filter arsip, dialog video lokal, rincian pengalaman, unduhan CV dan salin email lulus pengujian lokal.
- Pengujian perangkat fisik, pembaca layar dan pemutaran sumber eksternal masih terbuka.
- Pengujian lanjutan M6.2 pada build produksi lokal memeriksa tujuh kartu video di 390 dan 1440 px. Semua 14 alur detail, ganti bahasa dan kembali mempertahankan fokus kartu serta filter asal. Back dan Forward memulihkan filter Video dan Semua. Tautan balik Desain dan Fotografi menempatkan fokus pada galeri terkait. Pengujian ini tidak memutar video YouTube.

## M6.3 · Hierarki konten dan keterbacaan

Urutan Pengalaman dan Karya pilihan dipertahankan. Nomor bagian tetap dua digit dalam satu baris. Pengantar di bawah 38rem sejajar dengan judul. Pada lebar 52rem hingga di bawah 64rem, pengantar mendapat empat kolom. Tanggal pengalaman berpindah ke atas nama perusahaan di bawah 64rem. Judul kartu video memakai pemenggalan seimbang dan peran yang tersedia diberi label sesuai bahasa.

## M6.4 · Eksplorasi Work Archive

Arsip Desain membagi 22 entri menjadi Desain & tata letak dan Fan art berdasarkan label katalog. Kedua kelompok memiliki judul dan tautan lompat dengan jumlah entri. Tautan tersedia di filter Semua dan Desain, termasuk saat JavaScript dinonaktifkan. Filter dan tujuan lompat diteruskan saat mengganti bahasa. Uji fokus judul, Back dan Forward, serta tujuan kembali dari detail video.

Build 24 halaman berhasil. Chromium menguji kedua bahasa pada 320, 390, 768 dan 1440 px, termasuk fokus keyboard, tautan lompat, riwayat filter, dan jalur tanpa JavaScript. Empat belas skenario kembali dari detail video diuji kembali pada 390 dan 1440 px.

## M6.5 · Performa dan SEO

Logo navigasi memakai mask WebP 192 px. Dua bobot Neue Montreal disajikan sebagai WOFF2. Sampul arsip memakai WebP kualitas 72. Tautan gambar besar dan sumber video tetap tersedia.

| Halaman | Sebelum | Sesudah |
| --- | ---: | ---: |
| Beranda | 183 KiB | 118 KiB |
| Multimedia | 295 KiB | 230 KiB |
| Arsip Semua | 350 KiB | 259 KiB |
| Arsip Video | 427 KiB | 323 KiB |
| Detail Legaltag | 298 KiB | 233 KiB |

Pengukuran Chromium lokal memakai konteks baru pada 390 × 844 px, DPR 2. Angka berasal dari `transferSize` sumber daya dalam 1,6 detik setelah navigasi, di luar dokumen HTML. Tidak ada MP4 yang diminta saat halaman diam. Angka ini mengukur beban transfer lokal.

Build dengan `SITE_URL=https://threelayer.example` menghasilkan 24 halaman. Canonical, hreflang ID/EN, x-default, metadata teks dan gambar JPEG diperiksa pada seluruh halaman. Pratinjau memakai sampul proyek jika tersedia dan potret Hero sebagai cadangan. Domain produksi perlu diatur pada build rilis.

## M6.6 · Audit akhir lokal

Build produksi lokal dengan domain uji menghasilkan 24 halaman. Chromium memuat semuanya pada 320 × 720, 390 × 844, 640 × 406, 844 × 390 dan 1440 × 900 px. Total 120 kombinasi lulus tanpa luapan horizontal halaman, kesalahan JavaScript atau kegagalan permintaan lokal yang tertangkap. Pemeriksaan HTML memverifikasi 1.390 referensi internal, termasuk berkas gambar responsif dan tujuan fragmen. Canonical, hreflang dan gambar berbagi lulus pada kedua bahasa.

- Pilihan jalur dari Beranda, salin email, unduhan CV, menu dengan Escape, dan tujuan kembali dari detail diuji pada kedua bahasa.
- Tujuh kartu video di arsip diuji di 390 dan 1440 px melalui alur detail, pergantian bahasa, dan kembali ke kartu serta filter asal. Legaltag, E-Monev dan E-Sakip berhasil diputar di Chromium lokal.
- Filter arsip, riwayat Back dan Forward, tautan lompat Desain, tombol panah di dialog Foto dan pemulihan fokus dengan Escape lulus. Navigasi keyboard dari menu cadangan ke detail dan kembali juga lulus tanpa JavaScript.
- Animasi judul, putar ulang setelah menggulir balik, penyelesaian saat fokus, dan pengurangan gerak diuji pada kedua bahasa.

Untuk rilis, isi `SITE_URL` dengan domain publik. Pengukuran di hosting produksi, perangkat fisik, pembaca layar, dan pemutaran YouTube masih terbuka.
