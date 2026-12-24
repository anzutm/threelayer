---
version: alpha-9
name: Fajar Adillah Portfolio
description: Portofolio Noir Ember untuk Multimedia Designer dan Code.
colors:
  primary: "#FF6B35"
  neutral: "#F2F2F2"
  background: "#080808"
  border: "color-mix(in srgb, var(--color-neutral) 14%, var(--color-background))"
  surface: "color-mix(in srgb, var(--color-border) 36%, var(--color-background))"
  muted: "color-mix(in srgb, var(--color-neutral) 82%, var(--color-background))"
  description: "color-mix(in srgb, var(--color-neutral) 70%, var(--color-border))"
  meta: "color-mix(in srgb, var(--color-neutral) 60%, var(--color-border))"
  secondary: "var(--color-meta)"
typography:
  editorial:
    fontFamily: Instrument Serif
    fontStyle: italic
  headline:
    fontFamily: Space Grotesk
    fontSize: "clamp(2rem, 5vw, 5rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.06em
  workTitle:
    fontFamily: Neue Montreal
    fontSize: "clamp(1.625rem, 2.45vw, 2.65rem)"
    fontWeight: 500
  title:
    fontFamily: Neue Montreal
    fontSize: 1.375rem
    fontWeight: 500
    lineHeight: 1.2
  body:
    fontFamily: Neue Montreal
    fontSize: "clamp(1.125rem, 1.35vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: Neue Montreal
    fontSize: 0.9375rem
    fontWeight: 500
    lineHeight: 1.2
  detail:
    fontSize: 1rem
  eyebrow:
    fontFamily: JetBrains Mono
    fontSize: 0.8125rem
    fontWeight: 400
    letterSpacing: 0.08em
    textTransform: uppercase
  code:
    fontFamily: JetBrains Mono
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.7
rounded:
  sm: 6px
  md: 12px
  lg: 20px
  full: 999px
spacing:
  gutterMobile: 16px
  gutterDesktop: 72px
  sectionMobile: 72px
  sectionDesktop: 112px
  contentMax: 1440px
---

# Noir Ember · Panduan visual

Bagian YAML mencatat nilai dasar dari [tema Tailwind](src/styles/global.css). CSS global dan CSS komponen menyesuaikan ukuran akhir menurut konteks. Semua ukuran dalam piksel di bawah mengasumsikan ukuran akar 16px.

## Warna dan keterbacaan

| Pemakaian | Token |
| --- | --- |
| Latar halaman dan kontak | `background` |
| Teks utama dan isi tombol utama | `neutral` untuk teks halaman, `background` untuk teks tombol utama |
| Subjudul dan deskripsi | `muted` dan `description` |
| Tanggal dan metadata | `meta` |
| Logo, fokus, indeks, panah beranda dan titik pada judul Code | `primary` |
| Panel dan garis pemisah | `surface` dan `border` |

Tombol utama memakai latar `neutral`, teks `background`, dan sudut siku. Interaksi hover dan fokus memakai garis tepi `primary`. Fokus keyboard pada tombol utama juga menambahkan garis gelap di bagian dalam. Ukur kontras sesuai pasangan warna dan latar yang benar-benar tampil, termasuk area bertekstur. Pada perangkat dengan mouse, kursor memakai penunjuk gelap di atas lingkaran piksel ember. Tombol dan pilihan navigasi memakai kursor tangan bawaan. Setiap piksel sepanjang lintasan mouse memudar di tempat hingga 340 ms, termasuk saat kursor berbelok. Klik kiri memicu riak kotak piksel berlapis arang, ember, dan krem dari tepi lingkaran kursor. Pada kartu karya, label View tampil di samping penunjuk. Perangkat sentuh dan preferensi pengurangan gerak memakai kursor bawaan.

## Tipografi yang tampil

