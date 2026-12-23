# AGENTS.md

## Proyek
Website portofolio Fajar Adillah: Design, Video, dan Code.
Stack: Astro, Tailwind CSS, GSAP, Lenis. Hosting: Cloudflare.

## Dokumen acuan
- `PLAN.md`: susunan halaman, isi, dan tahapan.
- `DESIGN.md`: tampilan. Jika bertentangan soal tampilan, ikuti file ini.

## Perintah
- `npm run dev`: server lokal di http://localhost:4321
- `npm run build`: cek hasil produksi

## Struktur
- `src/components/`: satu komponen per section
- `src/data/works.ts`: data semua karya
- `src/assets/works/{design,video,code}/`: gambar, tampilkan dengan `<Image />`
- `public/videos/`: cuplikan video pendek, maksimal 25 MB per file

## Aturan kerja
- Tulis rencana singkat sebelum mengubah banyak file.
- Kerjakan satu tahap, lalu tunggu persetujuan.
- Jangan tes atau build setelah tiap perubahan kecil. Jalankan `npm run build` sekali di akhir satu batch.
- Tanya dulu sebelum menambah library.
- Jangan jalankan `npm audit fix --force`.
- Commit atau push hanya jika diminta.

## Aturan konten
- Jangan mengarang pengalaman, klien, angka, atau testimoni. Pakai `[ISI: ...]`.
- Nama yang tampil "Fajar Adillah", tanpa "Anzu".
- Karya berkarakter anime diberi label "fan art / personal project".
- AniBase hanya ditampilkan sebagai screenshot antarmuka.
