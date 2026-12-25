# Rencana portofolio Fajar Adillah Darwis

Portofolio ini membantu calon klien dan perekrut mengenali bidang kerja Fajar, melihat hasil proyek, membaca pengalaman, lalu menghubungi Fajar atau mengunduh CV. [Panduan visual](../DESIGN.md) mendokumentasikan fondasi Noir Ember dan sistem halaman Swiss Editorial. [Catatan M1](m1-REVISI.md) merinci interaksi yang sudah tersedia.

## Halaman dan bahasa

Astro menghasilkan 24 halaman statis. Inggris adalah bahasa default dan Indonesia memakai awalan `/id/`. Beranda `/` dan `/id/` menyediakan pilihan jalur. Multimedia tersedia di `/multimedia/` dan `/id/multimedia/`, sedangkan Code tersedia di `/code/` dan `/id/code/`. Setiap proyek memiliki rute `/works/{slug}/` dan `/id/works/{slug}/`. Pemilih bahasa mempertahankan jalur halaman. Kedua bahasa menyediakan PDF CV publik yang sama di Multimedia.

## Alur pengunjung

| Bagian | Informasi dan tindakan |
| --- | --- |
| Beranda | [M6.1](m6-PLAN.md) memperkenalkan Fajar Adillah Darwis dan pilihan Multimedia Designer atau Code. |
| Hero Multimedia | Kenali bidang kerja Fajar, buka Karya dari tautan atau potret, unduh CV, atau buka email. |
| 01 Tentang | Ikuti proses kerja dari syuting hingga motion graphics, lalu lihat potret, bio, pendidikan, fokus dan tautan kolaborasi. |
| 02 Pengalaman | Baca pengalaman di Afila Media Karya dan Sangmata Creative serta buka rincian kontribusi. |
| 03 Karya pilihan | Lihat enam karya video, empat poster dan 12 foto. Buka arsip per kategori, seluruh arsip, atau salah satu dari enam detail video. |
| 04 Perangkat kerja | Telusuri perangkat lunak video, motion, desain visual, dan antarmuka. |
| 05 Kontak | Buka email atau LinkedIn, salin alamat email bila tersedia, lalu akses CV dan tautan kembali ke atas. |
| Code | Lihat sampul dan peran koordinasi Fajar dalam kisi editorial, lalu buka detail Website HIMATIK PNUP. |
| Kontak Code | Hubungi Fajar lewat email atau LinkedIn. Footer menyediakan tautan beranda dan kembali ke atas. |

## Inventaris proyek

Enam video dirujuk dari [Multimedia](../src/pages/multimedia.astro). HIMATIK tampil di [Code](../src/pages/code.astro). Kolom kartu menjelaskan media proyek. Tautan di bawah empat poster membuka arsip Desain. Slug detail desain tetap tersedia untuk tautan lama. Kolom sumber mencatat rasio proyek di [data karya](../src/data/works.ts).

| Karya | Slug | Tahun | Kartu | Sumber |
| --- | --- | --- | --- | --- |
| Aset Visual Web & Aplikasi | `contoh-design` | 2024–2025 | Poster media sosial Afila 4:5, karya terkait | 2:3 |
| Legaltag App Motion | `contoh-video` | 2025 | Frame Legaltag 16:9 | 16:9 |
| Smartick | `smartick` | 2023 | [Smartick](https://youtu.be/gIXTi7bg1xs), sampul lokal | 16:9 |
| Afila Media Karya Company Profile | `afila-company-profile` | 2024 | [Profil Afila](https://youtu.be/NBtu-0s3R_s), sampul lokal | 16:9 |
| Video Profil Jurusan TIK PNUP | `profil-tik-pnup` | — | [YouTube](https://youtu.be/z-MlPbdlwq8), sampul lokal | 16:9 |
| Afila Media Karya Reels | `afila-reels` | — | Sampul lokal, tautan Instagram menyusul | — |
| Motion Logo | `motion-logo` | — | Dua video lokal untuk E-Monev dan E-Sakip | 16:9 masing-masing |
| Website HIMATIK PNUP | `contoh-code` | 2024–2025 | Sampul sementara 16:10 | 16:10 |

## Tahapan dan pekerjaan tersisa

Metadata ID dan EN sudah tersedia. Tetapkan domain publik melalui `SITE_URL` saat build rilis untuk menghasilkan canonical, pasangan bahasa, dan URL gambar berbagi. Tangkapan layar HIMATIK dan tautan Reels Afila masih menunggu sumber yang dikonfirmasi pemilik.

1. **Fondasi tersedia.** Astro, Tailwind dan lima keluarga font mendukung dua bahasa.
2. **Navbar dan Hero tersedia.** Pilihan jalur dan navigasi responsif tersedia. Hero Multimedia menyediakan tiga tindakan dan potret yang membuka Karya. Beranda memakai tipografi dan kisi editorial dari Multimedia untuk membuka dua pilihan jalur. Studi A/B tetap tersedia melalui rute pengembangan.
3. **Tentang, Karya dan Kontak tersedia.** Media yang masih diperlukan meliputi desain antarmuka asli dan tangkapan layar HIMATIK. Periksa izin publikasi, teks alternatif, pemotongan gambar dan status media untuk tiap proyek di kedua bahasa.
4. **Pengalaman dan Tools tersedia.** Perbarui [data profil](../src/data/profile.ts) saat ada informasi baru yang terkonfirmasi.
5. **Gerak dasar tersedia.** Divider menandai bagian aktif. Animasi lokal dan pengurangan gerak ditangani oleh CSS dan JavaScript browser. [Rencana M4](m4-PLAN.md) mencatat penerapan lokal sapuan warna per huruf dan urutan kemunculan karya untuk Multimedia ID dan EN. [Rencana M5](m5-PLAN.md) memprioritaskan waktu pemicu, navigasi dan ritme galeri berdasarkan audit M4.
6. **Uji dan terbitkan.** Lanjutkan pengujian perangkat fisik, pembaca layar, pembesaran 200% serta performa. Untuk Cloudflare Pages, gunakan Node.js ≥22.23.4, perintah `npm run build` dan keluaran `dist/`. Publikasi masih menunggu.

## Memperbarui karya

`getWorks(lang)` mengembalikan daftar `multimedia` sesuai urutan tampil dan satu objek `code`. [Halaman Multimedia](../src/pages/multimedia.astro) mengirim setiap entri ke [WorkCard](../src/components/WorkCard.astro). `id` menentukan target galeri dan posisi CSS, `index` menentukan angka yang tampil, sedangkan `slug` menentukan alamat publik. Jaga ketiganya tetap konsisten.

`getAllWorks(lang)` menggabungkan kedua jalur untuk pembuatan detail. Saat menambah karya, periksa terjemahan, keunikan slug, rasio, sampul, teks alternatif, posisi grid dan tujuan kembali. Satu slug tambahan menghasilkan dua halaman detail.

## Work Archive

[Inventaris A1](WORK-ARCHIVE.md) mencatat pengelompokan desain, video, dan fotografi untuk arsip Multimedia di `/multimedia/archive/` dan `/id/multimedia/archive/`. Katalog ini terpisah dari daftar detail publik.
