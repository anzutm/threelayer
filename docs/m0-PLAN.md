# Rencana portofolio Fajar Adillah

Fondasi, beranda, dan detail karya statis sudah tersedia dalam Bahasa Indonesia dan Inggris. Profil, pengalaman, aktivitas, kontak, dan data karya berasal dari CV. Pratinjau media menunggu aset asli. Tampilan mengikuti [DESIGN.md](../DESIGN.md).

## Tujuan

Pengunjung bisa mengenali Fajar, memahami bidang Design, Video, dan Code, membuka detail proyek, dan menemukan informasi kontak. Versi Indonesia tersedia di `/` dan versi Inggris di `/en/`. Pemilih ID/EN tersedia di navbar dan di halaman detail.

## Susunan beranda saat ini

1. Navbar kotak selebar layar memuat tautan navigasi dan pilihan bahasa. Hero memuat nama, peran, unduhan CV publik, dan grafis ThreeLayer.
2. Tentang memperkenalkan profil dan pendidikan Fajar.
3. Karya pilihan menampilkan Design, Video, dan Code. Kartu memuat deskripsi, tautan detail, serta chip bila software terkonfirmasi.
4. Pengalaman menampilkan periode, perusahaan, peran, dan kontribusi. Aktivitas menampilkan organisasi serta penghargaan.
5. Tools menampilkan lima software dari CV. Kontak berada di tengah pada latar oranye, dengan email dan LinkedIn. Footer menyediakan tautan kembali ke atas.

## Karya dan aset

- Data karya ada di `src/data/works.ts`. Detail statis tersedia di `/works/[slug]/` dan `/en/works/[slug]/`. Teks antarmuka terpusat di `src/data/i18n.ts`.
- Pratinjau memakai placeholder solid dengan rasio 2:3 untuk poster, 16:9 untuk video, dan 16:10 untuk tangkapan layar.
- Saat materi tersedia, simpan gambar di `src/assets/works/{design,video,code}/` dan tampilkan dengan `<Image />`. Simpan cuplikan di `public/videos/` dengan ukuran maksimal 25 MB per file.
- Beri label `fan art / personal project` pada karya berkarakter anime. AniBase hanya tampil sebagai tangkapan layar antarmuka.

## CV publik

Hero ID dan EN mengunduh PDF yang sama dari `/documents/fajar-adillah-cv.pdf`. PDF berbahasa Indonesia, dengan lokasi sebatas Makassar, Sulawesi Selatan.

## Tahapan

| Tahap | Status |
| --- | --- |
| 1. Fondasi | Astro, Tailwind CSS, token desain, dan font lokal sudah dipakai. |
| 2. Navbar dan Hero | Tata letak sudah diterapkan. Komposisi terbaru mengikuti [panduan desain](../DESIGN.md). |
| 3. Tentang, Karya, dan Kontak | Tata letak dan halaman detail tersedia. Profil dan kontak publik sudah terisi. Tambahkan aset media dan metadata proyek yang terkonfirmasi saat tersedia. |
| 4. Pengalaman, Aktivitas, dan Tools | Ketiga bagian sudah terisi dari CV. |
| 5. Animasi | CSS menangani gerak masuk dan gulir halus. Preferensi pengurangan gerak mengaktifkan tampilan statis. |
| 6. Uji dan terbitkan | Untuk Cloudflare Pages, gunakan Node 22.23.4 atau lebih baru, perintah `npm run build`, dan direktori keluaran `dist`. Uji perangkat fisik dan publikasi masih menunggu. |
