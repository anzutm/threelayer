# Batch penyempurnaan ThreeLayer

**Status** — B0–B6 tersimpan di commit `66ae9b2`. Catatan dan tangkapan layar berikut mendokumentasikan versi sebelum penyempurnaan fotografi. [Baseline B0](baseline/B0.md) tersedia.

Cakupan meliputi beranda, Multimedia, Code, dan detail karya dalam bahasa Indonesia dan Inggris. Landasan kerja berasal dari [audit awal](../.unslop-anything/visits/audit-threelayer.md), [panduan visual](../DESIGN.md), dan [panduan kerja](../AGENTS.md).

## Kondisi setelah B6

Multimedia memakai grid Swiss Editorial, menu layar penuh, potret Hero, potret Fajar dan empat sampul lokal. Nama software menjadi elemen utama pada kisi perangkat kerja. Daftar karya, kelompok software serta URL CV berasal dari [data proyek](../src/data/). [Panduan visual](../DESIGN.md) dan [daftar pemeriksaan](m1-REVISI.md#pemeriksaan-versi-aktif) menjadi acuan perubahan baru.

## Arah awal B0–B6

Pertahankan identitas Noir Ember, skala konten yang ringkas, aksen piksel, rute publik, dan isi yang telah dikonfirmasi. Prioritaskan galeri karena sampul sementara masih menyembunyikan karakter karya Fajar. Pertahankan divider aktif dan robot linimasa. Konten mengikuti gulir bawaan, dengan posisi dan opasitas stabil.

## Urutan batch

| Batch | Pekerjaan | Skill | Kriteria selesai |
| --- | --- | --- | --- |
| **B0 · Baseline** | Catat perubahan lokal, kondisi build, tangkapan layar, dan alur utama. Uji ulang fokus keyboard, ID/EN, unduhan CV, salin email, rute detail, tautan kembali, dan layar sempit. Pisahkan regresi yang terbukti dari daftar usulan. | `unslop-anything`, `design-taste-frontend` | Ada baseline per templat dan daftar temuan berprioritas. Perubahan lokal pengguna tercatat. |
| **B1 · Fondasi visual** | Samakan ritme judul, metadata, jarak bagian, tinggi kontrol, dan batas lebar di beranda, kedua jalur, dan detail. Rapikan token yang memiliki fungsi sama. Cek kontras di bagian cahaya paling terang. | `tailwind-design-system`, `taste-style-type`, `taste-style-space`, `taste-style-signal` | CTA utama mudah dikenali. Pembesaran 200% dan lebar 320 px tidak memotong teks atau kontrol. Token yang berubah sinkron dengan DESIGN.md. |
| **B2 · Beranda dan Hero** | Perjelas pilihan Multimedia dan Code di layar pertama. Seimbangkan bobot nama dan meja, arah cahaya, serta ruang kosong. Tinjau proporsi logo di navbar dan detail meja, lampu, monitor, dan robot. | `design-taste-frontend`, `taste-brand-mark`, `taste-illustrate`, `taste-style-workspace`, `taste-style-objects`, `taste-style-character`, `taste-mascot` | Dua jalur langsung terbaca di ponsel dan desktop. Meja tetap menyatu dengan Hero dan monitor membuka Karya lewat klik, Enter, dan sentuhan. |
| **B3 · Galeri dan detail karya** | Tetapkan crop, urutan bukti visual, label peran, dan cara menampilkan media di kartu serta detail. Mulai dari satu karya Multimedia dan HIMATIK di Code. Gunakan gambar proyek terkonfirmasi jika tersedia. Pertahankan label sampul sementara saat aset belum tersedia. | `taste-image-direction`, `taste-style-photographic`, `taste-style-print`, `taste-illustrate`. `imagegen` hanya untuk ilustrasi dekoratif orisinal jika ada kebutuhan yang jelas. | Kartu dan detail menunjukkan proyek yang sama. Rasio, teks alternatif, kontribusi, dan tautan kembali diverifikasi. Ilustrasi dekoratif tidak digunakan sebagai bukti hasil klien. |
| **B4 · About, Experience, Tools, dan Contact** | Sinkronkan hierarki bio, tanggal, pendidikan, dan kontribusi. Tinjau linimasa, robot, ritme kelompok Tools, dan susunan CTA kontak. Siapkan ruang dan crop foto About jika foto tersedia. Samakan istilah serta urutan informasi ID/EN. | `taste-data-picture`, `taste-style-index`, `taste-style-operations`, `taste-style-type`, `taste-mascot` | Tanggal dan peran mudah dipindai. Rincian dapat dibuka dengan keyboard. Kontak, CV, LinkedIn, dan footer mudah dijangkau pada ukuran normal. |
| **B5 · Gerak dan performa** | Audit lampu, daun, monitor, robot, hover kartu, dan gelombang. Ukur biaya canvas sebelum menyederhanakan. Perbaiki gerak yang berkedip, terlambat, atau menutupi konten. Pertahankan gambar statis untuk gelombang saat dibutuhkan. | `animate`, `unslop-anything`, `taste-style-signal` | Tanpa paralaks, fade konten, atau perubahan posisi saat gulir. Pengurangan gerak tidak menjalankan animasi dekoratif. Canvas berhenti di luar layar. Laporan membandingkan ukuran atau biaya render sebelum dan sesudah pada kondisi yang sama. |
| **B6 · Verifikasi dan dokumentasi** | Jalankan pemeriksaan seluruh rute produksi, antarmuka ID/EN, tautan, kontrol keyboard, sentuhan, kontras, dan reflow. Sinkronkan README, AGENTS, DESIGN, dan status catatan tahap dengan hasil aktual. | `unslop-anything`, `design-taste-frontend`, `tailwind-design-system` | Build berhasil, tidak ada regresi fungsi yang terdeteksi, dan hasil uji serta batasannya tertulis. Commit dan publikasi mengikuti instruksi terpisah. |

## Cara menjalankan

1. Mulai dari B0. Kerjakan satu batch setiap kali, tunjukkan hasil dan tunggu arahan sebelum batch berikutnya.
2. Untuk batch visual, uji satu templat percontohan sebelum menerapkan perubahan serupa ke semua halaman.
3. Uji ID dan EN pada 320, 390, 768, 1280, dan 1920 px, satu layar lanskap pendek, serta pembesaran 200%. Gunakan tabulasi keyboard, sentuhan emulasi, dan mode pengurangan gerak. Catat perangkat dan browser yang benar-benar dipakai.
4. Jalankan `npm run build` sekali di akhir batch implementasi dan tinjau keluaran produksi. Simpan ringkasan keputusan, temuan tersisa, dan tangkapan layar yang relevan.
5. Foto, video, dan gambar hasil klien memerlukan aset yang sudah boleh ditampilkan. Batch lain bisa maju tanpa menunggu materi tersebut.

Skill di luar frontend, visual, animasi, dan audit digunakan jika muncul kebutuhan yang sesuai. Rencana ini tidak membutuhkan penambahan dependensi, layanan penerbitan, atau konten audio.


## Hasil B1 · Fondasi visual

- Pemilih bahasa memakai target 44 × 44 px dan garis fokus di dalam target. Ukuran judul dan label navigasi tetap ringkas. Tombol dan tautan utama memakai token tinggi kontrol yang sama.
- Metadata kartu, detail, tanggal Experience, dan angka beranda memakai skala 12 px. Metadata dan pemilih bahasa memakai warna yang sedikit lebih terang. Jarak kolom proyek unggulan dan detail menggunakan satu token.
- Sampel kontras label bahasa nonaktif pada area terang Hero desktop naik dari sekitar 4,46:1 ke 5,04:1. Angka ini diukur di Chromium dengan sampel latar persentil ke-99 di balik kotak teks. Pemeriksaan ini bukan pengukuran menyeluruh untuk semua keadaan.
- Build menghasilkan 16 halaman. Pemeriksaan rute ID/EN dan overflow pada 320–1440 px lulus. Empat templat diuji pada 320 px, lanskap 740 × 375, dan simulasi ruang pembesaran 200% pada viewport 640 × 450 dengan rasio piksel 2. Zoom antarmuka browser yang sebenarnya dan perangkat fisik belum diuji.

## Hasil B2 · Beranda dan Hero

- Beranda memberi ringkasan isi pada kedua jalur dalam ID dan EN. Logo yang sudah ada dipertahankan sebagai tanda 24 px di samping nama. Fokus dan hover menonjolkan panah dan indeks, sementara teks tetap stabil.
- Di Hero, jarak antara nama dan meja disesuaikan pada desktop. Aksen cahaya piksel di kap lampu serta permukaan meja memperjelas ilustrasi. Sorot latar dari pratinjau B2 kini dibatasi pada Hero. Robot dan monitor tetap memakai desain serta fungsi yang sudah ada.
- Build menghasilkan 16 halaman. Kedua jalur beranda diperiksa pada 320 × 568, 390 × 844, 740 × 375, dan 1440 × 900. Hero diperiksa pada delapan ukuran untuk kedua bahasa. Monitor menuju Karya melalui klik, Enter, dan sentuhan emulasi.
- Pratinjau hasil di Chromium dengan pengurangan gerak aktif tersedia untuk [beranda ponsel](baseline/b2/home.jpg) dan [Hero desktop](baseline/b2/hero.jpg).

## Hasil B3 · Galeri dan detail karya

- Aset Visual Web & Aplikasi dan Website HIMATIK PNUP menjadi percontohan. Metadata peran diberi label pada kedua kartu. Di detail, kontribusi tampil sebelum tahun, peran, dan perangkat lunak.
- Semua sampul sementara memakai bingkai 16:10 di galeri dan detail. Label dipindahkan ke bawah bingkai dan rasio media sumber tetap tercantum di detail. Ukuran ilustrasi Aset Visual disesuaikan agar ujungnya masuk bingkai.
- Aset proyek asli belum tersedia di repositori. Ilustrasi yang ada tetap berlabel Sampul sementara dan berfungsi sebagai dekorasi.
- Build 16 halaman dan pemeriksaan rute lulus. Kedua proyek percontohan dibuka dari kartu lewat Enter dan dikembalikan ke galeri asal pada 320, 768, dan 1440 px dalam ID dan EN.
- Pratinjau [Karya pilihan](baseline/b3/karya.jpg), [HIMATIK](baseline/b3/himatik.jpg), dan [detail Aset Visual](baseline/b3/detail.jpg) tersedia.


## Hasil B4 · About hingga Contact

- About membedakan nama program studi, kampus, dan periode pendidikan. Fokus tersusun sebagai daftar. Ruang foto tetap kosong sampai aset tersedia.
- Pengalaman menggunakan tanggal dan label peran yang mudah dipindai. Kontrol kontribusi menyertakan nama perusahaan dalam label aksesibel. Robot mengikuti linimasa dan berhenti sebelum My tools. Tools memberi garis atas pada tiap kelompok dan menyesuaikan kisi dengan jumlah ikon.
- Alamat email menjadi tindakan utama di Kontak. Salin email dan LinkedIn memakai tombol berbingkai. Status salin mengabaikan hasil dari klik lama jika pengguna mencoba lagi dengan cepat.
- Build 16 halaman berhasil. Chromium memverifikasi rincian lewat Enter, status clipboard berhasil dan gagal, respons terhadap dua klik cepat, serta posisi footer di delapan viewport dan kedua bahasa.
- Pratinjau [About](baseline/b4/about.jpg), [Experience](baseline/b4/pengalaman.jpg), [Tools](baseline/b4/tools.jpg), dan [Contact](baseline/b4/contact.jpg) tersedia.


## Hasil B5 · Gerak dan performa

- Lampu meja meredup sebentar dengan transisi opasitas bertahap. Lampu kecil robot memakai warna tetap saat idle. Efek penanda titik yang ditautkan ke scroll dihapus. Robot Experience tetap mengikuti linimasa ketika gerak diizinkan.
- Renderer gelombang menyimpan geometri dasar sampai ukuran canvas berubah, menghindari pemasangan ulang ukuran yang sama, dan mengurangi perubahan warna canvas saat beberapa tingkat piksel memakai warna sama. Empat SVG cadangan lulus perbandingan checksum sebelum dan sesudah.
- Pengukuran Chromium lokal pada rasio piksel 1. Sampel 2,5 detik per kondisi setelah pemanasan. Angka berikut adalah rata-rata durasi callback JavaScript untuk bingkai yang menggambar gelombang.

| Lokasi | Viewport | Sebelum | Sesudah |
| --- | --- | --- | --- |
| Beranda | 1440 × 900 | 1,462 ms | 1,465 ms |
| Kontak | 1440 × 900 | 1,795 ms | 1,555 ms |
| Beranda | 390 × 844 | 0,716 ms | 0,679 ms |
| Kontak | 390 × 844 | 0,852 ms | 0,917 ms |

Desktop beranda relatif sama. Sampel kontak desktop lebih cepat dan sampel kontak ponsel sedikit lebih lambat. Pengukuran satu sesi tidak membuktikan peningkatan menyeluruh. Tidak ada bingkai canvas dalam jendela pengamatan setelah gelombang kontak keluar layar atau setelah pengurangan gerak diaktifkan di beranda. Pengujian ini tidak mengukur kerja GPU, konsumsi daya, maupun performa perangkat fisik.

## Hasil B6 · Verifikasi dan dokumentasi

- Build produksi menghasilkan 16 halaman dan empat SVG. Seluruh rute ID/EN lolos pemeriksaan tautan lokal, padanan bahasa, PDF CV, target kembali, ID dan referensi ARIA yang diperiksa, serta overflow pada lebar 320–1920 px.
- Enter membuka kedua karya percontohan dan kembali ke galeri asal. Rincian Experience, salin email pada empat kombinasi jalur dan bahasa, serta kasus salin gagal dan klik berulang diuji ulang. Area sentuh bahasa 44 × 44 px dan indikator fokus diuji di layar 320 px. Footer Multimedia tetap masuk layar pada delapan viewport yang diuji.
- Pengurangan gerak dapat diaktifkan saat halaman terbuka. Canvas berganti ke SVG, animasi meja berhenti, dan robot linimasa menjadi statis. Cadangan SVG beranda juga tampil saat JavaScript dinonaktifkan.
- README, panduan visual, catatan batch, dan rujukan M3 disinkronkan. Tautan Markdown lokal diperiksa. Zoom 200% disimulasikan dengan viewport efektif, sedangkan zoom antarmuka browser, perangkat fisik, pembaca layar, dan status tautan eksternal belum diuji. Build diuji di Chromium lokal. Publikasi dan commit belum dilakukan.
