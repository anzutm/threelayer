# M1 · Navigasi dan interaksi

Dokumen ini mencatat perilaku yang bermula di M1 dan masih digunakan di halaman karier serta detail karya. Beranda lama menjadi dasar jalur Multimedia. Beranda saat ini menyediakan pilihan Multimedia Designer atau Code. [Panduan visual](../DESIGN.md) memuat token, sedangkan [rencana proyek](m0-PLAN.md) memuat inventaris dan pekerjaan berikutnya.

## Navigasi dan Hero

[M5.1](m5-PLAN.md) menjeda pemicu sekali putar selama guliran tautan bagian. Setelah berhenti, termasuk jika dibatalkan, pemicu memeriksa posisi aktual. Uji Lihat karya lalu gulir balik ke Tentang. Pastikan ikon masih dapat bergerak, teks stabil dan poster di luar area geser menunggu giliran.

- [M6](m6-PLAN.md) menggerakkan nama dan judul per huruf. Tab menuntaskan pembuka. Judul bagian dapat masuk lagi saat kembali dari bawah batas layar.
- Tahap kedua menambahkan Lenis dan GSAP ScrollTrigger pada Multimedia ID dan EN. Uji roda mouse sambil membuka menu, tautan langsung ke `#karya`, dan Escape. Pada desktop, cek posisi panorama di bawah navbar ketika bio masuk serta urutan foto saat menggulir balik. Aktifkan pengurangan gerak saat halaman terbuka untuk memastikan efek berhenti.
- Tahap pertama animasi Multimedia ID dan EN memakai CSS. Saat menguji, gulir maju dan mundur dari Hero ke Tentang untuk memeriksa paralaks dan kemunculan judul per huruf. Pastikan nama terbaca utuh dan tautan tetap dapat diakses dengan keyboard saat animasi berlangsung.

- Tautan lewati navigasi berasal dari Layout dan menuju `#main` di semua halaman. Logo navbar menuju beranda sesuai bahasa. Di Multimedia, tautan utama menuju `#about`, `#pengalaman`, `#karya`, `#tools` dan `#contact`.
- [MultimediaNav](../src/components/MultimediaNav.astro) menyediakan dialog layar penuh dan navigasi cadangan tanpa JavaScript. Tautan Arsip karya berada di bawah lima bagian menu. Dari arsip, kelima tautan kembali ke bagian terkait di Multimedia. Pada Code, [Navbar](../src/components/Navbar.astro) mengikuti inset dan warna editorial serta mengukur tinggi aktual untuk offset gulir. Menu berpindah ke baris kedua di bawah 58rem. Pada tinggi layar maksimal 28rem, navbar ikut bergulir.
- [Multimedia](../src/pages/multimedia.astro) memperbarui `aria-current` pada navbar dan menyorot nomor bagian aktif. [Pemilih bahasa](../src/components/LanguageSwitch.astro) mempertahankan jalur proyek saat berpindah antara rute Inggris dan padanannya di `/id/`. Arsip mempertahankan parameter kategori saat JavaScript aktif. Di Multimedia, periksa bahwa bahasa di navbar dan dialog mengarah ke bagian atau baris video yang sedang dibaca, termasuk setelah berpindah dari detail. Uji juga `#selected-design`, `#selected-photo` dan Kontak Code.
- [Hero](../src/components/Hero.astro) menampilkan label profesi, nama lengkap dan deskripsi di atas potret selebar layar. Potret menautkan Karya. Tindakannya adalah Lihat karya / View work, Unduh CV / Download CV, dan Email.
- Navbar kedua jalur menampilkan logo, tautan pindah jalur, dan pemilih bahasa. Navbar Code menyediakan tautan kontak.
- Beranda utama memakai tipografi, warna, dan kisi editorial Multimedia untuk dua pilihan jalur. Studi graphite A/B melalui [StudySheets](../src/components/StudySheets.astro) tersedia di mode pengembangan. Kontak kedua jalur memakai [ember.svg](../src/assets/ember.svg) tanpa animasi. [Catatan M3](m3-PLAN.md) menjelaskan palet dan varian statis. Kanvas berhenti di luar layar dan SVG gelombang tampil saat pengurangan gerak aktif.

## Profil dan galeri

[M5.2](m5-PLAN.md) menyelaraskan label Video dengan deskripsi Karya. Bandingkan guliran langsung ke baris pertama dengan guliran yang berhenti sejenak setelah judul terlihat. Gambar yang masuk belakangan harus segera bertambah terang. Uji Tab pada label Video dan kartu pertama selama animasi.

