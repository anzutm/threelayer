---
version: alpha-4
name: Fajar Adillah Portfolio
description: Portofolio editorial gelap untuk Design, Video, dan Code, dengan arah visual mengikuti referensi zul-redesign.
colors:
  primary: "#EEF25A"        # aksen: CTA utama dan tanda baca pada judul Kontak
  neutral: "#F2F0EA"        # teks utama
  muted: "#8A8A8F"          # teks pendukung, eyebrow, metadata
  background: "#080808"
  surface: "#141416"        # panel karya dan kartu
  border: "#26262A"         # garis pemisah tipis
  secondary: "#D5373C"      # penanda kecil di dalam ilustrasi Hero saja
typography:
  display:
    fontFamily: Space Grotesk
    fontSize: "clamp(3.25rem, 8.5vw, 6.5rem)"
    fontWeight: 600
    lineHeight: 0.92
    letterSpacing: -0.05em
  headline:
    fontFamily: Neue Montreal
    fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.035em
  title:
    fontFamily: Neue Montreal
    fontSize: 1.375rem
    fontWeight: 500
    lineHeight: 1.2
  body:
    fontFamily: Neue Montreal
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Neue Montreal
    fontSize: 0.8125rem
    fontWeight: 500
    lineHeight: 1.2
  eyebrow:
    fontFamily: Space Grotesk
    fontSize: 0.75rem
    fontWeight: 400
    letterSpacing: 0.08em
    textTransform: uppercase
  code:
    fontFamily: Space Grotesk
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
  gutterDesktop: 32px
  sectionMobile: 72px
  sectionDesktop: 112px
  contentMax: 1200px
---

## Arah visual

Halaman mengikuti ritme referensi: latar gelap, garis pemisah tipis dengan penanda kecil, ruang kosong yang lega, dan kartu yang memberi porsi utama pada media. Identitas ThreeLayer tetap dibawa lewat komposisi tiga kartu bertumpuk di Hero.

## Pola section

Setiap section memakai pola yang sama: eyebrow bernomor dengan Space Grotesk (`01 / Tentang`), judul besar di kolom kiri, dan paragraf pendek di kolom kanan. Urutannya Tentang (01), Karya (02), Pengalaman (03), Aktivitas (04), Teknologi (05), dan Kontak (06). Antar section diberi garis tipis dengan penanda kecil.

## Warna

- Basis halaman monokrom: `#080808` untuk latar, `#F2F0EA` untuk teks utama, `#8A8A8F` untuk teks pendukung.
- Kuning lemon menandai tombol utama dan titik pada judul Kontak. Garis bawah tautan email juga memakai kuning saat disorot atau difokuskan. Teks pada tombol kuning memakai warna latar.
- Merah hanya muncul sebagai penanda kecil di ilustrasi Hero.

## Tipografi

Neue Montreal Regular (400) dan Medium (500) adalah font dasar untuk teks isi, judul section, judul kartu, navigasi, tombol, dan label. Space Grotesk dipakai untuk nama di Hero, eyebrow, dan teks kode.

## Layout dan komponen

- Kontainer maksimal 1200 px. Satu kolom di HP, grid dua belas kolom di desktop.
- Navbar menempel di atas dengan latar hitam solid dan garis bawah tipis. Tautan tetap terbaca di lebar 360 px.
- Hero: nama Fajar, judul dua tone, dan dua tombol di kiri. Di kanan tiga kartu bertumpuk yang sedikit miring. Di bawahnya ada indeks bidang dalam tiga baris tipografi besar dengan pratinjau di sisi kanan pada desktop.
- Karya pilihan: Design sebagai panel utama, Video dan Code di sampingnya pada layar lebar. Setiap kartu berisi preview, judul, deskripsi singkat, chip tools, dan tautan detail. Rasio tetap: 2:3 untuk poster, 16:9 untuk video, 16:10 untuk tangkapan layar.
- Pengalaman: timeline dengan tanggal di kiri dan detail di kanan, dengan accordion "Project & kontribusi" bila ada. Isi memakai `[ISI: ...]` sampai materi tersedia.
- Aktivitas dan Teknologi: grid kartu tipis dan grid chip. Isi memakai placeholder bila belum ada.
- Kontak: latar gelap dan garis pemisah di atas, judul dua tone dengan satu titik kuning, dan email. Tautan sosial kecil di bawahnya. Email dipasang saat alamat asli tersedia.
- Footer: nama dan tautan kembali ke atas.

## Interaksi dan konten

Gunakan tautan asli dan indikator fokus yang kontras. Evaluasi animasi GSAP dan Lenis pada tahap 5. Sediakan versi setara saat preferensi gerak dikurangi. Pakai nama Fajar Adillah dan isi hanya materi yang diberikan. Label `fan art / personal project` dan batas tampilan AniBase mengikuti AGENTS.md.
