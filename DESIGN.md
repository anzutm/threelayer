---
version: alpha
name: Fajar Adillah Portfolio
description: Portofolio Design, Video, dan Code. Tipografi besar, blok gelap-terang, gradient blur, sedikit glass.
colors:
  primary: "#6045F4"
  secondary: "#53E6D4"
  neutral: "#EBEBED"
  background: "#0F1417"
  surface: "#171E22"
typography:
  display:
    fontFamily: Inter Tight
    fontSize: 7rem
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: -0.04em
  headline:
    fontFamily: Inter Tight
    fontSize: 3.5rem
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.03em
  title:
    fontFamily: Inter Tight
    fontSize: 1.5rem
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: Inter Tight
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Inter Tight
    fontSize: 0.8125rem
    fontWeight: 500
    lineHeight: 1.2
  code:
    fontFamily: JetBrains Mono
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.7
rounded:
  sm: 8px
  md: 16px
  lg: 24px
  full: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  section: 160px
motion:
  quick:
    duration: 200ms
    timingFunction: ease-out
  reveal:
    duration: 800ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
components:
  page-dark:
    backgroundColor: "{colors.background}"
    textColor: "{colors.neutral}"
    typography: "{typography.body}"
  section-light:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.background}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 16px
  button-primary-hover:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.background}"
  card-work:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.neutral}"
    rounded: "{rounded.md}"
  code-window:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    typography: "{typography.code}"
    rounded: "{rounded.lg}"
    padding: 24px
---

## Overview

Portofolio pribadi Fajar Adillah untuk tiga bidang: Design, Video, dan Code. Karya adalah bintangnya, website hanya bingkai. Nuansanya percaya diri, rapi, dan editorial: judul sangat besar, ruang lega, blok gelap dan terang bergantian.

## Colors

- **Primary (#6045F4):** ungu untuk tombol, blok warna, dan glow.
- **Secondary (#53E6D4):** mint untuk aksen kecil, hover, dan teks kode di latar gelap.
- **Neutral (#EBEBED):** latar section terang dan teks di latar gelap.
- **Background (#0F1417):** latar gelap utama.
- **Surface (#171E22):** kartu dan jendela kode.

Gradient blur memadukan primary dan secondary dengan blur 120px, opacity 35 sampai 55%. Hanya di Hero, Code, dan Kontak.

## Typography

Inter Tight untuk semua teks, JetBrains Mono khusus kode. Di layar HP, display menjadi 3.5rem dan headline 2.25rem.

## Layout

Grid 12 kolom di desktop dan 4 kolom di HP, lebar konten maksimal 1280px. Jarak antar section 160px di desktop dan 96px di HP. Urutan: Hero, strip berjalan, Design, Video, Code, Tentang, Kontak.

## Elevation & Depth

Kedalaman dibuat dari perbedaan warna latar, garis tipis, dan gradient blur, bukan bayangan tebal.

Glass hanya untuk navigasi, label kategori, dan keterangan di atas gambar: latar neutral 8%, border neutral 14%, backdrop blur 14px. Sediakan latar surface solid jika backdrop-filter tidak didukung.

## Shapes

Tombol dan navigasi berbentuk pil. Gambar dan kartu memakai sudut 16px, jendela kode 24px. Poster ditampilkan utuh sesuai rasio aslinya, tidak dipotong.

## Motion & Micro-interaction

- **Hero:** tiga layer (Design, Video, Code) menyatu saat di-scroll.
- **Design:** galeri bergeser ke samping.
- **Video:** bingkai membesar.
- **Code:** baris kode muncul, lalu berganti ke tampilan aplikasi.
- **Lainnya:** teks dan gambar muncul halus (token reveal), hover memakai token quick.

Matikan animasi jika `prefers-reduced-motion` aktif. Video otomatis selalu mute.

## Voice & Content Strategy

Bahasa santai tapi profesional, kalimat pendek, sudut pandang "saya". Setiap karya mencantumkan peran dan tools. Karya berkarakter anime diberi label "fan art / personal project". Tanda "Anzu" tidak dipakai di website.

## Components

- **button-primary:** aksi utama, satu per area.
- **card-work:** gambar penuh, label glass di atasnya, judul muncul saat hover dan selalu terlihat di HP.
- **code-window:** dipakai di section Code.
- **section-light:** Design dan Tentang.

## Do's and Don'ts

- Do: beri ruang kosong yang lega di sekitar karya.
- Do: pakai mint hanya sebagai aksen kecil.
- Don't: menulis teks mint di latar terang.
- Don't: menulis teks kecil ungu di latar gelap.
- Don't: menumpuk glass di atas glass.
- Don't: memakai karakter anime sebagai elemen bingkai website.
