# M4 · Koreografi gerak Multimedia

**Status** — M4.1, M4.2 dan M4.3 diterapkan secara lokal. Menunggu tinjauan pemilik.

**Tujuan** — Arahkan mata dari nama Fajar Adillah Darwis ke karya melalui sapuan warna dan kemunculan elemen berurutan. Pertahankan kisi Swiss Editorial, tipografi, potret asli beserta motion blur, serta warna akhir ThreeLayer.

**Cakupan** — Halaman [Multimedia](../src/pages/multimedia.astro) dan [versi ID](../src/pages/id/multimedia.astro). Beranda, Code dan arsip tetap seperti sekarang. Detail Multimedia mengembalikan fokus ke karya asal. Uji semua jalur yang terhubung.

## Acuan gerak

Rekaman pemilik atas [Aren](https://www.aren.com/?ref=onepagelove) berdurasi sekitar 24 detik. Waktu berikut menunjuk momen dalam rekaman. Kecepatan guliran pengunjung dapat berbeda.

| Waktu | Yang terlihat | Adaptasi untuk ThreeLayer |
| --- | --- | --- |
| 00:03–00:04 | Warna menyapu huruf dari kiri ke kanan, gambar menyusul | Nama tetap di tempat. Potret dan keterangan masuk bertahap. |
| 00:06–00:08 | Judul, deskripsi, lalu kartu muncul berurutan | Gulir memicu satu urutan pendek yang selesai sendiri meski pengunjung berhenti. |
| 00:08–00:11 | Latar beralih dari biru ke terang | Pendar Ember berpindah intensitas di atas kanvas gelap. |
| 00:11–00:13 | Angka bergulir per kolom | Uji pada tahun pengalaman dengan tanggal asli tetap terbaca. |
| 00:14–00:17 | Kartu muncul bergiliran, sorotan berpindah mengikuti penunjuk | Terapkan pada kelompok karya, lengkap dengan fokus keyboard. |
| 00:20–00:23 | Media mengantar pengunjung ke footer | Akhiri dengan gelombang Ember yang sudah tersedia. |

## M4.1 · Prototipe Hero dan judul Tentang

**Keputusan pertama** — Nilai apakah sapuan warna terasa tepat sebelum menerapkannya ke seluruh halaman. Bandingkan rekaman versi lokal saat ini dan prototipe pada lebar yang sama.

1. Di [Hero](../src/components/Hero.astro), ganti gerak naik huruf dengan sapuan warna di posisi akhir. Uji merah tua, oranye Ember, lalu krem. Pertahankan DARWIS dalam oranye pada akhir animasi. Jaga spasi, kerning, pemenggalan dan nama aksesibel utuh.
2. Uji pembuka tanpa tirai logo agar sapuan pertama langsung terlihat. Potret berkembang di belakang nama, kemudian profesi, deskripsi dan tautan muncul. Semua tautan langsung dapat digunakan. Fokus keyboard menampilkan keadaan akhir seketika.
3. Di [SectionHeading](../src/components/SectionHeading.astro), aktifkan prototipe hanya untuk Tentang. Mulai ketika judul masuk layar. Hentikan efek naik dan mask lama pada judul tersebut agar satu elemen hanya punya satu animasi masuk.
4. Mulai dari jeda 30 ms per huruf dan durasi 600 ms yang sudah dipakai Hero. Targetkan seluruh sapuan nama sekitar satu detik. Sesuaikan berdasarkan rekaman prototipe. Nilai ini merupakan titik awal pengujian.

**Lulus bila** nama terlihat stabil tanpa lompatan, sorotan terbaca sebagai satu gelombang, dan judul Tentang selesai saat gulir berhenti. Gulir balik serta perpindahan fokus tidak mengulang pembuka. Tinjau ID dan EN sebelum menyetujui M4.2.

### Hasil lokal M4.1

- Tirai dihapus. Nama memakai sapuan 600 ms per huruf dengan selang 30 ms. Judul Tentang dipicu sekali dengan ScrollTrigger. Judul lain tetap memakai gerak sebelumnya.
- Build menghasilkan 24 halaman. Chromium memeriksa kedua bahasa pada lebar 320, 390, 768 dan 1440 px. Rekaman sebelum dan sesudah pada 390 dan 1280 px menunjukkan tinggi serta posisi akhir blok nama tetap sama.
- Pemeriksaan mencakup gulir balik, fokus, menu, tautan langsung, preferensi gerak, tampilan tanpa JavaScript, rute detail, tautan kembali, berkas CV dan rincian kerja. Uji salin email memakai clipboard simulasi.
- Penilaian pemilik, perangkat fisik, pembaca layar dan pembesaran browser 200% masih menunggu.

## M4.2 · Judul dan galeri

- Terapkan pola yang disetujui ke Karya, Pengalaman dan Perangkat. Pertahankan perlakuan dua warna pada judul Kontak.
- Atur [WorkCard](../src/components/WorkCard.astro) dan [SelectedGallery](../src/components/SelectedGallery.astro) per baris yang terlihat. Judul mendahului deskripsi, lalu visual tampil berurutan dari kiri ke kanan. Di ponsel, ikuti urutan vertikal dan pertahankan geser horizontal poster.
- Ganti animasi masuk lama yang bertumpuk. Pertahankan zoom panorama dan pinning hanya jika transisi ke bio tetap nyaman. Gunakan sorotan Ember ringan pada hover perangkat berpenunjuk presisi. Fokus keyboard langsung terlihat.

**Lulus bila** gulir cepat tidak meninggalkan kartu kosong, fokus selalu terlihat, dan kembali dari detail mempertahankan posisi serta kartu yang dituju.

### Hasil lokal M4.2

- Sapuan warna aktif pada empat judul bagian. Deskripsi menyusul setelah 280 ms. Kartu naik 14 px dengan jeda 80 ms antarposisi dalam baris. Fokus langsung menuntaskan animasi kartu.
- Tautan kembali dari detail Multimedia menargetkan ID karya. Deklarasi transisi di kepala dokumen menjaga transisi saat kembali. Uji Motion Logo mengembalikan fokus ke kartu di bawah navbar pada lebar 390 dan 1280 px.
- Build menghasilkan 24 halaman. Chromium menguji ID dan EN pada 320, 390, 768 dan 1440 px. Pemeriksaan mencakup judul, urutan kartu, gulir cepat, pengurangan gerak, keyboard, menu, tujuan kembali semua detail, berkas CV dan rincian kerja. Geser poster diuji lewat simulasi sentuh, salin email lewat simulasi clipboard.
- Rekaman perbandingan dibuat pada 390 dan 1280 px. Penilaian pemilik, perangkat fisik, pembaca layar dan pembesaran browser 200% masih menunggu.

## M4.3 · Pengalaman, latar dan penutup

- Uji guliran digit pada salinan dekoratif tahun di [TimelineEntry](../src/components/TimelineEntry.astro). Pertahankan teks periode asli dari [profil](../src/data/profile.ts) untuk pembaca layar dan salin teks. Jika digit mengganggu pembacaan atau bersaing dengan robot, cukup gunakan sapuan warna.
- Ubah opasitas lapisan gradasi Ember mengikuti posisi bagian. Pertahankan kontras teks dan warna asli karya. Akhiri dengan gelombang footer yang tersedia. Hindari penambahan video dan gambar baru.

**Lulus bila** tanggal selalu akurat, latar tidak berkedip saat arah gulir berubah, serta email, CV dan tautan footer mudah digunakan.

### Hasil lokal M4.3

- Digit dekoratif mengulang angka asli sambil bergerak naik sekali. Periode mengikuti kapitalisasi profil dan tahun tetap utuh saat dipilih atau dibaca melalui struktur aksesibilitas Chromium.
- Pendar di belakang Pengalaman meredup menuju Kontak. Gelombang SVG lama naik dan mencapai opasitas penuh di footer. Membuka rincian pekerjaan memperbarui posisi pemicu.
- Build menghasilkan 24 halaman. Pada 320, 390, 768 dan 1440 px di ID dan EN, pemeriksaan teks periode, gulir bolak-balik, footer, keyboard dan pengurangan gerak lulus. Pengujian tambahan mencakup tautan langsung, tanpa JavaScript, warna paksa, rincian pekerjaan, CV, tautan detail dan salin email dengan clipboard simulasi.
- Rekaman perbandingan dibuat pada 390 dan 1280 px. Pemeriksaan perangkat fisik, pembaca layar dan zoom browser 200% masih tertunda.

## Aturan implementasi dan pengujian per batch

- Pakai GSAP dan ScrollTrigger yang tersedia di [multimediaMotion.ts](../src/components/multimediaMotion.ts). Gunakan pemicu sekali untuk teks dan kartu. Ikat hanya gerakan kontinu seperti paralaks dan perubahan latar ke posisi gulir. Pertahankan Lenis untuk roda mouse dan gulir bawaan untuk sentuhan serta keyboard.
- Tampilkan konten utuh tanpa JavaScript, saat pengurangan gerak aktif, serta saat membuka tautan langsung ke bagian. Bersihkan animasi dan gaya sementara ketika preferensi atau lebar layar berubah.
- Uji ID dan EN pada 320, 390, 768 dan 1440 px, pembesaran 200%, keyboard, sentuhan, gulir cepat, menu dan Escape. Periksa posisi navbar, perpindahan bahasa, unduhan CV, semua tautan kartu, tujuan kembali, rincian kerja dan salin email di kedua jalur.
- Bandingkan rekaman desktop dan ponsel dengan versi sebelumnya. Periksa keterbacaan, pergeseran tata letak dan kelancaran pada perangkat fisik bila tersedia. Catat pengujian yang masih tertunda.
- Perbarui README, DESIGN dan status rencana sesuai hasil. Sinkronkan perubahan token dengan tema Tailwind. Jalankan `npm run build` sekali di akhir setiap batch implementasi dan periksa hasil produksi. Tunggu persetujuan sebelum batch berikutnya. Commit dan push hanya atas permintaan.
