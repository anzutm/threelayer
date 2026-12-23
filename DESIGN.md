---
version: alpha-9
name: Fajar Adillah Portfolio
description: Portofolio Noir Ember untuk Design, Video, dan Code.
colors:
  primary: "#FF5A12"        # aksen: identitas, interaksi, dan bidang Kontak
  neutral: "#FFFFFF"        # teks utama
  muted: "#D3D9D9"          # subjudul dan aksen perak
  description: "#B5BABA"    # deskripsi
  meta: "#969696"           # tanggal dan label pendukung
  background: "#010101"
  surface: "#030303"        # panel karya dan kartu
  border: "#242424"         # garis pemisah tipis
  secondary: "#787676"      # Graphite untuk detail, campuran warna dan gelombang
typography:
  editorial:
    fontFamily: Instrument Serif
    fontSize: "clamp(2.25rem, 5vw, 4.25rem)"
    fontStyle: italic
  headline:
    fontFamily: Space Grotesk
    fontSize: "clamp(2rem, 5vw, 5rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.06em
  workTitle:
    fontFamily: Neue Montreal
    fontSize: "clamp(1.625rem, 2.65vw, 2.875rem)"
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

Bagian YAML mencatat nilai dasar dari [tema Tailwind](src/styles/global.css). Aturan global dan CSS komponen menyesuaikan ukuran akhir menurut konteks. Semua ukuran dalam piksel di bawah mengasumsikan ukuran akar 16px.

## Warna dan keterbacaan

| Pemakaian | Token | Kontras terhadap Noir Black |
| --- | --- | --- |
| Nama, judul dan tindakan utama | Pure White · `neutral` | 20,87:1 |
| Subjudul dan aksen serif | Silver Mist · `muted` | 14,61:1 |
| Bio dan deskripsi proyek | `description` | 10,63:1 |
| Tanggal, kategori karya dan status navbar | `meta` | 7,06:1 |
| Indikator aktif dan aksen interaksi | Ember · `primary` | 6,68:1 |
| Garis tombol sekunder dan detail grafis | Graphite · `secondary` | 4,62:1 |

Rasio berlaku untuk warna solid di atas `#010101`. Ukur ulang kontras jika teks berpindah ke area bertekstur. Gunakan `border` untuk garis pemisah halus. Tombol utama memakai teks hitam pada putih dan berubah menjadi ember saat disorot atau menerima fokus.

## Tipografi yang tampil

| Keluarga | Sumber dan bobot | Penggunaan |
| --- | --- | --- |
| Neue Montreal | Lokal, 400 dan 500 | Isi, menu, tombol, profesi, judul karya dan penghargaan |
| Space Grotesk | Lokal, 400, 500 dan 600 | Monogram, nama, judul bagian, perusahaan dan judul kontak |
| JetBrains Mono | Google Fonts, 400 dan 500 | Indeks, tanggal, metadata karya, label media dan kode |
| Instrument Serif | Google Fonts, 400 italic | Frasa singkat pada Tentang |

- Hero memakai label nama 18–20px pada desktop dan profesi, lalu headline Space Grotesk Medium dan Instrument Serif Italic. Deskripsi dan tombol berada di kanan pada desktop. Di bawah 52rem deskripsi dan tombol tampil di bawah headline, diikuti waveform.
- Judul bagian memakai tinggi baris 1,06 dan jarak huruf −0,038em. Karya memakai `clamp(2.125rem, 5.65vw, 5.75rem)`. Mulai 48rem, Tools memakai `clamp(2rem, 4.45vw, 4.5rem)`.
- Aturan akhir `.text-body` memakai 18px, atau 17px di bawah 48rem. Tinggi baris 1,6 dan lebar maksimal 58ch. Pengantar bagian memakai tinggi baris 1,5. Bio memakai `clamp(1.125rem, 1.7vw, 1.625rem)` dengan tinggi baris 1,52.
- Metadata mono berkelas `text-detail` dalam bagian portofolio memakai ukuran label 15px. Teks penghargaan mengikuti ukuran judul karya. Aksen serif Tentang mengecil di bawah 24rem.
- Judul kontak memakai Space Grotesk 500 dengan ukuran `clamp(2rem, 15vw, 15rem)` dan jarak huruf −0,055em.

## Komposisi dan gerak

Token gerak di tema Tailwind memakai kurva ease-out yang sama. Tekanan tombol berlangsung 160ms, respons penunjuk 200ms dan waveform kembali dalam 280ms. Waveform statis pada perangkat sentuh dan saat pengurangan gerak aktif.

Lebar konten maksimal 1440px. Margin samping mengikuti 5vw dalam rentang 16–72px. Jarak atas bagian mengikuti 9vw dalam rentang 72–112px. Mulai 48rem, judul dan pengantar membentuk dua kolom dengan proporsi 1,15 banding 1.

Galeri memakai 12 kolom mulai 48rem. Poster 4:5 mengisi tujuh kolom kiri. Video dan Code 16:10 bertumpuk di lima kolom kanan. Dua video tambahan tampil berdampingan. Pada HP semua kartu berurutan dalam satu kolom. [Inventaris proyek](docs/m0-PLAN.md) mencatat rasio sumber.

Gelombang perak dan ember merespons penunjuk. [Cahaya ember](src/assets/ember.svg) memberi kedalaman pada Hero dan menyatu dengan [tekstur grain](src/assets/hero-grain.png) di bawah kontak. Elemen yang diamati muncul sekali saat sedikitnya 20% masuk layar. Preferensi pengurangan gerak menonaktifkan animasi masuk, perpindahan kontur dan gulir halus.

Lihat [catatan M1](docs/m1-REVISI.md) untuk perilaku navigasi, pilihan bahasa dan detail interaksi.
