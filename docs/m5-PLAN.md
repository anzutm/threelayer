# M5 · Ritme animasi Multimedia

**Status** — M5.1 sampai M5.3 diterapkan secara lokal. [Audit M5.4](m5-AUDIT.md) selesai di Chromium lokal. Uji perangkat fisik, pembaca layar dan tinjauan pemilik masih terbuka. Kerjakan satu batch per persetujuan.

**Tujuan** — Pengunjung sempat melihat urutan judul, deskripsi dan karya meski berhenti di tepi layar, menggulir cepat, atau memakai tautan bagian. Teks yang sudah terbaca tetap terlihat. Tautan langsung, fokus keyboard dan gulir sentuh tetap responsif.

**Cakupan** — [Multimedia](../src/pages/multimedia.astro) dan [versi Indonesia](../src/pages/id/multimedia.astro). Pertahankan kisi, konten, potret, warna akhir, slug dan perilaku kembali ke kartu dari [M4](m4-PLAN.md). Gunakan GSAP, ScrollTrigger, Lenis dan API browser yang sudah tersedia. Beranda, Code, arsip dan detail hanya masuk pemeriksaan regresi.

## M5.1 · Pemicu dan navigasi

**Prioritas pertama.** Ulangi [audit M4](m4-AUDIT.md) pada versi lokal terbaru sebelum mengubah kode. [AboutProcess](../src/components/AboutProcess.astro) sudah memiliki perubahan lokal yang membatasi animasi pada ikon. Pertahankan dan verifikasi hasilnya.

- Di [multimediaMotion.ts](../src/components/multimediaMotion.ts), bedakan elemen yang baru menyentuh layar, sudah cukup terlihat, dan dilewati saat navigasi. Tandai elemen selesai hanya setelah animasi dimulai atau konten sengaja ditampilkan utuh.
- Uji pemicu awal saat separuh tinggi judul terlihat dan saat bagian atas gambar kartu sudah cukup terlihat. Ukur terhadap tinggi layar untuk kartu yang lebih tinggi dari viewport. Sesuaikan berdasarkan rekaman. Hindari menyembunyikan kembali teks yang sudah terbaca.
- Di [SelectedGallery](../src/components/SelectedGallery.astro), periksa visibilitas poster terhadap layar dan area geser horizontal. Poster di luar area pandang menunggu hingga benar-benar terlihat.
- Saat pengunjung memilih bagian lewat menu atau Hero, lewati animasi bagian perantara. Jika guliran dibatalkan, lanjutkan pengamatan dari posisi aktual. Pertahankan tampilan langsung untuk tautan berfragmen, fokus keyboard dan pemulihan posisi dari detail.

| Uji dari audit | Syarat lulus |
| --- | --- |
| Berhenti 1,2 detik ketika baru 5 px judul atau 4 px kartu terlihat | Efek belum habis. Setelah dilanjutkan, animasi berjalan sekali dan selesai meski guliran berhenti. |
| Gulir bolak-balik saat blok proses terlihat 34–37% | Teks tetap terlihat dan tidak bergeser. Ikon cukup bermain sekali. |
| Tekan Lihat karya, lalu gulir kembali ke Tentang | Karya tepat di bawah navbar. Animasi Tentang masih tersedia saat benar-benar dikunjungi. |
| Geser tiga poster pada lebar 390 px | Poster ketiga tidak terpicu sebelum masuk area pandang. Geser dan fokus tetap lancar. |
| Gulir cepat, balik arah, pindah fokus atau aktifkan pengurangan gerak | Tidak ada elemen kosong, redup permanen, atau diputar ulang saat sudah selesai. |

**Bahan tinjauan** — Rekaman sebelum dan sesudah untuk gulir biasa, jeda di tepi layar dan klik Lihat karya. Sertakan satu rekaman geser poster di ponsel. Tinjau sebelum M5.2.

### Hasil lokal M5.1

- Audit awal pada 1280 × 720 dan 390 × 844 mengulang masalah pemicu di tepi layar dan animasi Tentang saat menuju Karya. Pembanding memakai commit `7dfb815`.
- IntersectionObserver mengamati judul pada 50%, ikon proses pada 35%, dan gambar saat separuh lebar serta setidaknya 15% dari tinggi gambar atau layar yang lebih pendek terlihat. Menu dan tautan bagian menunda pengamatan sampai gulir selesai atau terhenti.
- Agar konten yang mulai terbaca tetap stabil, sapuan judul bagian mempertahankan huruf terlihat. Efek kartu hanya mengubah opasitas gambar dari 70% ke 100%. Jeda awal dan urutan label Video tetap untuk tinjauan M5.2.
- Build menghasilkan 24 halaman. Chromium ID dan EN lulus pada 320, 390, 768 dan 1440 px untuk jeda tepi, kembali ke Tentang, fokus, gulir balik dan pengurangan gerak. Ambang 34–37% diuji juga pada 640 dan 844 px tanpa pemotongan teks. Simulasi geser mengonfirmasi poster menunggu giliran. Uji menu, gulir yang diinterupsi, tujuan tautan detail, CV, rincian kerja dan salin email dengan clipboard simulasi lulus.
- Rekaman perbandingan mencakup gulir biasa, jeda, klik Lihat karya dan geser poster. Pengujian perangkat fisik, pembaca layar dan zoom browser 200% tetap dijadwalkan di M5.4.

