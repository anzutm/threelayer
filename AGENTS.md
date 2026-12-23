# AGENTS.md

## Proyek

Portofolio statis Fajar Adillah untuk Design, Video, dan Code. Astro dan Tailwind CSS membangun situs. Transisi dan gulir halus memakai CSS. GSAP dan Lenis tercantum sebagai dependensi untuk evaluasi berikutnya. Target hosting adalah Cloudflare.

## Dokumen acuan

- `docs/m0-PLAN.md`: susunan halaman, isi, dan tahapan. Kerjakan satu tahap per batch.
- `DESIGN.md` mencatat token dan tampilan yang sedang dipakai. Gunakan sebagai acuan visual.
- `docs/m1-REVISI.md` merangkum hasil revisi beranda M1.
- Token di `DESIGN.md` harus sama dengan konfigurasi Tailwind. Jika token berubah, perbarui konfigurasi Tailwind pada batch yang sama.
- Situs referensi (`zul-redesign.vercel.app`) hanya acuan pola susunan dan ritme. Jangan menyalin teks, logo, nama, atau aset visualnya.

## Perintah

- `npm run dev`: server lokal di http://localhost:4321
- `npm run build`: cek hasil produksi

## Struktur

- `src/components/`: satu komponen per section
- `src/data/works.ts` memuat data karya, deskripsi terjemahan, dan placeholder media.
- `src/data/profile.ts` memuat pengalaman, pendidikan, aktivitas, software, dan kontak publik.
- `public/documents/fajar-adillah-cv.pdf` berisi CV publik yang diunduh dari Hero. Simpan nomor HP dan alamat rinci di CV pribadi.
- `src/data/i18n.ts` memuat teks antarmuka ID dan EN. Rute Indonesia dimulai dari `/` dan rute Inggris dari `/en/`.
- `src/assets/works/{design,video,code}/`: gambar, tampilkan dengan `<Image />`
- `public/videos/`: cuplikan video pendek, maksimal 25 MB per file

## Aturan kerja

- Tulis rencana singkat sebelum mengubah banyak file.
- Kerjakan satu tahap dari `docs/m0-PLAN.md`, lalu tunggu persetujuan.
- Jangan tes atau build setelah tiap perubahan kecil. Jalankan `npm run build` sekali di akhir satu batch.
- Tanya dulu sebelum menambah library.
- Jangan jalankan `npm audit fix --force`.
- Commit atau push hanya jika diminta.

## Aturan konten

- Jangan mengarang pengalaman, klien, angka, atau testimoni. Pakai `[ISI: ...]`.
- Nama yang tampil "Fajar Adillah", tanpa "Anzu".
- Karya berkarakter anime diberi label "fan art / personal project".
- AniBase hanya ditampilkan sebagai screenshot antarmuka.
