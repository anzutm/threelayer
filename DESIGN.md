---
version: alpha-4
name: Fajar Adillah Portfolio
description: Portofolio editorial gelap untuk Design, Video, dan Code.
colors:
  primary: "#FF5A36"        # aksen: identitas, interaksi, dan bidang Kontak
  neutral: "#F2F0EA"        # teks utama
  muted: "#9B9BA0"          # teks pendukung, eyebrow, metadata
  background: "#080808"
  surface: "#141416"        # panel karya dan kartu
  border: "#26262A"         # garis pemisah tipis
  secondary: "#D5373C"      # token tersedia di tema dan belum dipakai pada tampilan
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
  detail:
    fontSize: 0.875rem # label dan metadata kartu
  eyebrow:
    fontFamily: Space Grotesk
    fontSize: 0.8125rem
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

Identitas ThreeLayer berasal dari tiga bidang kerja Fajar. Tiga garis miring pada nama di navbar muncul kembali sebagai tiga pita garis yang saling melintasi di bawah nama besar. Kurva digambar langsung oleh komponen ThreeLayer.astro. Warna oranye menghubungkan tanda di navbar, tombol utama, pita depan, dan bidang Kontak.

## Tata letak

- Navbar berbentuk kotak selebar layar dengan isi sejajar kontainer. Di HP, nama dan pilihan ID/EN berada di atas tautan navigasi.
- Hero menampilkan nama responsif dalam Space Grotesk 600, peran, tiga aksi, dan tiga pita garis. Aksi mencakup Lihat karya, Unduh CV, dan Hubungi.
- Judul Tentang, Karya, Pengalaman, Aktivitas, dan Tools berada di kiri, dengan deskripsi di kanan pada desktop. Di HP, kedua bagian tersusun vertikal. Teks utama memakai Neue Montreal.
- Galeri menampilkan poster 2:3 di kiri, video 16:9 dan antarmuka 16:10 di kanan. Di HP, galeri menjadi satu kolom. Placeholder menampilkan label, rasio, dan status media. Kartu memiliki deskripsi, tautan detail, dan chip tools bila perangkatnya diketahui.
- Pengalaman memakai baris bertanggal di kiri dan detail di kanan. Rincian kontribusi dapat dibuka melalui elemen details. Aktivitas menampung pengalaman organisasi dan penghargaan.
- Tools menampilkan software dari CV sebagai chip. Kontak memakai bidang oranye selebar layar dengan judul, email, dan LinkedIn rata tengah. Teks pada aksen oranye memakai warna latar gelap. Footer kembali ke latar gelap.

## Interaksi

ID dan EN memakai susunan yang sama. Kedua tombol CV mengunduh PDF publik berbahasa Indonesia. Preferensi pengurangan gerak menonaktifkan animasi masuk dan gulir halus.
