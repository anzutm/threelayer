---
version: alpha-13
name: Fajar Adillah Darwis Portfolio
description: ThreeLayer menggunakan Noir Ember sebagai dasar dan Swiss Editorial untuk halaman produksi.
colors:
  background: "#070708"
  neutral: "#F3F3F5"
  muted: "#9A9AA3"
  primary: "#FF5A1F"
  surface: "#111114"
  border: "rgba(255, 255, 255, 0.08)"
typography:
  body:
    fontFamily: Inter
    fontSize: 0.875rem
    lineHeight: 1.7
  headline:
    fontFamily: Space Grotesk
    fontSize: "clamp(1.875rem, 3.4vw, 2.75rem)"
    fontWeight: 600
  detail:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
spacing:
  contentMax: 1296px
  gutter: 24px
  gutterTablet: 32px
  gutterDesktop: 48px
  control: 2.75rem
multimedia:
  scope: ".multimedia-page"
  colors:
    canvas: "#100F0D"
    text: "#FAF3E6"
    muted: "#C1B5A9"
    accent: "#FF723C"
    line: "#493D34"
  typography:
    display: Neue Montreal
    metadata: Space Grotesk
    headline: "clamp(2.375rem, 6.75vw, 7.5rem)"
    copy: "clamp(1.0625rem, 1.32vw, 1.3125rem)"
    label: "clamp(.8125rem, 1.04vw, .9375rem)"
  grid:
    columns: 12
    measure: 112rem
    inset: "clamp(1.25rem, 4vw, 5rem)"
    gap: "clamp(.65rem, 1.6vw, 2rem)"
    breath: "clamp(4.5rem, 10vw, 12rem)"
---

# ThreeLayer · Panduan visual

## Peta gaya

| Lingkup | Sumber | Peran |
| --- | --- | --- |
| Semua rute | [colors.css](src/styles/colors.css), [global.css](src/styles/global.css), [Layout](src/layouts/Layout.astro) | Palet Noir Ember, tema Tailwind v4, font dasar, fokus, tekstur dan akses lewati navigasi |
| Pilihan jalur | [index.astro](src/pages/index.astro) | Logo, pemilih bahasa, dan dua pilihan jalur dengan ringkasan |
| Multimedia ID dan EN | [multimedia.css](src/styles/multimedia.css), [halaman](src/pages/multimedia.astro) | Komposisi Swiss Editorial, foto sinematik, kisi asimetris dan tipografi responsif |
| Code | [code.astro](src/pages/code.astro), [Code](src/components/Code.astro) | Proyek unggulan, peran, tombol detail dan kontak |
| Detail kedua jalur | [Template detail](src/pages/works/%5Bslug%5D.astro), [ProjectFrame](src/components/ProjectFrame.astro) | Kisi, judul, navigasi, dan catatan proyek editorial di kedua jalur |

Gunakan CSS sebagai acuan nilai akhir. YAML merangkum token utama. Perubahan khusus Multimedia tetap di dalam `.multimedia-page` atau komponen khusus halaman itu. Detail Multimedia memakai palet dan tipografi editorial yang sama dengan galeri.

Pratinjau berbagi ID dan EN memakai judul dan deskripsi halaman. Gambar berbagi memakai sampul proyek jika tersedia, atau potret Hero. URL gambar mengikuti `SITE_URL`. Pembaca arsip memuat pratinjau WebP responsif dan dapat membuka versi yang lebih besar.

## Beranda · Pilihan jalur

Inggris tampil di rute utama dengan pemilih bahasa ke versi Indonesia di `/id/`. Bilah atas memuat logo, nama ThreeLayer, dan bahasa. Nama Fajar tampil dalam Neue Montreal dengan Darwis menjorok dalam warna oranye. Peran dan lokasi mengikuti kolom deskripsi di layar lebar dan berada di bawah nama di ponsel. Multimedia Designer dan Code tampil sebagai dua baris yang menggabungkan judul, deskripsi dan panah. Pada lebar di bawah 36rem atau lebar potret di bawah 48rem, pilihan jalur mengikuti informasi profil dengan jarak sekitar 24–36px. Ruang layar yang tersisa berada di bawah kedua pilihan.

## Multimedia · Sistem editorial

### Warna dan huruf