| Keluarga | Sumber dan bobot | Penggunaan |
| --- | --- | --- |
| Neue Montreal | Lokal, 400 dan 500 | Isi, menu, tombol, profesi, judul karya dan penghargaan |
| Space Grotesk | Lokal, 400, 500 dan 600 | Monogram, nama, judul bagian, perusahaan dan judul kontak |
| JetBrains Mono | Google Fonts, 400 dan 500 | Indeks, tanggal, metadata karya, label media dan kode |
| Instrument Serif | Google Fonts, 400 italic | Frasa singkat pada Tentang |

- Hero Multimedia rata kiri mengikuti grid halaman. Sapaan dan perkenalan membentuk judul dua baris dalam Space Grotesk Medium dengan titik ember. Subjudul menyebut profesi, lokasi, dan bidang kerja. Tombol Lihat karya, Unduh CV, dan Email berada di atas area partikel.
- Judul bagian memakai tinggi baris 1,06 dan jarak huruf −0,058em. Karya memakai `clamp(2.125rem, 5.65vw, 5.75rem)`. Mulai 48rem, Tools memakai `clamp(2rem, 4.45vw, 4.5rem)`.
- Aturan akhir `.text-body` memakai 18px, atau 17px di bawah 48rem. Tinggi baris 1,6 dan lebar maksimal 58ch. Pengantar bagian memakai tinggi baris 1,5. Bio memakai `clamp(1rem, 1.4vw, 1.3125rem)` dengan tinggi baris 1,55.
- Metadata mono berkelas `text-detail` dalam bagian portofolio memakai ukuran label 15px. Teks penghargaan mengikuti ukuran judul karya. Aksen serif Tentang mengecil di bawah 24rem.
- Judul kontak memakai Space Grotesk 500 dengan ukuran `clamp(2rem, 15vw, 15rem)` dan jarak huruf −0,055em.

## Komposisi dan gerak

Tema mendefinisikan kurva `--ease-out` serta token gerak 160, 200, dan 280 ms. Efek masuk Multimedia memakai token 280 ms. Tombol portofolio memakai transisi transform 300 ms dan warna 240 ms.

Lebar konten maksimal 1440px. Margin samping mengikuti 5vw dalam rentang 16–72px. Jarak atas bagian mengikuti 9vw dalam rentang 72–112px. Mulai 48rem, judul dan pengantar membentuk dua kolom dengan proporsi 1,15 banding 1.

Beranda memakai dua baris tautan berukuran besar dengan logo di samping nama dan pemilih bahasa di kanan. Studi A/B pengembangan memakai ilustrasi tiga lembar graphite dari [StudySheets](src/components/StudySheets.astro).

Sapuan kursor menerangi kisi piksel di sampul karya Multimedia. Fokus keyboard memicu riak dari tengah sampul.

Partikel Hero Multimedia membentuk logo ThreeLayer sebelum berubah menjadi pita Silk Flow. Pita memakai kisi piksel putih dan abu-abu dengan aksen ember. Kursor dan robot meninggalkan jejak oranye. Klik atau ketukan menyebarkan piksel sebelum kembali menyatu. Setelah sembilan detik tanpa interaksi, pita sesaat membentuk logo lalu kembali mengalir. Saat digulir menuju Tentang, piksel menyebar dan memudar. Logo statis tampil saat pengurangan gerak aktif.

Galeri Multimedia memakai dua kolom sejajar mulai 48rem dan satu kolom pada layar sempit. Kartu menampilkan judul, sampul sementara 16:10, indeks, kategori, tahun, peran dan perangkat lunak bila tersedia. Detail memakai sampul sementara sesuai rasio sumber, metadata, kontribusi dan tautan ke galeri jalur asal. [Inventaris proyek](docs/m0-PLAN.md) mencatat rasio sumber.

Judul Karya pilihan langsung diikuti kartu proyek. Bagian kontak memakai latar global. Elemen Multimedia yang diamati beranimasi sekali saat sedikitnya 20% masuk layar. Preferensi pengurangan gerak menonaktifkan animasi masuk dan gulir halus.

Lihat [catatan implementasi M1](docs/m1-REVISI.md) untuk perilaku navigasi, pilihan bahasa dan detail interaksi.
