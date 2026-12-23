# Rencana portofolio Fajar Adillah

Portofolio ini membantu calon klien dan perekrut mengenali bidang kerja Fajar, melihat hasil proyek, membaca pengalaman, lalu menghubungi Fajar atau mengunduh CV. Arahan visual mengikuti [Noir Ember](../DESIGN.md). [Catatan M1](m1-REVISI.md) merinci interaksi yang sudah tersedia.

## Halaman dan bahasa

Astro menghasilkan 12 halaman statis untuk lima proyek saat ini. Rute beranda adalah `/` dan `/en/`. Setiap proyek memiliki rute `/works/{slug}/` dan `/en/works/{slug}/`. Pemilih bahasa menggunakan jalur halaman yang sedang dibuka. Kedua bahasa menyediakan PDF CV publik berbahasa Indonesia.

## Alur beranda

| Bagian | Informasi dan tindakan |
| --- | --- |
| Navbar dan Hero | Kenali Fajar sebagai Multimedia Designer di Indonesia. Pilih bahasa, lihat karya atau unduh CV. |
| 01 Tentang | Baca bio, pendidikan di Politeknik Negeri Ujung Pandang, fokus dan tautan kolaborasi. |
| 02 Karya pilihan | Buka satu dari lima proyek lewat seluruh permukaan kartu. |
| 03 Pengalaman | Baca ringkasan kerja di Afila Media Karya dan Sangmata Creative. Buka rincian kontribusi tiap posisi. |
| 04 Aktivitas | Lihat peran di HIMATIK PNUP dan penghargaan video profil tahun 2024. |
| 05 Software dan tools | Telusuri perangkat untuk video, motion, desain visual dan antarmuka. |
| Kontak dan footer | Kirim atau salin alamat email, kunjungi LinkedIn, unduh CV atau kembali ke atas. |

## Inventaris proyek

Urutan berikut mengikuti [beranda](../src/pages/index.astro). Rasio kartu menentukan bingkai galeri. Rasio sumber berasal dari [data karya](../src/data/works.ts) dan dipakai di halaman detail.

| Karya | Slug | Tahun | Kartu | Sumber |
| --- | --- | --- | --- | --- |
| Aset Visual Web & Aplikasi | `contoh-design` | 2024–2025 | 4:5 | 2:3 |
| Legaltag App Motion | `contoh-video` | 2025 | 16:10 | 16:9 |
| Website HIMATIK PNUP | `contoh-code` | 2024–2025 | 16:10 | 16:10 |
| Smartick | `smartick` | 2023 | 16:10 | 16:9 |
| Afila Media Karya Company Profile | `afila-company-profile` | 2024 | 16:10 | 16:9 |

## Tahapan dan pekerjaan tersisa

1. **Fondasi tersedia.** Astro, Tailwind dan empat keluarga font mendukung dua bahasa.
2. **Navbar dan Hero tersedia.** Navigasi responsif, ilustrasi tiga lapisan graphite dan dua tombol Hero telah diterapkan.
3. **Tentang, Karya dan Kontak tersedia.** Prioritas berikutnya adalah mengganti sampul sementara dengan aset asli. Periksa izin publikasi, teks alternatif, pemotongan gambar dan status media untuk tiap proyek di kedua bahasa.
4. **Pengalaman, Aktivitas dan Tools tersedia.** Perbarui [data profil](../src/data/profile.ts) saat ada informasi baru yang terkonfirmasi.
5. **Gerak dasar tersedia.** Evaluasi kebutuhan GSAP dan Lenis jika ada interaksi baru yang memerlukannya.
6. **Uji dan terbitkan.** Lanjutkan pengujian perangkat fisik, pembaca layar, pembesaran 200% serta performa. Untuk Cloudflare Pages, gunakan Node.js ≥22.23.4, perintah `npm run build` dan keluaran `dist/`. Publikasi masih menunggu.

Saat menambah karya, perbarui data kedua bahasa, periksa daftar yang dikembalikan `getAllWorks()`, lalu atur penempatannya di galeri. Periksa juga [WorkCard](../src/components/WorkCard.astro) karena kategori dan indeks kartu ditentukan di komponen itu.
