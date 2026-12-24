# Rencana portofolio Fajar Adillah Darwis

Portofolio ini membantu calon klien dan perekrut mengenali bidang kerja Fajar, melihat hasil proyek, membaca pengalaman, lalu menghubungi Fajar atau mengunduh CV. Arahan visual mengikuti [Noir Ember](../DESIGN.md). [Catatan M1](m1-REVISI.md) merinci interaksi yang sudah tersedia.

## Halaman dan bahasa

Astro menghasilkan 16 halaman statis. Beranda `/` dan `/en/` menyediakan pilihan jalur. Multimedia tersedia di `/multimedia/` dan `/en/multimedia/`, sedangkan Code tersedia di `/code/` dan `/en/code/`. Setiap proyek memiliki rute `/works/{slug}/` dan `/en/works/{slug}/`. Pemilih bahasa mempertahankan jalur halaman. Kedua bahasa menyediakan PDF CV publik yang sama di Multimedia.

## Alur pengunjung

| Bagian | Informasi dan tindakan |
| --- | --- |
| Beranda | Kenali Fajar dan pilih Multimedia Designer atau Code. |
| Hero Multimedia | Kenali bidang kerja Fajar, buka Karya dari tombol atau monitor, unduh CV, atau buka email. |
| 01 Tentang | Baca bio, pendidikan, fokus dan tautan kolaborasi. |
| 02 Karya pilihan | Buka satu dari empat karya Multimedia. |
| 03 Pengalaman | Baca pengalaman agensi, buka rincian kontribusi, dan lihat peran HIMATIK PNUP serta penghargaan 2024 pada linimasa yang sama. |
| 04 Perangkat kerja | Telusuri perangkat lunak video, motion, desain visual, dan antarmuka. |
| 05 Kontak | Buka email atau LinkedIn, salin alamat email bila tersedia, lalu akses CV dan tautan kembali ke atas. |
| Code | Buka detail Website HIMATIK PNUP dan baca peran koordinasi Fajar. |
| Kontak Code | Hubungi Fajar lewat email atau LinkedIn. Footer menyediakan tautan beranda dan kembali ke atas. |

## Inventaris proyek

Empat karya pertama mengikuti urutan [Multimedia](../src/pages/multimedia.astro). HIMATIK tampil di [Code](../src/pages/code.astro). Rasio kartu menentukan bingkai galeri. Rasio sumber berasal dari [data karya](../src/data/works.ts) dan dicantumkan di bawah sampul sementara di halaman detail.

| Karya | Slug | Tahun | Kartu | Sumber |
| --- | --- | --- | --- | --- |
| Aset Visual Web & Aplikasi | `contoh-design` | 2024–2025 | 16:10 | 2:3 |
| Legaltag App Motion | `contoh-video` | 2025 | 16:10 | 16:9 |
| Smartick | `smartick` | 2023 | 16:10 | 16:9 |
| Afila Media Karya Company Profile | `afila-company-profile` | 2024 | 16:10 | 16:9 |
| Website HIMATIK PNUP | `contoh-code` | 2024–2025 | 16:10 | 16:10 |

## Tahapan dan pekerjaan tersisa

1. **Fondasi tersedia.** Astro, Tailwind dan empat keluarga font mendukung dua bahasa.
2. **Navbar dan Hero tersedia.** Pilihan jalur dan navigasi responsif tersedia. Hero Multimedia menyediakan tiga tindakan dan monitor interaktif. Studi ilustrasi tiga lapisan graphite tersedia melalui rute pengembangan.
3. **Tentang, Karya dan Kontak tersedia.** Prioritas berikutnya adalah mengganti sampul sementara dengan aset asli. Periksa izin publikasi, teks alternatif, pemotongan gambar dan status media untuk tiap proyek di kedua bahasa.
4. **Pengalaman, Aktivitas dan Tools tersedia.** Perbarui [data profil](../src/data/profile.ts) saat ada informasi baru yang terkonfirmasi.
5. **Gerak dasar tersedia.** Divider menandai bagian aktif. Animasi lokal dan pengurangan gerak ditangani oleh CSS dan JavaScript browser.
6. **Uji dan terbitkan.** Lanjutkan pengujian perangkat fisik, pembaca layar, pembesaran 200% serta performa. Untuk Cloudflare Pages, gunakan Node.js ≥22.23.4, perintah `npm run build` dan keluaran `dist/`. Publikasi masih menunggu.

Saat menambah karya, perbarui data kedua bahasa, periksa daftar yang dikembalikan `getAllWorks()`, lalu atur penempatannya di galeri. Kategori dan indeks berasal dari data karya. Periksa pemasangan kartu di jalur terkait dan rasio bingkai yang dipakai komponen.
