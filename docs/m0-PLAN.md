# Plan Website Portofolio: Fajar Adillah

Status: draf, menunggu persetujuan

## 1. Tujuan
Portofolio untuk menampilkan karya Design, Video, dan Code. Pengunjung cepat tahu siapa Fajar, bisa apa, dan cara menghubungi.

## 2. Susunan halaman

| No | Section | Isi | Latar |
|----|---------|-----|-------|
| 1 | Hero | nama, peran, satu kalimat, dua tombol | gelap + gradient blur |
| - | Strip berjalan | Poster · Typography · Editing · Motion · Web | terang |
| 2 | Design | poster, tipografi, campaign | terang |
| 3 | Video | satu video utama, daftar video lain | gelap |
| 4 | Code | AniBase dan proyek lain | gelap + glow ungu |
| 5 | Tentang | cerita, software, pengalaman | terang |
| 6 | Kontak | email, WhatsApp, media sosial | gradient ungu ke hitam |

Halaman detail karya: judul, tahun, peran, tools, latar, proses, hasil, karya berikutnya.

Selama pengerjaan, semua section tampil dengan placeholder. Sebelum online, section yang belum punya karya asli (misalnya Video) disembunyikan.

## 3. Warna

| Nama | Hex | Pemakaian |
|------|-----|-----------|
| Carbon Black | `#0F1417` | latar gelap, teks di latar terang |
| Soft Gray | `#EBEBED` | latar terang, teks di latar gelap |
| Royal Purple | `#6045F4` | tombol, blok warna, glow |
| Neon Mint | `#53E6D4` | aksen kecil, hover, link di latar gelap |

Aturan keterbacaan:
- Mint tidak dipakai untuk teks di latar terang (kontras sangat rendah).
- Ungu tidak dipakai untuk teks kecil di latar hitam.
- Teks di atas tombol ungu memakai Soft Gray.

## 4. Gaya

Acuan:
- **elevd:** judul grotesk besar dan rapat, blok terang dan gelap bergantian, garis pemisah tipis, gambar bersudut bulat, angka tahun samar di belakang judul.
- **MagUSD:** hero di tengah, gradient blur, tombol pil, jendela kode (untuk section Code).
- **Karya sendiri:** huruf raksasa di belakang objek dan tekstur grain tipis.

Gradient blur: hanya di Hero, Code, dan Kontak. Perpaduan ungu dan mint di atas hitam.

Glass: hanya di navigasi, label kategori, dan keterangan di atas gambar.

```css
.glass {
  background: rgb(235 235 237 / 0.08);
  border: 1px solid rgb(235 235 237 / 0.14);
  backdrop-filter: blur(14px);
}
```

## 5. Huruf
- Judul dan teks: Inter Tight
- Kode: JetBrains Mono

## 6. Animasi
- Hero: tiga layer (Design, Video, Code) menyatu saat di-scroll
- Design: galeri bergeser ke samping
- Video: bingkai membesar
- Code: baris kode muncul, lalu berganti ke tampilan aplikasi
- Lainnya: teks dan gambar muncul halus
- Animasi dimatikan jika perangkat meminta "reduce motion"

## 7. Teknologi
Astro, Tailwind CSS, GSAP (ScrollTrigger), Lenis. Hosting di Cloudflare.

## 8. Catatan konten
- Poster berkarakter anime diberi label "fan art / personal project".
- AniBase menampilkan antarmukanya saja, tanpa akses publik ke video.
- Tanda "Anzu" tidak dipakai di website; poster lama perlu diekspor ulang bila ingin bersih.

## 9. Tahapan
- [ ] Setujui plan
- [ ] Buat template langsung di kode, dengan placeholder gambar, video, dan teks (HP dan desktop)
- [ ] Tambah animasi
- [ ] Ganti placeholder dengan karya asli
- [ ] Tes di HP dan online
