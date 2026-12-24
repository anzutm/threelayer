# Revisi M1 · Noir Ember

Dokumen ini mencatat perilaku yang bermula di M1 dan masih digunakan di halaman karier serta detail karya. Beranda lama menjadi dasar jalur Multimedia. Beranda saat ini menyediakan pilihan Multimedia Designer atau Code. [Panduan visual](../DESIGN.md) memuat token, sedangkan [rencana proyek](m0-PLAN.md) memuat inventaris dan pekerjaan berikutnya.

## Navigasi dan Hero

- Tautan lewati navigasi berasal dari Layout dan menuju `#main` di semua halaman. Logo navbar menuju beranda sesuai bahasa. Di Multimedia, tautan utama menuju `#about`, `#karya`, `#pengalaman` dan `#contact`.
- [Navbar](../src/components/Navbar.astro) mengukur tinggi aktual untuk offset gulir. Menu berpindah ke baris kedua di bawah 58rem. Pada tinggi layar maksimal 28rem, navbar ikut bergulir.
- [Multimedia](../src/pages/multimedia.astro) memperbarui `aria-current` pada navbar dan menyorot angka serta tanda plus divider bagian aktif. [Pemilih bahasa](../src/components/LanguageSwitch.astro) mempertahankan jalur proyek.
- [Hero](../src/components/Hero.astro) menampilkan label profesi, nama lengkap dan deskripsi di samping ilustrasi meja kerja piksel pada desktop. Tindakannya adalah Lihat karya / View work, Unduh CV / Download CV, dan Email.
- Navbar kedua jalur menampilkan logo, tautan pindah jalur, dan pemilih bahasa. Navbar Code menyediakan tautan kontak.
- Ilustrasi tiga lembar graphite tampil pada studi beranda A/B di mode pengembangan melalui [StudySheets](../src/components/StudySheets.astro). [ParticleSilk](../src/components/ParticleSilk.astro) menampilkan gelombang piksel di beranda utama dan penutup Multimedia. [Catatan M3](m3-PLAN.md) menjelaskan palet dan varian statis. Kanvas berhenti di luar layar dan SVG gelombang tampil saat pengurangan gerak aktif.

## Profil dan galeri

[Tentang](../src/components/About.astro) menempatkan judul di kiri dan bio, pendidikan, fokus serta akses kontak di kanan pada desktop. Baris lokasi berada di Hero.

Setiap [kartu](../src/components/WorkCard.astro) berisi satu tautan yang membungkus sampul, indeks, kategori, tahun, judul, peran dan software bila tersedia. Panah menandai bahwa kartu dapat dibuka. Fokus keyboard dan sorotan penunjuk memberi umpan balik visual.

[MediaPlaceholder](../src/components/MediaPlaceholder.astro) menampilkan [ilustrasi SVG](../src/components/ProjectCover.astro) pada bingkai 16:10. ProjectFrame meletakkan label sampul sementara di bawah bingkai dan menambahkan informasi format media di halaman detail. Halaman detail menyediakan deskripsi, tahun, peran, software bila tersedia, pilihan bahasa dan tautan kembali ke bagian karya di jalur asal.

## Riwayat dan kontak

- [Pengalaman](../src/components/Experience.astro) memakai linimasa dengan robot dekoratif yang mengikuti guliran. Setiap pekerjaan memiliki ringkasan dan elemen `details` untuk kontribusi tambahan.
- [Aktivitas](../src/components/Activities.astro) menempatkan organisasi dan penghargaan sebagai entri dalam linimasa yang sama.
- [Tools](../src/components/Tools.astro) mengelompokkan Adobe Premiere Pro, Adobe After Effects dan CapCut untuk video serta motion. Adobe Photoshop dan Figma berada di kelompok desain visual dan antarmuka.
- [Kontak](../src/components/Contact.astro) menyediakan email dan LinkedIn. Tombol salin muncul jika Clipboard API tersedia. Pesan berhasil atau gagal diumumkan melalui `role="status"` selama empat detik.
- Footer Multimedia memuat dua tautan, unduhan CV publik dan kembali ke Hero. Footer Code menampilkan logo, nama, tahun, dan tautan kembali ke atas.

## Catatan verifikasi historis M1

Build pada tahap M1 menghasilkan dua beranda dan sepuluh detail. Pemeriksaan tipografi Chromium mencakup 320, 390, 768, 1024 dan 1440 px untuk ID dan EN. Pemeriksaan warna berikutnya mencakup 390 dan 1440 px. Pada kedua lebar tersebut, deskripsi memakai `#B5BABA` dan metadata kartu memakai `#969696`.

Pada implementasi saat ini, uji pilihan jalur dan perpindahan bahasa, lalu periksa tabulasi dari tautan lewati navigasi hingga footer, unduhan PDF, perpindahan bahasa di detail, pembukaan kontribusi dan umpan balik salin email. Aktifkan pengurangan gerak untuk memastikan konten dapat dibaca tanpa animasi.
