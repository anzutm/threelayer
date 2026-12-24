# Rencana portofolio Fajar Adillah Darwis

Portofolio ini membantu calon klien dan perekrut mengenali bidang kerja Fajar, melihat hasil proyek, membaca pengalaman, lalu menghubungi Fajar atau mengunduh CV. [Panduan visual](../DESIGN.md) membedakan tema dasar Noir Ember dan halaman Multimedia Swiss Editorial. [Catatan M1](m1-REVISI.md) merinci interaksi yang sudah tersedia.

## Halaman dan bahasa

Astro menghasilkan 16 halaman statis. Beranda `/` dan `/en/` menyediakan pilihan jalur. Multimedia tersedia di `/multimedia/` dan `/en/multimedia/`, sedangkan Code tersedia di `/code/` dan `/en/code/`. Setiap proyek memiliki rute `/works/{slug}/` dan `/en/works/{slug}/`. Pemilih bahasa mempertahankan jalur halaman. Kedua bahasa menyediakan PDF CV publik yang sama di Multimedia.

## Alur pengunjung

| Bagian | Informasi dan tindakan |
| --- | --- |
| Beranda | Kenali Fajar dan pilih Multimedia Designer atau Code. |
| Hero Multimedia | Kenali bidang kerja Fajar, buka Karya dari tautan atau potret, unduh CV, atau buka email. |
| 01 Tentang | Lihat potret Fajar, baca bio, pendidikan, fokus dan tautan kolaborasi. |
| 02 Karya pilihan | Buka satu dari empat karya Multimedia. |
| 03 Pengalaman | Baca pengalaman agensi, buka rincian kontribusi, dan lihat peran HIMATIK PNUP serta penghargaan 2024 pada linimasa yang sama. |
| 04 Perangkat kerja | Telusuri perangkat lunak video, motion, desain visual, dan antarmuka. |
| 05 Kontak | Buka email atau LinkedIn, salin alamat email bila tersedia, lalu akses CV dan tautan kembali ke atas. |
| Code | Buka detail Website HIMATIK PNUP dan baca peran koordinasi Fajar. |
| Kontak Code | Hubungi Fajar lewat email atau LinkedIn. Footer menyediakan tautan beranda dan kembali ke atas. |

## Inventaris proyek

Empat karya pertama mengikuti urutan [Multimedia](../src/pages/multimedia.astro). HIMATIK tampil di [Code](../src/pages/code.astro). Kolom kartu menjelaskan visual yang tampil di galeri. Kolom sumber mencatat rasio proyek di [data karya](../src/data/works.ts).

| Karya | Slug | Tahun | Kartu | Sumber |
| --- | --- | --- | --- | --- |
| Aset Visual Web & Aplikasi | `contoh-design` | 2024–2025 | Poster media sosial Afila 4:5, karya terkait | 2:3 |
| Legaltag App Motion | `contoh-video` | 2025 | Frame Legaltag 16:9 | 16:9 |
| Smartick | `smartick` | 2023 | [Smartick](https://youtu.be/gIXTi7bg1xs), sampul lokal | 16:9 |
| Afila Media Karya Company Profile | `afila-company-profile` | 2024 | [Profil Afila](https://youtu.be/NBtu-0s3R_s), sampul lokal | 16:9 |
| Website HIMATIK PNUP | `contoh-code` | 2024–2025 | Sampul sementara 16:10 | 16:10 |

## Tahapan dan pekerjaan tersisa

1. **Fondasi tersedia.** Astro, Tailwind dan lima keluarga font mendukung dua bahasa.
2. **Navbar dan Hero tersedia.** Pilihan jalur dan navigasi responsif tersedia. Hero Multimedia menyediakan tiga tindakan dan potret yang membuka Karya. Studi ilustrasi tiga lapisan graphite tersedia melalui rute pengembangan.
3. **Tentang, Karya dan Kontak tersedia.** Media yang masih diperlukan meliputi desain antarmuka asli dan tangkapan layar HIMATIK. Periksa izin publikasi, teks alternatif, pemotongan gambar dan status media untuk tiap proyek di kedua bahasa.
4. **Pengalaman, Aktivitas dan Tools tersedia.** Perbarui [data profil](../src/data/profile.ts) saat ada informasi baru yang terkonfirmasi.
5. **Gerak dasar tersedia.** Divider menandai bagian aktif. Animasi lokal dan pengurangan gerak ditangani oleh CSS dan JavaScript browser.
6. **Uji dan terbitkan.** Lanjutkan pengujian perangkat fisik, pembaca layar, pembesaran 200% serta performa. Untuk Cloudflare Pages, gunakan Node.js ≥22.23.4, perintah `npm run build` dan keluaran `dist/`. Publikasi masih menunggu.

## Memperbarui karya

`getWorks(lang)` mengembalikan daftar `multimedia` sesuai urutan tampil dan satu objek `code`. [Halaman Multimedia](../src/pages/multimedia.astro) mengirim setiap entri ke [WorkCard](../src/components/WorkCard.astro). `id` menentukan target galeri dan posisi CSS, `index` menentukan angka yang tampil, sedangkan `slug` menentukan alamat publik. Jaga ketiganya tetap konsisten.

`getAllWorks(lang)` menggabungkan kedua jalur untuk pembuatan detail. Saat menambah karya, periksa terjemahan, keunikan slug, rasio, sampul, teks alternatif, posisi grid dan tujuan kembali. Satu slug tambahan menghasilkan dua halaman detail.