## M5.2 · Urutan judul, deskripsi dan galeri

Gunakan momen 6,75–8 detik pada rekaman Aren sebagai acuan urutan visual. Mulai dari satu bagian, Karya, agar perubahannya mudah dibandingkan.

1. Pertahankan sapuan [judul](../src/components/SectionHeading.astro). Selaraskan label Video dengan deskripsi agar perhatian jatuh pada judul lebih dulu.
2. Tinjau jeda awal 440 ms dan opasitas awal 70% setelah M5.1 pada [kartu](../src/components/WorkCard.astro) dan [CSS Multimedia](../src/styles/multimedia.css). Kurangi waktu gambar tampak gelap. Hitung jeda dari posisi dalam baris yang terlihat.
3. Uji urutan saat judul dan kartu memasuki layar bersamaan maupun terpisah. Selesaikan animasi seketika saat kartu menerima fokus. Periksa keselarasan dengan Pengalaman dan Perangkat tanpa mengubah judul dua warna Kontak.

**Lulus bila** judul terbaca sebelum label kategori menarik perhatian, gambar pertama tidak tertahan redup, dan susunan satu kolom tidak mewarisi jeda baris desktop. Tinjau rekaman kecepatan normal dan cuplikan per frame.

### Hasil lokal M5.2

- Label Video dan deskripsi mulai bersamaan setelah 280 ms. Video pertama yang masuk bersama judul mulai setelah 360 ms dengan opasitas 85%. Jeda 0, 80 dan 140 ms hanya berlaku bagi gambar yang muncul bersamaan dalam satu baris.
- Build menghasilkan 24 halaman. Chromium ID dan EN pada lebar 320, 390, 768 dan 1440 px memverifikasi waktu masuk, fokus langsung dan pengurangan gerak. Rekaman perbandingan desktop dan ponsel mencakup guliran biasa dan jeda setelah judul.

## M5.3 · Peralihan latar galeri

Galeri mengisi sekitar separuh tinggi halaman pada dua ukuran yang diaudit. Bandingkan versi M5.2 dengan satu variasi pendar Ember di belakang konten saat pengunjung beralih dari video, melewati poster, menuju fotografi. Gunakan lapisan yang tersedia. Biarkan warna media tetap asli. Hubungkan perubahan opasitas ke posisi gulir dua arah dan pertahankan gelombang penutup M4.3.

**Lulus bila** posisi yang sama menghasilkan intensitas yang sama ketika gulir dibalik, tulisan tetap kontras dan tidak ada kilatan saat ukuran layar berubah. Bandingkan hasil pada posisi gulir yang sama. Pertahankan latar M5.2 jika variasi baru mengganggu karya.

### Hasil lokal M5.3

- Variasi pendar dipertahankan. Lapisan di belakang konten naik dari 0 hingga 85% lalu memudar mengikuti posisi Desain dan Fotografi. Pendar Pengalaman dan gelombang penutup tetap terpisah dari gerak galeri.
- Perbandingan 1280 × 720 dan 390 × 844 memakai lintasan gulir dan posisi yang sama. Sampel 184 × 170 px di dalam poster pertama identik sebelum dan sesudah. Cuplikan ini memperlihatkan perbedaan visual tanpa mengukur laju bingkai perangkat.
- Build menghasilkan 24 halaman. Chromium ID dan EN pada lebar 320, 390, 768, 844 dan 1440 px menunjukkan opasitas yang sama saat arah gulir dibalik, gelombang akhir tampil penuh dan pengurangan gerak menonaktifkan pendar. Saat ukuran desktop berubah antara 1170 dan 1280 px di tengah galeri, lapisan tidak berkedip ke nol.
- Uji keyboard, menu, tautan gambar dan detail, CV serta rincian pekerjaan lulus. Salin email memakai simulasi clipboard. Pengujian perangkat fisik dan performa tetap dijadwalkan pada M5.4.

## M5.4 · Pengujian akhir dan performa

- Ulangi seluruh skenario M5.1 pada ID dan EN. Periksa 320, 390, 768 dan 1440 px, orientasi mendatar, zoom browser 200%, perangkat sentuh dan pembaca layar. Bedakan hasil simulasi dan perangkat fisik.
- Bandingkan rekaman performa sebelum dan sesudah di browser, perangkat, ukuran dan jalur gulir yang sama. Catat frame tersendat, tugas panjang dan perubahan tata letak saat membuka rincian pekerjaan atau memuat gambar.
- Verifikasi pilihan jalur, perpindahan bahasa, menu dan Escape, fokus, tautan semua kartu, kembali dari detail, CV Hero dan footer, tanggal pengalaman, salin email di kedua jalur, dan navigasi tanpa JavaScript. Ubah preferensi pengurangan gerak saat halaman terbuka.

**Keluaran** — Catatan lulus, gagal dan belum diuji beserta bukti. Laporkan keterbatasan pengujian dan minta tinjauan sebelum publikasi.

## Aturan setiap batch

Simpan pembanding awal pada 1280 × 720 dan 390 × 844. Setelah implementasi, perbarui status rencana, README dan DESIGN sesuai perubahan produk. Sinkronkan token dengan tema Tailwind bila ada perubahan. Jalankan `npm run build` sekali di akhir batch implementasi, lalu periksa hasil melalui `npm run preview`. Tunggu persetujuan sebelum batch berikutnya. Commit dan push hanya atas permintaan.
