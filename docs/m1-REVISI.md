# Revisi M1 · Noir Ember

Dokumen ini mencatat perilaku yang bermula di M1 dan masih digunakan di halaman karier serta detail karya. Beranda lama menjadi dasar jalur Multimedia. Beranda saat ini menyediakan pilihan Multimedia Designer atau Code. [Panduan visual](../DESIGN.md) memuat token, sedangkan [rencana proyek](m0-PLAN.md) memuat inventaris dan pekerjaan berikutnya.

## Navigasi dan Hero

- Tautan lewati navigasi menuju `#main`. Logo navbar menuju beranda sesuai bahasa. Di Multimedia, tautan utama menuju `#about`, `#karya`, `#pengalaman` dan `#contact`.
- [Navbar](../src/components/Navbar.astro) mengukur tinggi aktual untuk offset gulir. Menu berpindah ke baris kedua di bawah 58rem. Pada tinggi layar maksimal 28rem, navbar ikut bergulir.
- [Multimedia](../src/pages/multimedia.astro) memperbarui `aria-current` pada tautan bagian aktif. [Pemilih bahasa](../src/components/LanguageSwitch.astro) mempertahankan jalur proyek.
- [Hero](../src/components/Hero.astro) menampilkan sapaan dua baris dan deskripsi profesi dalam susunan rata kiri. Tindakannya adalah Lihat karya / View work, Unduh CV / Download CV, dan Email.
- Navbar kedua jalur menampilkan logo, tautan pindah jalur, dan pemilih bahasa. Navbar Code menyediakan tautan kontak.
- Ilustrasi tiga lembar graphite tampil pada studi beranda A/B di mode pengembangan melalui [StudySheets](../src/components/StudySheets.astro). [ParticleSilk](../src/components/ParticleSilk.astro) menampilkan gelombang piksel di bawah tombol Hero Multimedia dan sebelum Tentang. Sejak [M3](m3-PLAN.md), logo muncul sebagai tiga celah pada pita. Kanvas berhenti di luar layar dan SVG gelombang tampil saat pengurangan gerak aktif.

## Profil dan galeri

[Tentang](../src/components/About.astro) memakai aksen miring “Berbasis di Indonesia.” atau “Based in Indonesia.” di bawah judul. Bio diikuti pendidikan, fokus dan akses langsung ke kontak.

Setiap [kartu](../src/components/WorkCard.astro) berisi satu tautan yang membungkus sampul, indeks, kategori, tahun, judul, peran dan software bila tersedia. Panah menandai bahwa kartu dapat dibuka. Fokus keyboard dan sorotan penunjuk memberi umpan balik visual.

[MediaPlaceholder](../src/components/MediaPlaceholder.astro) menampilkan [ilustrasi SVG](../src/components/ProjectCover.astro) dan status ketersediaan media. Label pada bingkai di bawah 20rem hanya menampilkan status. Halaman detail menyediakan deskripsi, tahun, peran, software bila tersedia, pilihan bahasa dan tautan kembali ke bagian karya di jalur asal.

## Riwayat dan kontak

- [Pengalaman](../src/components/Experience.astro) memakai tiga kolom mulai 62rem. Setiap pekerjaan memiliki ringkasan dan elemen `details` untuk kontribusi tambahan.
- [Aktivitas](../src/components/Activities.astro) menyandingkan organisasi dan penghargaan. Teks penghargaan memakai Neue Montreal Medium seukuran judul karya.
- [Tools](../src/components/Tools.astro) mengelompokkan Adobe Premiere Pro, Adobe After Effects dan CapCut untuk video serta motion. Adobe Photoshop dan Figma berada di kelompok desain visual dan antarmuka.
- [Kontak](../src/components/Contact.astro) menyediakan email dan LinkedIn. Tombol salin muncul jika Clipboard API tersedia. Pesan berhasil atau gagal diumumkan melalui `role="status"` selama empat detik.
- Footer Multimedia memuat tahun hak cipta, unduhan CV publik dan tautan kembali ke Hero.

## Catatan verifikasi historis M1

Build pada tahap M1 menghasilkan dua beranda dan sepuluh detail. Pemeriksaan tipografi Chromium mencakup 320, 390, 768, 1024 dan 1440 px untuk ID dan EN. Pemeriksaan warna berikutnya mencakup 390 dan 1440 px. Pada kedua lebar tersebut, deskripsi memakai `#B5BABA` dan metadata kartu memakai `#969696`.

Pada implementasi saat ini, uji pilihan jalur dan perpindahan bahasa, lalu periksa tabulasi dari tautan lewati navigasi hingga footer, unduhan PDF, perpindahan bahasa di detail, pembukaan kontribusi dan umpan balik salin email. Aktifkan pengurangan gerak untuk memastikan konten dapat dibaca tanpa animasi.
