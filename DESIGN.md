---
version: alpha-9
name: Fajar Adillah Portfolio
description: Portofolio Noir Gold untuk Design, Video, dan Code.
colors:
  primary: "#F2C653"        # aksen: identitas, interaksi, dan bidang Kontak
  pixel-gold-light: "#E8CC7A"
  pixel-gold: "#C9A24B"
  pixel-gold-dim: "#8A6A25"
  pixel-blue-light: "#8FA6FF"
  pixel-blue: "#5B7CFF"
  pixel-blue-dim: "#26388F"
  gold-deep: "#8A691E"      # aksen emas di permukaan terang
  gold-glow: "#C69B3B"      # cahaya emas yang menyebar
  gold-highlight: "#FFF0B8" # pantulan paling terang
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

# Noir Gold · Panduan visual

Bagian YAML mencatat nilai dasar dari [tema Tailwind](src/styles/global.css). Aturan global dan CSS komponen menyesuaikan ukuran akhir menurut konteks. Semua ukuran dalam piksel di bawah mengasumsikan ukuran akar 16px.

## Warna dan keterbacaan

| Pemakaian | Token | Kontras terhadap Noir Black |
| --- | --- | --- |
| Nama, judul dan tindakan utama | Pure White · `neutral` | 20,87:1 |
| Subjudul dan aksen serif | Silver Mist · `muted` | 14,61:1 |
| Bio dan deskripsi proyek | `description` | 10,63:1 |
| Tanggal, kategori karya dan status navbar | `meta` | 7,06:1 |
| Indikator aktif dan aksen interaksi | Emas · `primary` | 12,90:1 |
| Garis tombol sekunder dan detail grafis | Graphite · `secondary` | 4,62:1 |

Rasio berlaku untuk warna solid di atas `#010101`. Ukur ulang kontras jika teks berpindah ke area bertekstur. Gunakan `border` untuk garis pemisah halus. Tombol utama memakai teks hitam pada emas dengan potongan diagonal di kanan bawah. Saat disorot atau menerima fokus, latarnya putih. Fokus keyboard menambahkan garis hitam di dalam tombol. Gunakan `gold-glow` dan `gold-highlight` untuk cahaya ilustrasi dan pantulan material. Judul Code memakai titik emas terang di atas latar hitam. Panah emas menandai dua pilihan di beranda. Tiga garis miring emas menjadi monogram di navbar.

## Tipografi yang tampil

| Keluarga | Sumber dan bobot | Penggunaan |
| --- | --- | --- |
| Neue Montreal | Lokal, 400 dan 500 | Isi, menu, tombol, profesi, judul karya dan penghargaan |
| Space Grotesk | Lokal, 400, 500 dan 600 | Monogram, nama, judul bagian, perusahaan dan judul kontak |
| JetBrains Mono | Google Fonts, 400 dan 500 | Indeks, tanggal, metadata karya, label media dan kode |
| Instrument Serif | Google Fonts, 400 italic | Frasa singkat pada Tentang |

- Pada desktop, Hero memakai nama 22px dan profesi 18px. Headline memadukan Space Grotesk Medium dan Instrument Serif Italic. Deskripsi dan tombol tampil di bawah headline.
- Judul bagian memakai tinggi baris 1,06 dan jarak huruf −0,038em. Karya memakai `clamp(2.125rem, 5.65vw, 5.75rem)`. Mulai 48rem, Tools memakai `clamp(2rem, 4.45vw, 4.5rem)`.
- Aturan akhir `.text-body` memakai 18px, atau 17px di bawah 48rem. Tinggi baris 1,6 dan lebar maksimal 58ch. Pengantar bagian memakai tinggi baris 1,5. Bio memakai `clamp(1.125rem, 1.7vw, 1.625rem)` dengan tinggi baris 1,52.
- Metadata mono berkelas `text-detail` dalam bagian portofolio memakai ukuran label 15px. Teks penghargaan mengikuti ukuran judul karya. Aksen serif Tentang mengecil di bawah 24rem.
- Judul kontak memakai Space Grotesk 500 dengan ukuran `clamp(2rem, 15vw, 15rem)` dan jarak huruf −0,055em.

## Komposisi dan gerak

Token gerak di tema Tailwind memakai kurva ease-out yang sama. Tekanan tombol berlangsung 160ms, respons penunjuk 200ms dan animasi masuk berlangsung 280ms.

Lebar konten maksimal 1440px. Margin samping mengikuti 5vw dalam rentang 16–72px. Jarak atas bagian mengikuti 9vw dalam rentang 72–112px. Mulai 48rem, judul dan pengantar membentuk dua kolom dengan proporsi 1,15 banding 1.

Galeri Multimedia memakai dua kolom sejajar mulai 48rem dan satu kolom pada layar sempit. Kartu menampilkan judul, sampul sementara 16:10, indeks, kategori, tahun, peran dan perangkat lunak bila tersedia. Detail menampilkan visual sesuai rasio sumber, metadata, kontribusi dan tautan ke galeri jalur asal. [Inventaris proyek](docs/m0-PLAN.md) mencatat rasio sumber.

Judul Karya pilihan langsung diikuti kartu proyek. Bagian kontak memakai latar hitam polos. Elemen yang diamati muncul sekali saat sedikitnya 20% masuk layar. Preferensi pengurangan gerak menonaktifkan animasi masuk dan gulir halus.

Lihat [catatan M1](docs/m1-REVISI.md) untuk perilaku navigasi, pilihan bahasa dan detail interaksi.
