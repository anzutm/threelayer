---
version: alpha-13
name: Fajar Adillah Darwis Portfolio
description: ThreeLayer menggunakan Noir Ember sebagai dasar dan Swiss Editorial pada halaman Multimedia.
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
| Pilihan jalur | [index.astro](src/pages/index.astro) | Nama dan logo, pemilih bahasa, dua pilihan besar dengan ringkasan serta gelombang piksel |
| Multimedia ID dan EN | [multimedia.css](src/styles/multimedia.css), [halaman](src/pages/multimedia.astro) | Komposisi Swiss Editorial, foto sinematik, kisi asimetris dan tipografi responsif |
| Code | [code.astro](src/pages/code.astro), [Code](src/components/Code.astro) | Proyek unggulan, peran, tombol detail dan kontak |
| Detail kedua jalur | [Template detail](src/pages/works/%5Bslug%5D.astro), [ProjectFrame](src/components/ProjectFrame.astro) | Tema dasar, media, kontribusi, metadata dan tautan kembali |

Gunakan CSS sebagai acuan nilai akhir. YAML merangkum token utama. Perubahan khusus Multimedia tetap di dalam `.multimedia-page` atau komponen khusus halaman itu. Detail karya Multimedia menggunakan tema dasar sekalipun dibuka dari galeri editorial.

## Multimedia · Sistem editorial

### Warna dan huruf

Gunakan hitam hangat untuk bidang halaman, ivory untuk teks utama, cokelat muda untuk keterangan, dan oranye untuk nama belakang, indeks aktif, kategori perangkat serta arah tindakan. Garis tipis memisahkan bagian. Hindari bingkai kartu pada galeri dan perangkat kerja.

| Elemen | Huruf | Ukuran dan perilaku |
| --- | --- | --- |
| Nama | Neue Montreal 500 | Desktop `min(11.85vw, 21svh, 13rem)`, tinggi baris 0,86 dan jarak huruf −0,035em |
| Judul bagian 01–04 | Neue Montreal 400 | Token `--headline`, tinggi baris 0,94 dan ukuran 9,4vw di bawah 52rem |
| Isi dan pengantar | Neue Montreal 400 | `--copy-size` sekitar 17–21px. Paragraf `.text-body` memakai tinggi baris 1,45 |
| Nomor, periode dan metadata | Space Grotesk 600 | `--label-size` sekitar 13–15px, kapital, jarak huruf 0,045em. Nomor bagian memakai ukuran tersendiri |
| Bahasa dan tombol menu | Space Grotesk | `clamp(.875rem, 1.1vw, 1rem)` atau 14–16px |
| Judul karya | Neue Montreal 500 | `clamp(1.75rem, 3.15vw, 3.5rem)` |
| Nama software | Neue Montreal 400 | `clamp(1.375rem, 3.65vw, 4rem)` dan 7vw di bawah 52rem |
| Judul kontak | Neue Montreal 500 | `min(11.6vw, 12.75rem)` dalam dua baris, ivory lalu oranye |

Konversi ke piksel mengasumsikan ukuran akar 16px. Nilai pada layar ditentukan juga oleh tinggi dan rasio viewport.

### Kisi dan ritme

`.sheet` membatasi lebar termasuk tepi hingga 112rem. `.columns` membagi ruang menjadi 12 kolom. Gunakan `--inset` untuk tepi dan `--gap` untuk sela. Beberapa elemen meneruskan garis kolom induk melalui `subgrid`. Nomor kolom berikut dihitung dari satu dan mencakup kedua ujung.

| Bagian | Komposisi lebar | Adaptasi layar sempit |
| --- | --- | --- |
| [Menu](src/components/MultimediaNav.astro) | Bilah tetap, transparan hingga 8px gulir, tinggi `clamp(4rem, 6vw, 6rem)`. Dialog layar penuh memuat lima tujuan dan Code | Bahasa dan menu tetap terlihat. Dialog dapat digulir saat ruang vertikal sempit |
| [Hero](src/components/Hero.astro) | Tinggi minimum 100svh. Potret selebar bidang dengan `object-fit: cover`, posisi 50% 54%, lapisan kontras dan grain 4%. Nama belakang mulai kolom 5 | Di bawah 48rem atau rasio maksimal 4:5, nama dapat menjadi tiga baris. Foto di posisi 56% 50% memudar ke bawah. Layar lanskap pendek memiliki aturan tersendiri |
| [01 Tentang](src/components/About.astro) | Pernyataan di kolom 5–12. Foto panorama di 1–12, bio di 2–5 dan rincian profil di 7–12 | Di bawah 52rem foto mendahului bio. Di bawah 36rem label pendidikan dan fokus berada di atas isi |
| [02 Karya](src/components/WorkCard.astro) | Desain di 2–5 dan Legaltag di 7–12. Smartick di 1–6 dan profil Afila di 8–12. Karya kanan mulai lebih rendah | Di bawah 52rem, satu karya per baris dengan lebar bergantian. Di bawah 32rem semua mulai di kiri |
| [03 Pengalaman](src/components/TimelineEntry.astro) | Tanggal di 1–3, posisi di 4–7, keterangan di 9–12 | Tanggal di atas mulai di bawah 52rem. Posisi dan keterangan bertumpuk di bawah 38rem |
| [04 Perangkat](src/components/Tools.astro) | Kategori di 2–4, deretan nama dan ikon di 5–12 | Di bawah 52rem setiap kategori berada di atas daftar. Ikon berukuran 0,85em mengikuti nama |
| [05 Kontak](src/components/Contact.astro) | Judul menjorok pada baris kedua. Pengantar di 1–3, email di 4–9, aksi di 10–12 | Kanal bertumpuk mulai kolom 4 di bawah 64rem dan kolom 1 di bawah 40rem |

