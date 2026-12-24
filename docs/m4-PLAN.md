# M4 — Paralaks saat menggulir halaman Multimedia

**Status** — Usulan, menunggu persetujuan M4.1. Berlaku untuk `/multimedia/` dan `/en/multimedia/`. Beranda, Code, dan detail karya berada di luar tahap ini.

## Pengalaman yang dituju

Saat pengunjung menggulir turun, cahaya di kanan atas tertinggal sedikit di belakang meja. Teks mengikuti guliran halaman. Di tengah halaman, gerak hanya muncul pada visual karya yang punya ruang ekstra. Gelombang kontak naik perlahan dan berhenti tepat di posisi akhirnya saat footer terlihat. Saat pengunjung menggulir balik, setiap lapisan menelusuri jalur yang sama.

Pertahankan guliran bawaan browser, tinggi satu layar untuk Hero dan penutup, serta posisi navbar, divider, angka, judul, dan tombol. Jangan menambah jeda, penguncian layar, atau indikator progres.

## Tahapan

Kerjakan satu tahap per batch. Sertakan pratinjau dan hasil pemeriksaan sebelum meminta persetujuan untuk tahap berikutnya. Jarak di bawah merupakan nilai awal dalam piksel CSS, relatif terhadap posisi normal saat menggulir turun. Nilai positif menggeser lapisan ke bawah sehingga terlihat tertinggal.

### M4.1 — Prototipe Hero

- Di `Layout.astro`, geser berkas cahaya pembuka dari 0 ke +48 px khusus Multimedia. Perluas tepi atas lapisan agar tidak muncul garis kosong. Pertahankan sapuan hangat tetap di belakang seluruh halaman.
- Di `Hero.astro`, geser pembungkus meja dari 0 ke +20 px. Meja, bayangan, robot, dan target klik monitor bergerak sebagai satu kesatuan. Pertahankan animasi internal di `PixelStudio.astro`.
- Mulai saat halaman di atas dan akhiri saat Hero keluar dari layar. Batasi gerak meja sesuai ruang ke baris lokasi. Periksa posisi awal, 25%, 50%, dan 100%, lalu gulir balik. Monitor harus tetap menuju Karya.
- **Keputusan visual** — Tinjau rekaman pendek sebelum memperluas efek ke bagian lain. Jika meja mendekati teks atau divider, kurangi jaraknya dahulu.

### M4.2 — Tentang dan Karya pilihan

- Biarkan ruang foto Tentang kosong sampai foto tersedia. Setelah tersedia, uji pergeseran isi bingkai dari −8 ke +8 px dengan posisi tengah 0.
- Di `WorkCard.astro`, coba satu pratinjau unggulan lebih dahulu. Geser hanya media yang aman dipotong dari −12 ke +12 px selama kartu melintasi layar. Sediakan kelebihan gambar minimal 12 px di setiap tepi vertikal. Lewati visual dengan teks atau antarmuka penting dekat tepi.
- Pisahkan pembungkus gerak dari animasi masuk `[data-revealed]` dan efek hover. Pastikan bingkai, caption, fokus keyboard, dan area klik tidak bergeser. Periksa jalur kembali dari detail ke Karya.

### M4.3 — Pengalaman dan Perangkat

- Gunakan robot sticky di `Experience.astro` sebagai penanda kedalaman. Uji saat rincian pekerjaan dibuka dan ditutup. Pastikan robot berhenti sebelum divider berikutnya.
- Jadikan My tools bagian tenang. Pertahankan ikon dan label dalam satu bidang agar mudah dipindai. Periksa perpindahan dari kartu terakhir ke bagian 05 tanpa lonjakan posisi.

### M4.4 — Gelombang kontak

- Di `Contact.astro`, uji pergeseran pembungkus gelombang dan robot dari +24 px ke 0 selama bagian 05 masuk layar. Akhiri saat mencapai batas gulir halaman, termasuk bila tinggi konten bertambah.
- Pertahankan siklus animasi dan warna oranye. Gunakan koordinat aktual kanvas untuk interaksi kursor. Hindari menerapkan efek sebar saat scroll di `particleSilk.ts` dua kali.
- Periksa kedua ujung gelombang, jarak ke tombol, dan garis footer. Saat mencapai bawah, Download CV dan Back to top harus terlihat bersama pada ukuran normal.

### M4.5 — Perangkat dan aksesibilitas

Terapkan batas berikut sejak prototipe, lalu periksa kembali setelah semua bagian terpasang.

| Kondisi | Gerak saat menggulir |
| --- | --- |
| Desktop mulai 52rem dengan tinggi minimal 44rem | Jarak sesuai tahap, dibatasi ruang yang tersedia |
| Layar lebih sempit | Hanya berkas cahaya Hero, maksimal +12 px |
| Layar pendek di bawah 44rem | Nonaktif |
| Pengurangan gerak, cetak, atau dukungan browser tidak memadai | Posisi normal tanpa paralaks |

Gunakan CSS scroll-driven animations dengan pemeriksaan dukungan untuk timeline dan rentang animasi. Gunakan progres linear dan hanya animasikan transformasi lapisan. Gunakan timeline yang sama untuk cahaya dan meja. Untuk penutup, pastikan titik akhir dapat dicapai meski footer berada di akhir dokumen. Bila perlu, gunakan perhitungan posisi melalui penjadwalan requestAnimationFrame yang sudah ada di `multimedia.astro`. Aktifkan satu mekanisme per lapisan. Hindari library tambahan dan loop baru saat halaman diam.

### M4.6 — Pemeriksaan akhir

- Uji ID dan EN pada 320×568, 390×844, 740×375, 768×1024, 1024×768, 1440×900, serta pembesaran 200%. Uji perubahan ukuran dan preferensi gerak ketika halaman sedang terbuka.
- Buka langsung #about, #karya, #pengalaman, dan #contact. Uji gulir cepat, arah balik, keyboard, sentuhan, serta Back to top. Pastikan navbar menandai bagian yang benar dan judul bebas dari tumpang tindih.
- Periksa pilihan jalur, bahasa, semua kartu, kembali dari detail, kedua unduhan CV, rincian pekerjaan, dan salin email di Multimedia serta Code. Pastikan komponen bersama tidak membawa paralaks ke jalur lain.
- Bandingkan rekaman performa sebelum dan sesudah pada perangkat yang sama. Periksa perubahan tata letak, frame tersendat, dan aktivitas ketika elemen keluar layar. Kurangi lapisan bila gerak mengganggu keterbacaan atau interaksi.
- Jalankan `npm run build` sekali di akhir setiap batch implementasi. Pada tahap akhir, periksa hasil produksi dan dokumentasikan rekaman gulir desktop, ponsel, serta hasil pengujian mode pengurangan gerak.
