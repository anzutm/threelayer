# Revisi visual beranda

Dokumen ini melengkapi `DESIGN.md` alpha-4 dan `PLAN.md`. Jika ada yang bertentangan, ikuti `DESIGN.md` untuk token dan `REVISI.md` untuk komposisi.

## Latar

Hasil awal sudah memiliki dasar yang baik: Hero tiga kartu bertumpuk, monokrom, eyebrow bernomor, dan kuning hanya untuk CTA. Revisi ini tidak mengubah dasar tersebut. Yang diubah adalah hierarki, indeks bidang, placeholder, dan penggunaan kuning.

## Perubahan 1: judul dua tone

Judul section dan Hero memakai dua warna dalam satu judul.
- Baris pertama: `neutral` (#F2F0EA).
- Baris kedua: `muted` (#8A8A8F).
- Font: Neue Montreal, berat 500, ukuran `headline`.

Contoh:
- Hero: "Desain yang terbaca." / "Video yang terasa. Kode yang jalan."
- Tentang: "Saya bekerja di tiga bidang." / "Desain, video, dan kode saling mengisi."
- Karya: "Karya pilihan." / "[ISI: Satu kalimat tentang karya]"
- Kontak: "Mari ngobrol." / "[ISI: Pengantar untuk proyek atau kolaborasi]"

Teks di atas adalah contoh. Ganti dengan kalimat asli dari Fajar bila sudah tersedia. Jangan memakai kalimat generik seperti "passionate creator".

## Perubahan 2: indeks bidang sebagai tipografi besar

Strip tiga kotak dengan panah diganti dengan tiga kata besar yang menjadi navigasi sekaligus pameran.

- Susunan: tiga baris bertumpuk, rata kiri. Setiap baris berisi satu kata: *Design*, *Video*, *Code*.
- Ukuran: `display` atau setengahnya, Neue Montreal, berat 500.
- Garis pemisah `border` tipis antar baris.
- Di kanan setiap baris: nomor kecil (`01`, `02`, `03`) dengan eyebrow.
- Saat hover atau fokus: baris berubah ke `neutral`, dan preview karya muncul di sisi kanan. Tanpa hover (layar sentuh), preview tidak tampil, tautan tetap berfungsi.
- Saat diklik: menuju kategori di galeri.

## Perubahan 3: placeholder solid

Semua placeholder dashed diganti.

- Latar: `surface` (#141416).
- Label kecil di tengah dengan eyebrow, berisi rasio dan status. Contoh: "Poster 2:3, menunggu aset" atau "Video 16:9, menunggu cuplikan".
- Tanpa garis putus-putus. Tanpa ikon.
- Rasio tetap sesuai DESIGN.md.

## Perubahan 4: kuning sebagai satu titik

- Blok Kontak tidak lagi berupa panel kuning penuh. Kontak memakai latar `background` dengan garis `border` di atas.
- Satu titik kuning: titik akhir pada judul "Mari ngobrol." Sisa judul tetap `neutral`.
- Email memakai `neutral`, berat 500. Garis bawah email memakai `primary` saat hover.
- Tombol utama di Hero tetap kuning, karena itu satu-satunya CTA utama.

## Perubahan 5: metadata seperti lembar kredit

Setiap kartu karya menampilkan metadata dalam baris kecil dengan label dan nilai.

- Label (`Peran`, `Tools`, `Tahun`) memakai `muted`, label kecil.
- Nilai memakai `neutral`, ukuran `label`.
- Pemisah antar pasangan memakai spasi tetap, bukan titik atau ikon.

## Aturan yang tidak berubah

- Token warna dan tipografi mengikuti `DESIGN.md` alpha-4.
- Space Grotesk hanya untuk nama Hero, eyebrow, dan kode.
- Neue Montreal untuk judul, kartu, navigasi, tombol, dan isi.
- Rasio media 2:3, 16:9, dan 16:10.
- Animasi ditunda ke tahap 5 di `PLAN.md`.

## Yang dihindari

- Kartu berisi ikon dengan urutan tiga kolom yang identik.
- Gradien, blob, atau efek kaca tanpa fungsi.
- Kalimat generik dan klise.
- Animasi yang hanya dekorasi.
- Placeholder dashed atau kotak kosong tanpa label.

## Prompt untuk agent

```
Acuan: @AGENTS.md, @DESIGN.md (alpha-4), @PLAN.md, @REVISI.md
Tujuan: Terapkan REVISI.md pada beranda. Kerjakan langsung, lalu laporkan.
Fokus: template Astro, Tailwind CSS, CSS/JS tampilan. Jangan sentuh backend.

Pekerjaan:
1. Judul section dan Hero memakai dua tone: baris pertama neutral, baris kedua muted, Neue Montreal 500.
2. Indeks bidang: ganti strip kotak dengan tiga baris tipografi besar (Design, Video, Code). Hover atau fokus memunculkan preview di kanan. Di layar sentuh, tautan tetap berfungsi tanpa preview.
3. Placeholder: ganti semua dashed box dengan latar surface dan label rasio serta status di tengah.
4. Kontak: hapus panel kuning penuh. Pakai latar background dan garis border di atas. Satu titik kuning hanya pada akhir judul "Mari ngobrol.".
5. Metadata karya: label muted, nilai neutral, dipisah spasi tetap.
6. Samakan semua token dengan DESIGN.md alpha-4. Hapus referensi JetBrains Mono. Daftarkan Neue Montreal 400 dan 500 dengan font-display: swap.

Batasan:
- Jangan menambah library.
- Jangan menyalin teks, logo, atau aset dari situs referensi.
- Gunakan [ISI: ...] untuk semua konten yang belum ada.
- Jangan commit atau push.

Verifikasi:
- Jalankan npm run build sekali di akhir.
- Periksa di dev server pada HP dan desktop.

Laporan akhir:
- Daftar file yang berubah
- Hasil npm run build
- Status font
- Bagian yang belum bisa diselesaikan
```