Gunakan hitam hangat untuk bidang halaman, ivory untuk teks utama, cokelat muda untuk keterangan, dan oranye untuk nama belakang, indeks aktif, kategori perangkat serta arah tindakan. Garis tipis memisahkan bagian. Hindari bingkai kartu pada galeri dan perangkat kerja.

| Elemen | Huruf | Ukuran dan perilaku |
| --- | --- | --- |
| Nama | Neue Montreal 500 | Desktop `min(11.85vw, 21svh, 13rem)`, tinggi baris 0,86 dan jarak huruf −0,035em |
| Judul bagian 01–04 | Neue Montreal 400 | Token `--headline`, tinggi baris 0,94 dan ukuran 6,25vw dari 52rem hingga di bawah 64rem, lalu 9,4vw di bawah 52rem |
| Isi dan pengantar | Neue Montreal 400 | `--copy-size` sekitar 17–21px. Paragraf `.text-body` memakai tinggi baris 1,45 |
| Nomor, periode dan metadata | Space Grotesk 600 | `--label-size` sekitar 13–15px, kapital kecuali periode yang mengikuti data profil, jarak huruf 0,045em. Nomor bagian tetap satu baris, 13px di bawah 52rem dan 14px di atasnya |
| Bahasa dan tombol menu | Space Grotesk | `clamp(.875rem, 1.1vw, 1rem)` atau 14–16px |
| Judul karya | Neue Montreal 500 | `clamp(1.5rem, 2.35vw, 2.625rem)` |
| Nama software | Neue Montreal 400 | `clamp(1.375rem, 3.65vw, 4rem)` dan 7vw di bawah 52rem |
| Judul kontak | Neue Montreal 500 | `min(11.6vw, 12.75rem)` dalam dua baris, ivory lalu oranye |

Konversi ke piksel mengasumsikan ukuran akar 16px. Nilai pada layar ditentukan juga oleh tinggi dan rasio viewport.

### Kisi dan ritme

`.sheet` membatasi lebar termasuk tepi hingga 112rem. `.columns` membagi ruang menjadi 12 kolom. Gunakan `--inset` untuk tepi dan `--gap` untuk sela. Beberapa elemen meneruskan garis kolom induk melalui `subgrid`. Nomor kolom berikut dihitung dari satu dan mencakup kedua ujung.

| Bagian | Komposisi lebar | Adaptasi layar sempit |
| --- | --- | --- |
| [Menu](src/components/MultimediaNav.astro) | Bilah tetap, transparan hingga 8px gulir, tinggi `clamp(4rem, 6vw, 6rem)`. Dialog layar penuh memuat lima tujuan dan Code | Bahasa dan menu tetap terlihat. Dialog dapat digulir saat ruang vertikal sempit |
| [Hero](src/components/Hero.astro) | Tinggi minimum 100svh. Potret selebar bidang dengan `object-fit: cover`, posisi 50% 54%, lapisan kontras dan grain 4%. Nama belakang mulai kolom 5 | Di bawah 48rem atau rasio maksimal 4:5, nama dapat menjadi tiga baris. Foto di posisi 56% 50% memudar ke bawah. Layar lanskap pendek memiliki aturan tersendiri |
| [01 Tentang](src/components/About.astro) | Tiga baris proses kerja di kolom 4–12 memakai `min(3vw, 3.375rem)`. Di bawah 52rem, teks memakai `clamp(1rem, 4.5vw, 1.625rem)` selebar kisi. Ikon mengikuti ukuran teks (1,25em). Foto panorama di 1–12, bio di 2–5 dan rincian profil di 7–12 | Di bawah 52rem foto mendahului bio. Di bawah 36rem label pendidikan dan fokus berada di atas isi |
| [02 Pengalaman](src/components/TimelineEntry.astro) | Tanggal di 1–3, posisi di 4–7, keterangan di 9–12 | Di bawah 64rem tanggal berada di atas dan sejajar dengan nama perusahaan. Posisi dan keterangan bertumpuk di bawah 38rem |
| [03 Karya](src/components/WorkCard.astro) | Enam karya video dalam tiga kolom dan dua baris, lalu empat poster dan 12 foto dalam empat kolom | Poster memakai dua kolom dan foto tiga kolom dari 40rem hingga di bawah 64rem. Di bawah 40rem poster bisa digeser dan foto memakai dua kolom. Video memakai dua kolom dari 40rem hingga di bawah 64rem dan satu kolom di bawah 40rem |
| [04 Perangkat](src/components/Tools.astro) | Kategori di 2–4, deretan nama dan ikon di 5–12 | Di bawah 52rem setiap kategori berada di atas daftar. Ikon berukuran 0,85em mengikuti nama |
| [05 Kontak](src/components/Contact.astro) | Judul menjorok pada baris kedua. Pengantar di 1–3, email di 4–9, aksi di 10–12 | Kanal bertumpuk mulai kolom 4 di bawah 64rem dan kolom 1 di bawah 40rem |

