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

Pratinjau berbagi ID dan EN memakai judul dan deskripsi halaman. Halaman karier dan detail juga memakai potret Hero untuk gambar berbagi dengan URL berdasarkan `SITE_URL`.

## Beranda · Pilihan jalur

Inggris tampil di rute utama, dengan pemilih bahasa ke versi Indonesia di `/id/`. Dua pilihan jalur menjadi fokus beranda dengan Neue Montreal, latar hitam hangat, garis tipis, dan panah oranye. Pilihan berdampingan di layar lebar dan bertumpuk di layar sempit.

## Multimedia · Sistem editorial

### Warna dan huruf

Gunakan hitam hangat untuk bidang halaman, ivory untuk teks utama, cokelat muda untuk keterangan, dan oranye untuk nama belakang, indeks aktif, kategori perangkat serta arah tindakan. Garis tipis memisahkan bagian. Hindari bingkai kartu pada galeri dan perangkat kerja.

| Elemen | Huruf | Ukuran dan perilaku |
| --- | --- | --- |
| Nama | Neue Montreal 500 | Desktop `min(11.85vw, 21svh, 13rem)`, tinggi baris 0,86 dan jarak huruf −0,035em |
| Judul bagian 01–04 | Neue Montreal 400 | Token `--headline`, tinggi baris 0,94 dan ukuran 9,4vw di bawah 52rem |
| Isi dan pengantar | Neue Montreal 400 | `--copy-size` sekitar 17–21px. Paragraf `.text-body` memakai tinggi baris 1,45 |
| Nomor, periode dan metadata | Space Grotesk 600 | `--label-size` sekitar 13–15px, kapital kecuali periode yang mengikuti data profil, jarak huruf 0,045em. Nomor bagian memakai ukuran tersendiri |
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
| [02 Karya](src/components/WorkCard.astro) | Enam karya video dalam dua kolom, lalu tiga poster dan seri potret, konsep dan lanskap | Di bawah 40rem poster bisa digeser, lanskap dua kolom dan foto konsep pertama selebar kisi. Video bertumpuk di bawah 52rem |
| [03 Pengalaman](src/components/TimelineEntry.astro) | Tanggal di 1–3, posisi di 4–7, keterangan di 9–12 | Tanggal di atas mulai di bawah 52rem. Posisi dan keterangan bertumpuk di bawah 38rem |
| [04 Perangkat](src/components/Tools.astro) | Kategori di 2–4, deretan nama dan ikon di 5–12 | Di bawah 52rem setiap kategori berada di atas daftar. Ikon berukuran 0,85em mengikuti nama |
| [05 Kontak](src/components/Contact.astro) | Judul menjorok pada baris kedua. Pengantar di 1–3, email di 4–9, aksi di 10–12 | Kanal bertumpuk mulai kolom 4 di bawah 64rem dan kolom 1 di bawah 40rem |

Jeda bawah bagian 01–04 memakai `--breath`. Awal Tentang memakai 65% nilai itu. Jarak antarbaris galeri memakai 70% tanpa margin tambahan di akhir galeri. Kontak mengisi minimal sisa 100dvh setelah bilah navigasi dan footer 4,75rem. Biarkan konten memanjang bila perlu.

### Fotografi dan proyek

