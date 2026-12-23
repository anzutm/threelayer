# Revisi M1 · Noir Ember

Dokumen ini mencatat perilaku beranda dan halaman detail. [Panduan visual](../DESIGN.md) memuat token, sedangkan [rencana proyek](m0-PLAN.md) memuat inventaris dan pekerjaan berikutnya.

## Navigasi dan Hero

- Tautan lewati navigasi menuju `#main`. Monogram FA menuju `#hero`. Tautan utama menuju `#about`, `#karya`, `#pengalaman` dan `#contact`.
- [Navbar](../src/components/Navbar.astro) mengukur tinggi aktual untuk offset gulir. Menu berpindah ke baris kedua di bawah 58rem. Pada tinggi layar maksimal 28rem, navbar ikut bergulir.
- [Beranda](../src/pages/index.astro) memperbarui garis progres dan `aria-current` pada tautan bagian aktif. [Pemilih bahasa](../src/components/LanguageSwitch.astro) mempertahankan jalur proyek.
- [Hero](../src/components/Hero.astro) menampilkan nama dan profesi sebagai label pembuka. Headline memakai dua keluarga font dan deskripsi singkat. Dua tindakannya adalah Lihat karya / View work dan Unduh CV / Download CV.
- [Ilustrasi Hero](../src/assets/hero-graphite.png) menampilkan tiga lapisan graphite dengan aksen ember. Di halaman Multimedia, [ThreeLayer](../src/components/ThreeLayer.astro) memproyeksikan tiga permukaan 3D ke Canvas. Gerak berhenti saat objek keluar layar.

## Profil dan galeri

[Tentang](../src/components/About.astro) memakai aksen miring “Berbasis di Indonesia.” atau “Based in Indonesia.” di bawah judul. Bio diikuti pendidikan, fokus dan akses langsung ke kontak.

Setiap [kartu](../src/components/WorkCard.astro) berisi satu tautan yang membungkus sampul, indeks, kategori, tahun, judul, deskripsi dan tag software bila tersedia. Panah menandai bahwa kartu dapat dibuka. Fokus keyboard dan sorotan penunjuk memberi umpan balik visual.

[MediaPlaceholder](../src/components/MediaPlaceholder.astro) menampilkan [ilustrasi SVG](../src/components/ProjectCover.astro) dan status ketersediaan media. Label pada bingkai di bawah 20rem hanya menampilkan status. Halaman detail menyediakan deskripsi, tahun, peran, software bila tersedia, pilihan bahasa dan tautan kembali ke galeri.

## Riwayat dan kontak

- [Pengalaman](../src/components/Experience.astro) memakai tiga kolom mulai 62rem. Setiap pekerjaan memiliki ringkasan dan elemen `details` untuk kontribusi tambahan.
- [Aktivitas](../src/components/Activities.astro) menyandingkan organisasi dan penghargaan. Teks penghargaan memakai Neue Montreal Medium seukuran judul karya.
- [Tools](../src/components/Tools.astro) mengelompokkan Adobe Premiere Pro, Adobe After Effects dan CapCut untuk video serta motion. Adobe Photoshop dan Figma berada di kelompok desain visual dan antarmuka.
- [Kontak](../src/components/Contact.astro) menyediakan email dan LinkedIn. Tombol salin muncul jika Clipboard API tersedia. Pesan berhasil atau gagal diumumkan melalui `role="status"` selama empat detik.
- Footer memuat tahun hak cipta, unduhan CV publik dan tautan kembali ke Hero.

## Catatan verifikasi

Build terakhir menghasilkan dua beranda dan sepuluh detail. Pemeriksaan tipografi Chromium mencakup 320, 390, 768, 1024 dan 1440 px untuk ID dan EN. Pemeriksaan warna berikutnya mencakup 390 dan 1440 px. Pada kedua lebar tersebut, deskripsi memakai `#B5BABA` dan metadata kartu memakai `#969696`.

Saat menguji ulang, periksa tabulasi dari tautan lewati navigasi hingga footer, unduhan PDF, perpindahan bahasa di detail, pembukaan kontribusi dan umpan balik salin email. Aktifkan pengurangan gerak untuk memastikan konten dapat dibaca tanpa animasi.