Di bawah 38rem, pengantar bagian sejajar dengan judul mulai kolom kedua. Kartu video menampilkan label Peran jika data tersedia. Jeda bawah bagian 01–04 memakai `--breath`. Awal Tentang memakai 65% nilai itu. Jarak antarbaris galeri memakai 70% tanpa margin tambahan di akhir galeri. Kontak mengisi minimal sisa 100dvh setelah bilah navigasi dan footer 4,75rem. Biarkan konten memanjang bila perlu.

### Fotografi dan proyek

- Pertahankan motion blur asli pada [potret Hero](public/photos/fajar-adillah-darwis.jpg). [Potret Tentang](public/photos/PP%20.jpg) berukuran 3253 × 1347 dan tampil selebar kisi mengikuti rasio asli tanpa pemotongan atau blur. Astro menghasilkan beberapa ukuran gambar. Hanya potret Hero yang diprioritaskan di kedua bagian ini.
- [SelectedGallery](src/components/SelectedGallery.astro) memilih empat poster dan 12 foto menurut ID katalog. Pratinjau foto dengan rasio berbeda dalam satu baris dipangkas di tengah. Tautannya membuka foto utuh. Tautan Lihat semua video dan Lihat semua desain rata kanan di bawah kisi masing-masing dan membuka arsip sesuai kategori. Poster Eid Mubarak menggunakan bidang hijau senada agar tingginya sejajar tanpa memangkas tulisan.
- Pertahankan rasio asli sampul. Poster Afila 4:5 diberi keterangan karya terkait karena format proyek desain tercatat 2:3. Lihat [inventaris](docs/m0-PLAN.md#inventaris-proyek).
- [Data karya](src/data/works.ts) menentukan urutan galeri dan slug. [ProjectFrame](src/components/ProjectFrame.astro) menampilkan gambar di galeri, video lokal dengan kontrol untuk Legaltag, serta pemutar YouTube dan tautan langsung untuk Smartick, Afila, dan profil TIK PNUP di detail.

### Gerak dan aksesibilitas

- Di Multimedia, [ColorSweep](src/components/ColorSweep.astro) menampilkan nama dan judul bagian huruf demi huruf. Huruf pertama muncul setelah 60 ms. Huruf berikutnya menyusul tiap 20 ms. Setiap huruf beralih dari jingga ke ambar lalu warna akhir dalam 330 ms. Darwis tetap oranye dan judul Kontak tetap dua warna.
- Paragraf dan keterangan kartu naik 16 px sebagai satu blok selama 600 ms. Teks bagian dapat masuk ulang setelah keluar 32 px melewati bawah layar. Fokus keyboard menuntaskan gerak terkait. Pengurangan gerak dan halaman tanpa JavaScript menampilkan teks akhir. Tidak ada filter blur pada teks.
- [Gerak Multimedia](src/components/multimediaMotion.ts) mengikuti posisi gulir dua arah. Panorama Tentang mengecil dari 116% ke ukuran asli. Mulai 52rem × 36rem, foto bertahan di bawah navbar dan meredup saat bio naik menutupinya. Gambar galeri beralih dari opasitas 85% ke 100% selama 360 ms dengan kurva `--ease-out` tanpa menggeser teks. Pemicu menunggu minimal separuh lebar gambar dan 15% dari tinggi gambar atau layar, mana yang lebih pendek. Gambar yang masuk layar bersamaan dalam satu baris memakai jeda 0, 80, 140 dan 200 ms. Tiap baris atau geseran baru dimulai dari nol. Jika video muncul bersama judul Karya, urutan gambar menunggu hingga 360 ms sejak judul masuk. Lenis menangani roda mouse di perangkat berpenunjuk presisi. Menu, sentuhan, dan keyboard memakai gulir bawaan. Pengurangan gerak menonaktifkan pembuka, pinning, dan penghalusan gulir.
- Hero menampilkan foto selama 1 detik. Profesi, deskripsi dan tautan masuk dengan jeda 280, 360 dan 440 ms. Fokus langsung menuntaskan pembuka. Pembaca layar menerima nama utuh. Saat Hero keluar dari layar, potret bergeser ke bawah hingga 22% dari tinggi potret mengikuti gulir bawaan browser.
- [Proses kerja](src/components/AboutProcess.astro) mempertahankan tiga baris teks tetap terlihat saat digulir. Ikon fokus kamera, penunjuk waktu, dan titik pada lintasan bergerak sekali saat 35% blok terlihat. Urutan selesai dalam 2,2 detik. Tanpa JavaScript atau saat pengurangan gerak aktif, teks dan SVG langsung tampil statis.
- Tautan bahasa di navbar dan dialog Multimedia mengikuti bagian aktif, termasuk baris video dan galeri Desain serta Fotografi. Di Code, tautan bahasa mempertahankan bagian Kontak. Dialog memakai transisi opasitas 240ms dan gerak 280ms. Escape menutup menu. Tautan bagian aktif memakai `aria-current="location"`. Tanpa JavaScript, tautan bagian dan Code tersedia melalui navigasi cadangan.
- Browser yang mendukung `animation-timeline: view()` membuka bingkai panorama Tentang dan menggeser potret Hero saat menggulir. Sorotan Ember membingkai karya saat penunjuk presisi melintas. Fokus keyboard langsung menampilkan kartu dan bingkai tanpa menunggu animasi.
- [WorkTransition](src/components/WorkTransition.astro) menghubungkan sampul dan detail Multimedia selama 360ms pada browser yang mendukung transisi lintas dokumen. Tautan biasa tetap bekerja tanpa dukungan ini.
- [Periode pengalaman](src/components/TimelineEntry.astro) menyimpan tahun utuh. Salinan dekoratif mengulang digit yang sama dalam satu putaran selama 600 ms dengan kurva `--ease-out`. Digit pertama mulai setelah 280 ms, disusul digit berikutnya tiap 30 ms. Sapuan Ember berakhir pada warna teks sekunder. Mode warna paksa menampilkan tahun statis.
- Pendar di sisi kiri dan kanan bawah berada di belakang konten Multimedia. Opasitas lapisan mengikuti guliran dua arah dari awal Desain di bawah layar sampai awal Fotografi di atas layar. Nilainya naik dari 0 ke 85% di tengah lintasan, lalu kembali ke 0. Pendar Pengalaman meredup hingga nol saat judul Karya mencapai navbar. Bila dua rentang bertemu, gunakan intensitas terbesar agar warna tidak bertumpuk. Gelombang penutup Multimedia naik 12% dari tingginya sambil berubah dari opasitas 25% ke 100%. Perilaku Code tetap statis.
- Robot dekoratif mengikuti linimasa selama gerak diizinkan. Fokus pada daftar perangkat menyalakan warna ikon. Penutup Multimedia dan Code memakai [ember.svg](src/assets/ember.svg) sebagai gelombang oranye dengan sorotan ambar, mode campuran screen dan tepi memudar. Gelombang mengikuti rasio SVG 1200 × 640 selama tinggi layar mencukupi. Pada layar lebar, tinggi dibatasi dan posisi latar Multimedia diatur agar pendar bawah tetap terlihat di atas footer.
- Dengan `prefers-reduced-motion: reduce`, tampilkan isi langsung, pertahankan penanda linimasa statis dan gunakan SVG pengganti canvas. Lihat [implementasi gelombang](docs/m3-PLAN.md).

## Detail karya Multimedia

Judul mengikuti Neue Montreal dan grid 12 kolom. Video menempati kolom 1–9 dengan ringkasan di kanan. Desain dengan sampul potret memakai kolom 2–7 dan ringkasan dimulai di kolom 9. Keduanya bertumpuk di bawah 62rem. Tautan atas menuju kartu video atau awal galeri Desain. Tautan bawah membuka kategori arsip terkait. Untuk video yang dibuka dari arsip, kedua tautan kembali ke kartu asal dengan filter semula. Label atas berubah menjadi Kembali ke arsip atau Back to archive.

Semua sampul video Karya pilihan memakai bidang 16:9. Kedua logo pada kartu Motion Logo berada di tengah panel putih yang sama lebar dan setinggi bingkai. Pada kisi multikolom, subgrid menyelaraskan judul, deskripsi dan peran per baris. Detail menampilkan dua pemutar berlabel. Reels Afila memasangkan dua sampul potret tanpa pemotongan. Di detail ponsel, keduanya ditampilkan bertumpuk di atas keterangan status tautan Instagram. Video YouTube menampilkan poster lokal lebih dulu. Pemutar disisipkan setelah poster diaktifkan. Tautan langsung ke YouTube tetap tersedia.

## Arsip karya · A2–A7

Tautan Lihat semua karya menutup Karya pilihan dengan garis tipis di atas dan bawah. Tampilan Semua di arsip menempatkan tiga cuplikan di bawah masing-masing judul Desain, Video dan Fotografi. Tautan kategori lengkap sejajar dengan judul dan dapat membungkus di layar sempit. Judul masing-masing kategori langsung membuka hasil filter. Tautan balik di atas judul arsip menuju `#selected-design` untuk Desain, `#selected-photo` untuk Fotografi atau `#karya` untuk Semua dan Video.

[Arsip](src/pages/multimedia/archive.astro) memakai kembali palet, bilah menu, dan kisi Multimedia. Tanpa JavaScript, bilah dan tautan navigasi cadangan mengambil ruang sesuai tingginya sebelum konten arsip. Judul dua warna memakai `clamp(2.625rem, 8.2vw, 7rem)` dan membungkus bila ruang kurang. Jarak dari judul ke filter memakai `clamp(.5rem, 1.1vw, 1rem)`. Filter tetap memiliki target minimal 44 px. Judul muncul per huruf setiap 70 ms dengan kursor oranye. Pergantian filter tidak mengulang efek. Mode pengurangan gerak langsung menampilkan judul utuh. Filter aktif memakai teks serta garis bawah oranye. Klik dengan mouse memudarkan hasil selama 200 ms. Keyboard dan pengurangan gerak memperbarui hasil langsung. Desain memakai tiga kolom mulai 64rem dan dua di bawahnya. Bingkai poster 4:5 dibatasi 23rem dan menampilkan gambar utuh dengan judul di bawahnya. Tanda tambah membuka koleksi desain dan panah membuka gambar. Tautan lompat di arsip Desain memisahkan lima entri Desain & tata letak dari 17 entri Fan art. Pergantian bahasa mempertahankan filter dan tujuan lompat.

[Galeri video](src/components/ArchiveVideos.astro) memakai bingkai 16:9 seragam. Kisi memakai tiga kolom mulai 64rem, dua mulai 40rem dan satu di bawahnya. Dialog memakai warna halaman dan menampilkan tautan detail serta sumber di bawah pemutar.

[Galeri fotografi](src/components/ArchivePhotos.astro) memakai bingkai pratinjau 4:3 dengan tiga kolom mulai 64rem dan dua di bawahnya. Foto utuh tersedia di dialog. Keterangan, posisi foto, dan tindakan navigasi tampil di dalam dialog layar penuh.

## Tema dasar · Noir Ember

Kontainer `.portfolio-container` memiliki lebar maksimum 1296px termasuk tepi 24px, 32px di atas 760px, dan 48px di atas 1000px. Isi memakai Inter, judul memakai Space Grotesk 600 dan metadata memakai JetBrains Mono. Instrument Serif italic dipakai pada studi beranda M2.5 di server pengembangan.

Code memakai judul besar Neue Montreal, kisi 12 kolom, sampul sementara HIMATIK 16:10, serta ringkasan dan peran di samping media pada desktop. Blok kontak memakai tipografi editorial dan gelombang penutup statis. Footer menyediakan logo dan tautan kembali ke atas. Detail memiliki tautan kembali ke `#karya` di jalur asal. Pemilih bahasa mempertahankan pathname. Fokus keyboard memakai garis oranye. Periksa keterbacaan pada ukuran normal dan saat diperbesar, termasuk di atas foto.

Untuk menguji perubahan, ikuti [alur navigasi](docs/m1-REVISI.md) dan [panduan kerja](AGENTS.md). Hasil pengukuran di [arsip batch](docs/IMPROVEMENT-BATCHES.md) berlaku untuk versi yang dicatat di sana.