Jeda bawah bagian 01–04 memakai `--breath`. Awal Tentang memakai 65% nilai itu. Jarak antarbaris galeri memakai 70% tanpa margin tambahan di akhir galeri. Kontak mengisi minimal sisa 100dvh setelah bilah navigasi dan footer 4,75rem. Biarkan konten memanjang bila perlu.

### Fotografi dan proyek

- Pertahankan motion blur asli pada [potret Hero](public/photos/fajar-adillah-darwis.jpg). [Potret Tentang](public/photos/PP%20.jpg) berukuran 3253 × 1347 dan tampil selebar kisi mengikuti rasio asli tanpa pemotongan atau blur. Astro menghasilkan beberapa ukuran gambar. Hanya potret Hero yang diprioritaskan di kedua bagian ini.
- Pertahankan rasio asli sampul. Poster Afila 4:5 diberi keterangan karya terkait karena format proyek desain tercatat 2:3. Lihat [inventaris](docs/m0-PLAN.md#inventaris-proyek).
- [Data karya](src/data/works.ts) menentukan urutan galeri dan slug. [ProjectFrame](src/components/ProjectFrame.astro) menampilkan gambar di galeri, video lokal dengan kontrol untuk Legaltag, serta pemutar YouTube dan tautan langsung untuk Smartick dan Afila di detail.

### Gerak dan aksesibilitas

- Hero menampilkan foto selama 1 detik. Nama dan keterangan masuk selama 600ms dengan jeda bertahap hingga 180ms. Gulir tetap mengikuti browser tanpa paralaks.
- Dialog memakai transisi opasitas 240ms dan gerak 280ms. Escape menutup menu. Tautan bagian aktif memakai `aria-current="location"`. Tanpa JavaScript, tautan bagian dan Code tersedia melalui navigasi cadangan.
- Bila browser mendukung `animation-timeline: view()`, judul bagian dan bingkai foto terbuka saat memasuki layar. Pada perangkat dengan hover, gambar karya membesar hingga 1,018 kali. Judul bergeser saat disorot atau menerima fokus keyboard.
- [WorkTransition](src/components/WorkTransition.astro) menghubungkan sampul dan detail Multimedia selama 360ms pada browser yang mendukung transisi lintas dokumen. Tautan biasa tetap bekerja tanpa dukungan ini.
- Robot dekoratif mengikuti linimasa selama gerak diizinkan. Fokus pada daftar perangkat menyalakan warna ikon. Penutup Multimedia dan Code memakai [ember.svg](src/assets/ember.svg) sebagai gelombang oranye dengan sorotan ambar, mode campuran screen dan tepi memudar. Gelombang mengikuti rasio SVG 1200 × 640 selama tinggi layar mencukupi. Pada layar lebar, tinggi dibatasi dan posisi latar Multimedia diatur agar pendar bawah tetap terlihat di atas footer. Gelombang piksel interaktif hanya tampil di beranda.
- Dengan `prefers-reduced-motion: reduce`, tampilkan isi langsung, pertahankan penanda linimasa statis dan gunakan SVG pengganti canvas. Lihat [implementasi gelombang](docs/m3-PLAN.md).

## Tema dasar · Noir Ember

Kontainer `.portfolio-container` memiliki lebar maksimum 1296px termasuk tepi 24px, 32px di atas 760px, dan 48px di atas 1000px. Isi memakai Inter, judul memakai Space Grotesk 600 dan metadata memakai JetBrains Mono. Instrument Serif italic dipakai pada studi beranda M2.5 di server pengembangan.

Code mempertahankan sampul sementara HIMATIK 16:10, tombol utama terang, gelombang kontak statis, dan footer dengan logo serta nama. Detail memiliki tautan kembali ke `#karya` di jalur asal. Pemilih bahasa mempertahankan pathname. Fokus keyboard memakai garis oranye. Periksa keterbacaan pada ukuran normal dan saat diperbesar, termasuk di atas foto.

Untuk menguji perubahan, ikuti [alur navigasi](docs/m1-REVISI.md) dan [panduan kerja](AGENTS.md). Hasil pengukuran di [arsip batch](docs/IMPROVEMENT-BATCHES.md) berlaku untuk versi yang dicatat di sana.