- Pertahankan motion blur asli pada [potret Hero](public/photos/fajar-adillah-darwis.jpg). [Potret Tentang](public/photos/PP%20.jpg) berukuran 3253 × 1347 dan tampil selebar kisi mengikuti rasio asli tanpa pemotongan atau blur. Astro menghasilkan beberapa ukuran gambar. Hanya potret Hero yang diprioritaskan di kedua bagian ini.
- [SelectedGallery](src/components/SelectedGallery.astro) memilih tiga poster dan 12 foto menurut ID katalog. Poster Eid Mubarak menggunakan bidang hijau senada agar tingginya sejajar tanpa memangkas tulisan.
- Pertahankan rasio asli sampul. Poster Afila 4:5 diberi keterangan karya terkait karena format proyek desain tercatat 2:3. Lihat [inventaris](docs/m0-PLAN.md#inventaris-proyek).
- [Data karya](src/data/works.ts) menentukan urutan galeri dan slug. [ProjectFrame](src/components/ProjectFrame.astro) menampilkan gambar di galeri, video lokal dengan kontrol untuk Legaltag, serta pemutar YouTube dan tautan langsung untuk Smartick, Afila, dan profil TIK PNUP di detail.

### Gerak dan aksesibilitas

- [M4.1](docs/m4-PLAN.md) membuka Hero langsung tanpa tirai logo. [ColorSweep](src/components/ColorSweep.astro) mempertahankan posisi huruf dan mengubah warna merah tua menjadi Ember, lalu warna asli teks. DARWIS tetap oranye. Setiap huruf memerlukan 600 ms dengan selang 30 ms. Judul Tentang, Karya, Pengalaman dan Perangkat memakai sapuan krem–Ember–krem sekali saat separuh terlihat. Huruf tetap terbaca selama sapuan. Deskripsi menyusul 280 ms kemudian. Judul Kontak tetap dua warna. Tautan langsung, pengurangan gerak dan halaman tanpa JavaScript menampilkan teks akhir.
- [Gerak Multimedia](src/components/multimediaMotion.ts) mengikuti posisi gulir dua arah. Panorama Tentang mengecil dari 116% ke ukuran asli. Mulai 52rem × 36rem, foto bertahan di bawah navbar dan meredup saat bio naik menutupinya. Gambar galeri beralih dari opasitas 70% ke 100% selama 600 ms dengan kurva `--ease-out` tanpa menggeser teks. Pemicu menunggu minimal separuh lebar gambar dan 15% dari tinggi gambar atau layar, mana yang lebih pendek. Selang 80 ms dihitung ulang di awal setiap baris. Saat gulir cepat, baris pertama menunggu hingga 440 ms sejak judul Karya mulai tampil. Lenis menangani roda mouse di perangkat berpenunjuk presisi. Menu, sentuhan, dan keyboard memakai gulir bawaan. Pengurangan gerak menonaktifkan pembuka, pinning, dan penghalusan gulir.
- Hero menampilkan foto selama 1 detik. Profesi, deskripsi dan tautan masuk dengan jeda 280, 360 dan 440 ms. Fokus langsung menuntaskan pembuka. Pembaca layar menerima nama utuh. Saat Hero keluar dari layar, potret bergeser ke bawah hingga 22% dari tinggi potret mengikuti gulir bawaan browser.
- [Proses kerja](src/components/AboutProcess.astro) mempertahankan tiga baris teks tetap terlihat saat digulir. Ikon fokus kamera, penunjuk waktu, dan titik pada lintasan bergerak sekali saat 35% blok terlihat. Urutan selesai dalam 2,2 detik. Tanpa JavaScript atau saat pengurangan gerak aktif, teks dan SVG langsung tampil statis.
- Dialog memakai transisi opasitas 240ms dan gerak 280ms. Escape menutup menu. Tautan bagian aktif memakai `aria-current="location"`. Tanpa JavaScript, tautan bagian dan Code tersedia melalui navigasi cadangan.
- Browser yang mendukung `animation-timeline: view()` membuka bingkai panorama Tentang dan menggeser potret Hero saat menggulir. Sorotan Ember membingkai karya saat penunjuk presisi melintas. Fokus keyboard langsung menampilkan kartu dan bingkai tanpa menunggu animasi.
- [WorkTransition](src/components/WorkTransition.astro) menghubungkan sampul dan detail Multimedia selama 360ms pada browser yang mendukung transisi lintas dokumen. Tautan biasa tetap bekerja tanpa dukungan ini.
- [Periode pengalaman](src/components/TimelineEntry.astro) menyimpan tahun utuh. Salinan dekoratif mengulang digit yang sama dalam satu putaran selama 600 ms dengan kurva `--ease-out`. Digit pertama mulai setelah 280 ms, disusul digit berikutnya tiap 30 ms. Sapuan Ember berakhir pada warna teks sekunder. Mode warna paksa menampilkan tahun statis.
- Pendar di sisi kiri dan kanan bawah berada di belakang konten Multimedia. Opasitas mengikuti guliran dari Pengalaman sampai Kontak. Gelombang penutup Multimedia naik 12% dari tingginya sambil berubah dari opasitas 25% ke 100%. Perilaku Code tetap statis.
- Robot dekoratif mengikuti linimasa selama gerak diizinkan. Fokus pada daftar perangkat menyalakan warna ikon. Penutup Multimedia dan Code memakai [ember.svg](src/assets/ember.svg) sebagai gelombang oranye dengan sorotan ambar, mode campuran screen dan tepi memudar. Gelombang mengikuti rasio SVG 1200 × 640 selama tinggi layar mencukupi. Pada layar lebar, tinggi dibatasi dan posisi latar Multimedia diatur agar pendar bawah tetap terlihat di atas footer. Gelombang piksel interaktif hanya tampil di beranda.
- Dengan `prefers-reduced-motion: reduce`, tampilkan isi langsung, pertahankan penanda linimasa statis dan gunakan SVG pengganti canvas. Lihat [implementasi gelombang](docs/m3-PLAN.md).

## Detail karya Multimedia

Judul mengikuti Neue Montreal dan grid 12 kolom. Video menempati kolom 1–9 dengan ringkasan di kanan. Desain dengan sampul potret memakai kolom 2–7 dan ringkasan dimulai di kolom 9. Keduanya bertumpuk di bawah 62rem. Tautan di bagian atas kembali ke kartu atau tautan desain yang sesuai, dan tautan di bagian bawah membuka filter arsip sesuai proyek.

Kartu Motion Logo menyandingkan dua sampul dalam bidang 16:9. Detail menampilkan dua pemutar berlabel. Reels Afila memasangkan dua sampul potret tanpa pemotongan. Di detail ponsel, keduanya ditampilkan bertumpuk di atas keterangan status tautan Instagram. Video YouTube menampilkan poster lokal lebih dulu. Pemutar disisipkan setelah poster diaktifkan. Tautan langsung ke YouTube tetap tersedia.

## Arsip karya · A2–A7

Tautan Lihat semua karya menutup Karya pilihan dengan garis tipis di atas dan bawah. Judul masing-masing kategori langsung membuka hasil filter. Tautan balik di atas judul arsip menuju `#karya`.

[Arsip](src/pages/multimedia/archive.astro) memakai kembali palet, bilah menu, dan kisi Multimedia. Tanpa JavaScript, bilah dan tautan navigasi cadangan mengambil ruang sesuai tingginya sebelum konten arsip. Judul dua warna tersusun dalam satu baris di desktop dan dua baris di bawah 40rem. Filter aktif memakai teks serta garis bawah oranye. Klik dengan mouse memudarkan hasil selama 200 ms. Keyboard dan pengurangan gerak memperbarui hasil langsung. Desain memakai grid 12 kolom dengan lebar dan offset bergantian, lalu bertumpuk pada lebar di bawah 40rem. Poster memakai rasio asli dan judul berada di bawah gambar. Tanda tambah membuka koleksi desain dan panah membuka gambar.

[Galeri video](src/components/ArchiveVideos.astro) memulai dengan profil TIK PNUP, lalu menempatkan video lainnya dalam dua kolom. Poster 16:9 mempertahankan isi gambar. Dialog memakai warna halaman dan menampilkan tautan detail serta sumber di bawah pemutar.

[Galeri fotografi](src/components/ArchivePhotos.astro) memasangkan foto dengan lebar berbeda dan mempertahankan rasio asli. Di ponsel, foto bertumpuk dengan inset bergantian. Keterangan, posisi foto, dan tindakan navigasi tampil di dalam dialog layar penuh.

## Tema dasar · Noir Ember

Kontainer `.portfolio-container` memiliki lebar maksimum 1296px termasuk tepi 24px, 32px di atas 760px, dan 48px di atas 1000px. Isi memakai Inter, judul memakai Space Grotesk 600 dan metadata memakai JetBrains Mono. Instrument Serif italic dipakai pada studi beranda M2.5 di server pengembangan.

Code memakai judul besar Neue Montreal, kisi 12 kolom, sampul sementara HIMATIK 16:10, serta ringkasan dan peran di samping media pada desktop. Blok kontak memakai tipografi editorial dan gelombang penutup statis. Footer menyediakan logo dan tautan kembali ke atas. Detail memiliki tautan kembali ke `#karya` di jalur asal. Pemilih bahasa mempertahankan pathname. Fokus keyboard memakai garis oranye. Periksa keterbacaan pada ukuran normal dan saat diperbesar, termasuk di atas foto.

Untuk menguji perubahan, ikuti [alur navigasi](docs/m1-REVISI.md) dan [panduan kerja](AGENTS.md). Hasil pengukuran di [arsip batch](docs/IMPROVEMENT-BATCHES.md) berlaku untuk versi yang dicatat di sana.