Teks Karya, Pengalaman dan Perangkat naik bertahap. Periksa kemunculan ulang judul setelah keluar lewat bawah layar. Sampul kartu muncul sekali per baris. Periksa sorotan saat fokus berpindah sebelum animasi selesai. Dari detail Multimedia, tautan kembali menargetkan kartu video atau awal Desain di bawah navbar. Dari arsip, uji kedua klip Motion Logo melalui dialog, ganti bahasa di detail lalu kembali ke klip asal. Uji juga Reels dan riwayat Back/Forward setelah mengganti filter. Tautan menu dan arsip tetap menuju `#karya`.

[Tentang](../src/components/About.astro) menampilkan tiga tahap proses kerja di atas potret panorama. Pada desktop, bio dan akses kontak berada di kiri, sedangkan pendidikan dan fokus di kanan. Baris lokasi berada di Hero.

[Galeri pilihan](../src/components/SelectedGallery.astro) membuka gambar WebP saat poster atau foto dipilih. Judul kategori menuju arsip terfilter. Tautan Lihat semua karya membuka seluruh arsip. Tautan di bawah video dan poster masing-masing membuka arsip Video dan Desain.

Setiap [kartu video](../src/components/WorkCard.astro) berisi satu tautan yang membungkus visual bila tersedia, kategori, tahun, judul, peran dan software bila tersedia. Panah menandai bahwa kartu dapat dibuka. Fokus keyboard dan sorotan penunjuk memberi umpan balik visual. [WorkTransition](../src/components/WorkTransition.astro) menghubungkan sampul ke detail menggunakan slug yang sama saat browser mendukungnya dan gerak diizinkan.

[ProjectFrame](../src/components/ProjectFrame.astro) menampilkan poster media sosial Afila sebagai karya terkait dan frame Legaltag di galeri. Detail Legaltag menyediakan pemutar video bawaan. Smartick, profil perusahaan Afila, dan profil TIK PNUP menampilkan poster lokal di detail. Saat poster dipilih, pemutar YouTube dimuat. Tautan langsung tersedia. [MediaPlaceholder](../src/components/MediaPlaceholder.astro) mempertahankan sampul sementara 16:10 di Code. Halaman detail menyediakan deskripsi, tahun, peran, software bila tersedia, pilihan bahasa dan tautan kembali ke bagian karya di jalur asal.

## Riwayat dan kontak

[M4.3](m4-PLAN.md) menggerakkan salinan digit tahun sekali. Salin periode saat angka bergerak dan bandingkan dengan data profil. Buka rincian pekerjaan, gulir menuju Kontak, lalu kembali ke Pengalaman. Pastikan pendar mengikuti posisi baru, gelombang muncul penuh dan tautan footer tetap dapat diakses.

- [Pengalaman](../src/components/Experience.astro) memakai linimasa dengan robot dekoratif yang mengikuti guliran. Setiap pekerjaan memiliki ringkasan dan elemen `details` untuk kontribusi tambahan.
- [Tools](../src/components/Tools.astro) mengelompokkan Adobe Premiere Pro, Adobe After Effects dan CapCut untuk video serta motion. Adobe Photoshop dan Figma berada di kelompok desain visual dan antarmuka.
- [Kontak](../src/components/Contact.astro) menyediakan email dan LinkedIn. Tombol salin muncul jika Clipboard API tersedia. Pesan berhasil atau gagal diumumkan melalui `role="status"` selama empat detik.
- Footer Multimedia memuat dua tautan, unduhan CV publik dan kembali ke Hero. Footer Code menampilkan logo, nama, tahun, dan tautan kembali ke atas.

## Pemeriksaan versi aktif

1. Pada ID dan EN, tekan Tab lalu Enter untuk melewati navigasi. Uji kedua pilihan jalur dan ganti bahasa di setiap jenis halaman.
2. Buka menu Multimedia, uji Escape, lalu pilih kelima tujuan. Periksa offset bilah tetap, nomor aktif, akses ke Code dan fallback tanpa JavaScript.
3. Buka Karya dari potret serta tautan Hero. Unduh CV dari Hero dan footer. Keduanya memakai `publicCv` di [profile.ts](../src/data/profile.ts).
4. Buka tujuh detail Multimedia dan satu detail Code. Periksa pemutar lokal, tujuan YouTube, bahasa dan tautan kembali ke galeri asal.
5. Buka rincian pengalaman, fokuskan kelompok software, lalu uji salin email pada kedua jalur. Periksa akses email ketika Clipboard API tidak tersedia.
6. Ulangi pada layar sempit, tablet, desktop dan mode pengurangan gerak. Periksa pemenggalan judul, gulir horizontal, fokus dan tampilan penutup.

## Catatan verifikasi historis M1

Build pada tahap M1 menghasilkan dua beranda dan sepuluh detail. Pemeriksaan tipografi Chromium mencakup 320, 390, 768, 1024 dan 1440 px untuk ID dan EN. Pemeriksaan warna berikutnya mencakup 390 dan 1440 px. Pada kedua lebar tersebut, deskripsi memakai `#B5BABA` dan metadata kartu memakai `#969696`.
