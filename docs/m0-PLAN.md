# Rencana portofolio Fajar Adillah

Status: revisi rancangan ulang beranda, menunggu persetujuan.
Tampilan mengikuti DESIGN.md versi alpha-4.

## Tujuan

Pengunjung bisa mengenali Fajar, memahami tiga bidang karyanya (Design, Video, Code), membuka detail proyek, dan menemukan kontak dalam satu alur. Bahasa utama situs adalah Indonesia.

## Acuan utama

[Situs referensi](https://zul-redesign.vercel.app/) menjadi acuan ritme editorial gelap, pembagian ruang teks dan visual, pola eyebrow bernomor, serta galeri yang mengutamakan media. Nama, teks, logo, dan aset visual dari situs tersebut tidak disalin. Yang diambil adalah pola susunan dan komposisi.

## Susunan beranda

| Bagian | Isi dan tindakan |
| --- | --- |
| Navbar | Nama Fajar menuju Hero, tautan Tentang, Karya, Pengalaman, dan tombol Kontak. Menempel di atas dengan latar hitam solid dan garis bawah tipis. |
| Hero | Eyebrow "Design, Video, Code", nama Fajar Adillah, peran, satu pengantar, tombol Lihat karya dan Hubungi. Di kanan tiga kartu bertumpuk yang sedikit miring. Di bawah ada strip indeks bidang: Design, Video, Code. |
| Tentang | Eyebrow "01 / Tentang", judul di kiri, pengantar di kanan, lalu daftar software atau tools. Data yang belum ada memakai `[ISI: ...]`. |
| Karya pilihan | Eyebrow "02 / Karya". Design sebagai panel utama, Video dan Code di sampingnya pada desktop. Setiap kartu berisi preview, judul, peran, tools, dan tautan ke detail. |
| Pengalaman | Eyebrow "03 / Pengalaman". Timeline dengan tanggal di kiri dan peran serta perusahaan di kanan. Accordion "Project & kontribusi" bila ada. Semua isi memakai `[ISI: ...]` sampai materi diberikan. |
| Aktivitas | Eyebrow "04 / Aktivitas". Grid kartu tipis untuk komunitas, mentoring, atau kegiatan lain. Placeholder sampai materi diberikan. |
| Teknologi | Eyebrow "05 / Teknologi". Judul di kiri, grid chip tools di kanan. |
| Kontak | Eyebrow "06 / Kontak". Blok kuning di dalam kontainer. Judul besar, pengantar untuk proyek dan kolaborasi, email besar bila alamat tersedia, dan tautan sosial kecil di bawahnya. |
| Footer | Nama Fajar, keterangan kecil, dan tautan kembali ke atas. |

## Karya dan aset

- Data karya berpusat di `src/data/works.ts`. Detail tersedia di `/works/[slug]/` dengan judul, tahun, peran, tools, dan media. Latar, proses, hasil, dan karya berikutnya diisi saat materi siap.
- Gunakan placeholder yang jelas selama aset belum tersedia. Preview mengikuti rasio media: 2:3 untuk poster, 16:9 untuk video, 16:10 untuk tangkapan layar aplikasi.
- Simpan gambar di `src/assets/works/{design,video,code}/` dan tampilkan dengan `<Image />`. Simpan cuplikan di `public/videos/`, maksimal 25 MB per file.
- Beri label `fan art / personal project` pada karya berkarakter anime. AniBase hanya tampil sebagai tangkapan layar antarmuka.
- Isi pengalaman, klien, tanggal, dan kontak hanya berdasarkan materi dari Fajar.

## Tahapan

Setiap tahap dikerjakan terpisah dan menunggu persetujuan sebelum tahap berikutnya (sesuai AGENTS.md).

1. **Tahap 1, dokumen dan fondasi.** Sinkronkan token Tailwind dan pembagian font dengan DESIGN.md.
2. **Tahap 2, Navbar, Hero, dan indeks bidang.** Gunakan tiga kartu bertumpuk di Hero, strip indeks bidang, jangkar Pengalaman sementara, serta eyebrow 01, 02, dan 06 di section yang tersedia. Tinjau di HP dan desktop. Jalankan `npm run build` sekali di akhir batch.
3. **Tahap 3, Tentang, Karya, dan Kontak.** Lengkapi komposisi section dan kartu karya dengan preview besar. Ganti placeholder dengan karya asli bila sudah tersedia.
4. **Tahap 4, Pengalaman, Aktivitas, dan Teknologi.** Tambahkan section baru sebagai placeholder, lalu isi setelah materi diberikan.
5. **Tahap 5, animasi.** Evaluasi GSAP dan Lenis setelah konten dan layout disetujui. Sediakan versi statis yang setara saat preferensi gerak dikurangi.
6. **Tahap 6, uji dan terbitkan.** Uji di perangkat fisik dan siapkan penerbitan ke Cloudflare.

## Hal yang perlu diputuskan sebelum Tahap 2

- Kuning lemon dominan atau hanya aksen (draf DESIGN.md memakai aksen).
- Apakah Pengalaman dan Aktivitas ikut masuk sekarang atau menunggu materi.

Astro dan Tailwind CSS menangani versi statis. GSAP dan Lenis dipertimbangkan pada Tahap 5.
