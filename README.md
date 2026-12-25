# ThreeLayer

Portofolio Fajar Adillah Darwis, Multimedia Designer berbasis di Indonesia. Situs statis ini menampilkan karya desain visual, motion graphics, produksi video, dan web dalam bahasa Indonesia dan Inggris. ThreeLayer menggunakan Astro 7 dan Tailwind CSS v4 melalui Vite. Beranda, Multimedia, Code, dan detail karya memakai kisi serta tipografi Swiss Editorial di atas fondasi Noir Ember. Multimedia menampilkan potret sinematik. Nama dan judul muncul huruf demi huruf dengan sapuan jingga dan ambar. Paragraf naik perlahan sebagai satu blok. Pengurangan gerak menampilkan teks langsung.

![Beranda ThreeLayer pada desktop dan ponsel dengan pilihan Multimedia Designer dan Code](docs/screenshots/beranda.webp)

## Menjalankan secara lokal

Gunakan Node.js 22.23.4 atau lebih baru.

```sh
npm ci
npm run dev
```

Buka [localhost:4321](http://localhost:4321). Beranda Inggris (`/`) dan Indonesia (`/id/`) menampilkan nama, peran dan lokasi Fajar di atas dua tautan portofolio. Komposisi memakai tipografi serta aksen warna Multimedia. Di ponsel, kedua pilihan jalur berada lebih dekat ke informasi profil.

## Rute

| Halaman | English (default) | Indonesia |
| --- | --- | --- |
| Pilihan jalur | `/` | `/id/` |
| Multimedia Designer | `/multimedia/` | `/id/multimedia/` |
| Arsip karya | `/multimedia/archive/` | `/id/multimedia/archive/` |
| Code | `/code/` | `/id/code/` |
| Detail karya | `/works/{slug}/` | `/id/works/{slug}/` |

Cloudflare Pages mengalihkan URL Inggris lama dengan awalan `/en/` ke rute yang sama tanpa awalan melalui [aturan pengalihan](public/_redirects).

Astro membangun 24 halaman statis, termasuk delapan detail karya per bahasa, serta dua SVG gelombang untuk kompatibilitas rute. Studi beranda A/B di `/m25/a/`, `/m25/b/` dan padanan Inggris tersedia saat menjalankan server pengembangan.

## Interaksi dan aksesibilitas

Multimedia memakai grid editorial 12 kolom, Neue Montreal dan Space Grotesk. Di bawah 64rem, tanggal pengalaman tampil di atas nama perusahaan. Kartu video dengan data peran memakai label Peran atau Role. [Pemilih bahasa](docs/m6-PLAN.md) mengikuti bagian aktif di Multimedia dan Code, termasuk galeri Desain dan Fotografi. Menu layar penuh menyediakan tautan lima bagian, penanda bagian aktif dan akses Code. Escape menutup menu. Transisi sampul ke detail menggunakan View Transitions bila tersedia. Sapuan warna bergerak per huruf pada nama serta judul Tentang, Pengalaman, Karya dan Perangkat. Judul mulai bergerak saat masuk layar. Gerak teks dapat diputar ulang setelah teks keluar 32 px di bawah layar. Tautan bagian melewati animasi di sepanjang jalan agar tetap tersedia saat pengunjung kembali. Di Karya, deskripsi dan label Video muncul 280 ms setelah masing-masing masuk layar. Hanya gambar yang masuk layar bersama dalam satu baris yang muncul bergiliran dari kiri ke kanan. Gambar yang terlihat belakangan tidak menunggu kartu sebelumnya. Fokus keyboard langsung menampilkan kartu utuh. Tautan kembali dari detail Multimedia menuju kartu asal. Jika detail video dibuka dari arsip, filter Semua atau Video dan kartu asal tetap terpilih setelah berganti bahasa. Preferensi pengurangan gerak menonaktifkan efek ini. Robot dekoratif mengikuti linimasa Experience jika pengurangan gerak dinonaktifkan. Potret Hero menautkan Karya. Tentang memperlihatkan proses syuting, editing, dan motion graphics melalui [animasi SVG](src/components/AboutProcess.astro) yang bergerak sekali pada ikon sambil menjaga teks tetap terlihat. Foto pada Hero dan Tentang memakai ukuran responsif dari Astro. Kontak Multimedia dan Code memakai [ember.svg](src/assets/ember.svg) tanpa canvas atau robot. [Animasi Multimedia](src/components/multimediaMotion.ts) memakai IntersectionObserver untuk kemunculan elemen dan GSAP dengan ScrollTrigger untuk panorama serta latar. Lenis menghaluskan roda mouse pada perangkat berpenunjuk presisi. Guliran sentuh dan keyboard tetap mengikuti browser. [Catatan B5 dan B6](docs/IMPROVEMENT-BATCHES.md#hasil-b5--gerak-dan-performa) memuat hasil pengukuran historis sebelum perubahan fotografi.

Pada [M4.3](docs/m4-PLAN.md), digit tahun pengalaman bergulir sekali saat periode masuk layar. Teks periode tetap bisa disalin dari data profil. Pendar Ember menguat di 02 Pengalaman dan meredup saat memasuki 03 Karya pilihan. Pendar muncul lagi di galeri poster dan memudar saat memasuki fotografi. Tanpa JavaScript atau saat pengurangan gerak aktif, tanggal dan gelombang tampil statis.

## Media Multimedia

- Hero memakai `public/photos/fajar-adillah-darwis.jpg` dengan motion blur asli. Tentang memakai [PP .jpg](public/photos/PP%20.jpg) selebar kisi dengan rasio asli 3253 × 1347.
- Karya pilihan menampilkan enam video, empat poster dan 12 foto. Video tersusun dalam tiga kolom di desktop, dua di tablet dan satu di ponsel. Poster tampil dalam empat kolom di desktop, dua di tablet dan bisa digeser di ponsel. Fotografi memakai empat kolom di desktop, tiga di tablet dan dua di ponsel. Judul kategori menuju arsip terfilter. Di arsip, Desain dan Fotografi memakai tiga kolom di desktop dan dua di layar lebih sempit. Video memakai tiga kolom di desktop, dua di tablet dan satu di ponsel. Tautan lompat di arsip Desain memisahkan lima entri Desain & tata letak dari 17 entri Fan art. Pergantian bahasa mempertahankan filter dan tujuan lompat. Judul arsip memakai ukuran ringkas dan diketik sekali saat halaman dibuka, kecuali saat pengurangan gerak aktif. Tautan di kanan bawah kisi video dan poster membuka arsip dengan filter Video dan Desain masing-masing. Filter Semua di arsip menampilkan tiga cuplikan per kategori dengan tautan ke hasil lengkap. Sampul Legaltag memakai frame dari video pada detik 19,6. Video hanya diputar atas permintaan di halaman detail. Reels Afila menampilkan dua sampul berdampingan sambil menunggu tautan Instagram. Keenam sampul video memakai bingkai 16:9 dengan judul dan deskripsi sejajar per baris. Motion Logo menggabungkan animasi E-Monev dan E-Sakip dalam satu kartu dan halaman detail.
- Smartick, profil perusahaan Afila, dan profil Jurusan TIK PNUP memakai sampul lokal, pemutar YouTube pada domain youtube-nocookie.com yang dimuat saat poster dipilih, serta tautan langsung. Pemutaran memerlukan akses internet. Daftar media dan rasio ada di [inventaris](docs/m0-PLAN.md).

## Build dan preview

```sh
npm run build
npm run preview
```

Astro menghasilkan berkas statis di `dist/`. Untuk Cloudflare Pages, gunakan `npm run build` sebagai perintah build dan `dist` sebagai direktori keluaran.

Atur variabel build `SITE_URL` ke URL dasar domain publik yang digunakan. Setiap halaman memiliki deskripsi dan metadata Open Graph dalam bahasanya. Dengan `SITE_URL`, Astro juga menghasilkan URL canonical, pasangan `hreflang` ID dan EN dengan Inggris sebagai `x-default`, serta URL gambar berbagi yang absolut. Sampul proyek dipakai jika tersedia. Potret Hero menjadi gambar cadangan. URL arsip memakai halaman dasarnya untuk semua filter.

## Verifikasi

`package.json` menyediakan perintah dev, build, preview, dan Astro CLI. Belum ada skrip tes otomatis di repositori. Setelah build, buka alamat yang dicetak oleh preview dan ikuti [alur pemeriksaan](docs/m1-REVISI.md#pemeriksaan-versi-aktif). Periksa juga tampilan dengan gerak dikurangi serta tautan detail pada kedua bahasa.

## Struktur proyek

- [Work Archive A1–A7](docs/WORK-ARCHIVE.md) mendokumentasikan katalog lokal ID/EN di [archive.ts](src/data/archive.ts). Buka arsip melalui menu Multimedia atau tautan Lihat semua karya di akhir Karya pilihan. Desain tampil dalam grid asimetris. Video dapat diputar dari galeri arsip dan foto dapat dijelajahi dalam lightbox layar penuh. Filter kategori tetap aktif saat berganti bahasa. Tanpa JavaScript, menu arsip tampil dalam alur halaman di atas tautan Karya pilihan.

- [`src/data/`](src/data/) memuat terjemahan, profil, dan data karya.
- [`src/pages/`](src/pages/) memuat rute pilihan jalur, halaman karier, dan detail karya untuk kedua bahasa.
- [`src/components/`](src/components/) memuat komponen yang dipakai bersama.
- [`src/styles/global.css`](src/styles/global.css) dan [`colors.css`](src/styles/colors.css) memuat fondasi bersama. [`multimedia.css`](src/styles/multimedia.css) membatasi gaya editorial pada halaman Multimedia.
- [`DESIGN.md`](DESIGN.md) memetakan tema dasar, grid 12 kolom, tipografi, fotografi, breakpoint, dan gerak ke komponen sumber.
- [`docs/m0-PLAN.md`](docs/m0-PLAN.md) mencatat inventaris karya dan tahapan pengembangan. [Catatan M2](docs/m2-PLAN.md) menyimpan riwayat studi visual dan pemeriksaan lokal. [Catatan M3](docs/m3-PLAN.md) menjelaskan gelombang piksel beranda lama, latar kontak, interaksi, serta hasil uji historis.

## Hak cipta

Hak cipta ThreeLayer dilindungi. Ketentuan penggunaan dan cakupannya tercantum dalam [LICENSE](LICENSE).
