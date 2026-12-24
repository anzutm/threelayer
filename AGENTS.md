# Panduan kerja ThreeLayer

ThreeLayer adalah portofolio statis Fajar Adillah Darwis, Multimedia Designer berbasis di Indonesia. Astro membangun halaman Indonesia dan Inggris dari komponen bersama. Tailwind CSS melalui Vite menyediakan tema dasar Noir Ember. Multimedia memakai sistem Swiss Editorial dengan CSS khusus halaman.

## Mulai bekerja

1. Baca [rencana dan tahapan](docs/m0-PLAN.md), [panduan visual](DESIGN.md), [catatan navigasi](docs/m1-REVISI.md), serta [keputusan M2](docs/m2-PLAN.md).
2. Tulis rencana singkat sebelum mengubah banyak file. Kerjakan satu tahap per batch lalu tunggu persetujuan sebelum tahap berikutnya.
3. Periksa perubahan lokal dan pertahankan pekerjaan pengguna. Sinkronkan README, panduan visual, dan status catatan tahap ketika perilaku produk berubah. Tanya sebelum menambah library. Jangan menjalankan `npm audit fix --force`.
4. Untuk perubahan token, sinkronkan [tema Tailwind](src/styles/global.css) dan [DESIGN.md](DESIGN.md) dalam batch yang sama.
5. Jalankan `npm run build` sekali di akhir batch implementasi. Commit dan push hanya atas permintaan pengguna.

## Menjalankan situs

Gunakan Node.js ≥22.23.4 sesuai [package.json](package.json). Jalankan `npm ci` untuk instalasi bersih dengan lockfile. Gunakan `npm run dev` untuk pengembangan di http://localhost:4321. Jika Astro sudah berjalan, gunakan URL yang ditampilkan. Periksa hasil produksi dengan `npm run preview` setelah build. Target penerbitan adalah Cloudflare Pages dengan direktori keluaran `dist/`.

## Lokasi perubahan

| Kebutuhan | Sumber |
| --- | --- |
| Pilihan jalur | [Beranda](src/pages/index.astro) dan [rute EN](src/pages/en/index.astro) |
| Urutan bagian dan penanda bagian aktif | [Multimedia](src/pages/multimedia.astro) dan [rute EN](src/pages/en/multimedia.astro) |
| Kisi, warna dan tipografi Multimedia | [multimedia.css](src/styles/multimedia.css), [judul bagian](src/components/SectionHeading.astro) dan [menu](src/components/MultimediaNav.astro) |
| Palet dasar dan gelombang | [colors.css](src/styles/colors.css) dan [silkGrid.ts](src/components/silkGrid.ts) |
| Galeri dan transisi Multimedia | [WorkCard](src/components/WorkCard.astro), [ProjectFrame](src/components/ProjectFrame.astro) dan [WorkTransition](src/components/WorkTransition.astro) |
| Proyek web dan kontak jalur Code | [Code](src/pages/code.astro) dan [rute EN](src/pages/en/code.astro) |
| Bahasa, label tombol, judul dan bio | [i18n.ts](src/data/i18n.ts) |
| Pendidikan, pengalaman, aktivitas, kelompok software, CV dan kontak | [profile.ts](src/data/profile.ts) |
| Urutan galeri, media, deskripsi, tahun, peran, rasio dan slug proyek | [works.ts](src/data/works.ts) |
| Detail statis per bahasa | [Template ID](src/pages/works/%5Bslug%5D.astro) dan [template EN](src/pages/en/works/%5Bslug%5D.astro) |
| Kerangka halaman dan gaya | [Layout](src/layouts/Layout.astro), [komponen](src/components/) dan [CSS global](src/styles/global.css) |

## Konten dan privasi

- Tampilkan nama **Fajar Adillah Darwis** tanpa nama panggilan. Gunakan data yang dikonfirmasi pemilik. Tandai informasi yang belum tersedia dengan `[ISI: ...]`. Jangan mengarang pengalaman, klien, angka atau testimoni.
- Perbarui ID dan EN bersama. Pertahankan slug yang sudah digunakan tautan publik.
- Hero dan footer Multimedia menggunakan [CV publik](public/documents/fajar-adillah-cv.pdf) yang sama. Simpan nomor HP dan alamat lengkap hanya di CV pribadi.
- Pertahankan [potret Hero](public/photos/fajar-adillah-darwis.jpg) dan motion blur aslinya. Foto Tentang memakai [PP .jpg](public/photos/PP%20.jpg), termasuk spasi sebelum ekstensi. Penutup kedua jalur memakai [ember.svg](src/assets/ember.svg).
- Simpan gambar karya di `src/assets/works/{design,video,code}/` dan tampilkan dengan `<Image />` dari Astro. Batas cuplikan di `public/videos/` adalah 25 MB per file.
- Beri label `fan art / personal project` pada karya berkarakter anime. Tampilkan AniBase hanya melalui tangkapan layar antarmuka.
- Gunakan zul-redesign.vercel.app sebatas acuan susunan dan ritme. Jangan menyalin nama, teks, logo atau aset visualnya.

## Pemeriksaan frontend

Periksa navigasi keyboard, pilihan jalur, perpindahan ID/EN, tautan seluruh kartu dan tujuan kembali dari detail, unduhan CV Multimedia, rincian pekerjaan, serta salin email di kedua jalur. Uji layar sempit dan desktop, terutama offset navbar, pemenggalan judul dan preferensi pengurangan gerak. CSS dan JavaScript bawaan browser menangani interaksi.
