# M2 · Identitas visual ThreeLayer

## Implementasi saat ini

- Beranda ID/EN menampilkan nama, logo, pemilih bahasa, dan dua tautan jalur. Studi A/B dengan ilustrasi graphite tersedia pada server pengembangan melalui `/m25/a/`, `/m25/b/` dan padanan EN.
- Multimedia memiliki hero editorial dan empat karya. Code menampilkan satu proyek web dengan peran koordinasi. Detail kembali ke galeri jalur asal. Galeri Multimedia memadukan poster pendamping Afila, frame Legaltag dan dua sampul video YouTube. HIMATIK masih memakai sampul sementara.
- Tema dasar beranda, Code dan detail memakai aksen ember `#FF5A1F` pada latar `#070708`. Tombol utama memakai latar `#F3F3F5` dan teks gelap. [Panduan visual](../DESIGN.md) mencatat kedua palet. Multimedia memakai latar `#100F0D`, teks `#FAF3E6`, aksen `#FF723C` dan kisi 12 kolom.
- Hero Multimedia memakai nama lengkap dalam Neue Montreal, deskripsi profesi, tiga tindakan, dan potret asli. [Silk Flow](m3-PLAN.md) tampil di beranda. Kontak kedua jalur memakai [ember.svg](../src/assets/ember.svg). Studi beranda memakai SVG statis.
- M2.8 mencatat pemeriksaan lokal pada 23 Desember 2026. Publikasi masih menunggu instruksi terpisah.

Bagian berikut adalah arsip usulan, prototipe, dan pengujian M2. Susunan, ukuran, dan warna yang tercatat di bagian arsip merujuk pada versi yang diuji saat itu.

## Arsip M2

### Tujuan

Fajar menyukai grafis GRYPHLINK dan *Arknights: Endfield*. Terapkan selera itu pada cara pengunjung memilih jalur karier, mengenali tindakan utama, dan melihat karya. Orang yang menerima tautan langsung ke salah satu jalur tetap perlu mengenali Fajar, bidangnya, dan cara menghubunginya.

## Riset visual

| Acuan | Temuan | Keputusan untuk ThreeLayer |
| --- | --- | --- |
| [FAQ resmi GRYPHLINE](https://endfield.gryphline.com/en-us/news/3837) dan [tangkapan layar launcher PC](https://mobilematters.gg/guides/gaming/how-to-fix-lag-and-stutter-issue-in-arknights-endfield) | GRYPHLINK adalah launcher PC. Pada tampilan rilis, ilustrasi mendominasi layar, informasi sekunder berkelompok, dan tombol Play kuning mudah ditemukan. | Beri objek graphite ruang sendiri. Gunakan emas logo untuk menandai pilihan yang sedang dituju atau satu aksi utama. |
| [Wawancara tim Hypergryph](https://eu.36kr.com/en/p/4107346188305928) | Tim menjelaskan bagaimana pencahayaan dan material realistis dipadukan dengan bentuk yang distilisasi. | Gunakan pantulan sempit, bayangan antarlapisan, dan sedikit cahaya ember untuk memperjelas bentuk. Ambil motif grafis dari kemiringan logo milik Fajar. |
| [Galeri Operators resmi](https://endfield.gryphline.com/en-us/operator) dan [situs Endfield](https://endfield.gryphline.com/en-us) | Situs memberi ruang besar pada subjek pilihan, lalu menyediakan akses ke koleksi lainnya. | Setiap karya punya satu visual utama, judul, peran, dan jalan kembali ke galeri yang jelas. |
| [Catatan pengembangan antarmuka](https://endfield.gryphline.com/en-us/news/7014?i18n_lang=en-us) | Tim membahas penyesuaian interaksi di beberapa layar informasi untuk berbagai perangkat. | Setiap pilihan bisa dipahami langsung di layar sentuh. Hover dan fokus keyboard memberi umpan balik yang setara. |

Pengamatan launcher mengacu pada cuplikan versi rilis. Rekomendasi di bawah adalah interpretasi untuk ThreeLayer. Semua komposisi, ikon, dan ilustrasi dibuat dari identitas Fajar sendiri.

## Arah visual yang diusulkan

**Tiga garis sebagai penanda pilihan.** Saat pengunjung menyorot satu jalur, tiga garis miring kecil muncul di dekat panah. Bentuknya mengikuti logo emas di header. Di galeri, motif yang sama muncul di tautan karya yang sedang mendapat fokus. Pengulangan ini menghubungkan beranda dengan dua halaman karier.

- **Warna.** Pertahankan latar Noir, teks putih dan perak. Ambil sampel emas langsung dari PNG logo sebagai kandidat aksen interaksi. Batasi ember pada pantulan material dan ilustrasi. Bandingkan dengan versi yang memakai ember untuk aksi dan emas hanya pada logo. Pilih satu skema setelah melihat kedua versi berdampingan.
- **Tipografi.** Space Grotesk untuk nama dan judul, Instrument Serif untuk aksen gerak pada Multimedia, Neue Montreal untuk isi, JetBrains Mono untuk tahun dan teknologi yang terkonfirmasi. Pertahankan bahasa sehari-hari pada tombol.
- **Komposisi.** Gunakan garis pemisah yang sejajar dengan kolom teks. Beri aksen diagonal pada ujung penanda aktif. Hindari dekorasi yang menyerupai tombol, angka acak, kode serial, dan panel status fiktif.
- **Gerak.** Saat hover atau fokus, penanda masuk dari arah kemiringan logo selama 200 ms. Gunakan token gerak yang ada dan tampilkan keadaan akhir langsung saat pengurangan gerak aktif. Batasi animasi berulang pada objek 3D yang sedang terlihat.

## Tahapan yang diusulkan

### M2.1 · Tinjau dua konsep beranda

Susun dua mockup lokal untuk desktop dan ponsel. Pakai konten dan tata letak yang sama agar pilihan warna dapat dinilai dengan jelas. Versi A memakai emas untuk interaksi, versi B memakai ember. Rekomendasi awal adalah A karena emas menghubungkan logo dengan tindakan pengunjung.

1. Tampilkan nama Fajar Adillah di kiri, logo tepat di sumbu tengah, dan ID/EN di kanan. Pada lebar sempit, beri nama baris sendiri bila perlu. Sediakan judul halaman yang terbaca pembaca layar.
2. Tempatkan tiga lembar graphite di antara header dan dua pilihan. Selaraskan pusat objek dengan logo. Beri ruang atas dan bawah yang seimbang dengan memperhitungkan bayangan lantai.
3. Jadikan seluruh baris Multimedia Designer dan Code sebagai tautan. Sejajarkan panah dengan pusat visual huruf. Kedua pilihan punya bobot setara saat halaman dibuka. Saat salah satu dipilih lewat kursor atau Tab, hanya baris itu mendapat penanda dan aksen warna.
4. Saat implementasi disetujui, batasi gaya baris besar ke `nav a` agar padding dan garis atasnya tidak ikut diterapkan pada logo header. Periksa juga ukuran gambar di header secara terpisah dari ilustrasi.

**Titik keputusan:** pilih warna aksi dan tingkat kepadatan grafis. Tinjau keadaan awal, hover, fokus, serta tampilan sentuh sebelum melanjutkan ke halaman karier.

### M2.2 · Terapkan ke dua jalur karier

| Multimedia Designer | Code |
| --- | --- |
| Pertahankan headline editorial dan tiga lembar bergerak. Jadikan **Lihat karya** aksi utama dan **Unduh CV** aksi sekunder. | Gunakan judul tegas, kolom yang lebih rapat, dan metadata mono. Tonjolkan akses ke detail proyek web. |
| Tampilkan empat karya dengan kategori dan tahun yang mudah dipindai. Utamakan ruang untuk media. | Mulai dengan HIMATIK PNUP dan peran koordinasi yang sudah tercatat. Tunggu konfirmasi Fajar untuk kontribusi pemrograman, stack, repositori, dan proyek tambahan. |

Gunakan logo, fokus keyboard, arah panah, dan kontak yang konsisten. Pastikan label pindah jalur terlihat saat membuka tautan langsung. Sinkronkan ID dan EN. Jika warna baru disetujui, perbarui [tema Tailwind](../src/styles/global.css) dan [panduan visual](../DESIGN.md) dalam batch yang sama.

**Titik keputusan:** tinjau kedua hero dan satu kartu per jalur. Pastikan masing-masing bisa dipahami tanpa melewati halaman pilihan.

### M2.3 · Galeri dan detail

Gunakan urutan judul, visual, lalu keterangan tahun, peran, dan alat jika tersedia. Beri ruang untuk satu uraian kontribusi berdasarkan informasi pemilik. Sampul sementara tetap memiliki status eksplisit hingga aset berizin tersedia. Pertahankan slug publik dan kembalikan pengunjung ke `#karya` pada jalur yang sesuai.

**Titik keputusan:** tinjau satu detail video dan satu detail web sebelum menerapkan pola ke semua karya.

### M2.4 · Pemeriksaan lokal

- Periksa `/`, `/multimedia/`, `/code/`, padanan `/en/`, serta semua detail. Cek perpindahan bahasa, tombol kembali, unduhan CV, dan salin email.
- Bandingkan 320, 390, 768, 1440, serta 1876 × 936 px seperti tangkapan layar Fajar. Periksa pusat logo, posisi panah, pembungkusan teks, dan pembesaran 200%.
- Periksa keterbacaan teks di atas aksen, navigasi Tab, fokus yang tetap terlihat, sentuhan, dan pengurangan gerak. Pastikan animasi berhenti saat keluar layar.
- Tinjau bersama Fajar apakah pengunjung langsung bisa mengenali pemilik situs, memilih jalur, dan membuka contoh karya. Catat revisi sebelum persetujuan publikasi.

## Hasil pemeriksaan lokal · 23 Desember 2026

Fajar memilih emas logo sebagai warna interaksi. Ember tetap digunakan pada ilustrasi. Pemeriksaan berikut menggunakan server pengembangan Astro dan Chromium terpisah.

- Sebanyak 16 halaman ID/EN dimuat pada lima ukuran target dan 938 × 468. Setelah perbaikan, lebar dokumen tidak melebihi layar. Logo beranda berada di tengah, panah sejajar dengan label dan sampul tiap pasangan karya sejajar di desktop.
- Indeks 05 di judul perangkat lunak kini mempertahankan lebarnya pada 320 px. Bagian karya Code memakai jarak gulir sesuai navbar agar tautan kembali tidak mewarisi kompensasi bagian Multimedia.
- Tautan bahasa, metadata dan tujuan kembali terperiksa pada sepuluh detail. Navigasi sentuh simulasi dari beranda ke Multimedia, EN, Legaltag dan kembali ke galeri berhasil. Tombol kembali dari HIMATIK menuju Code.
- Fokus Tab terlihat pada pilihan jalur dan kartu. Panel pengalaman dapat dibuka. Teks hitam pada tombol emas memiliki rasio kontras 11,39:1. Kedua unduhan CV dari hero identik dengan PDF publik. Salin email pada dua jalur dan dua bahasa menulis alamat yang sesuai ke clipboard simulasi serta menampilkan pesan berhasil.
- Penghitung gambar kanvas berhenti saat ilustrasi keluar layar. Preferensi pengurangan gerak menampilkan gambar statis.
- Pembesaran 200% disimulasikan dengan 938 × 468 piksel CSS dan skala perangkat 2 untuk layar 1876 × 936. Pengujian memakai font lokal dan cadangan karena permintaan eksternal dinonaktifkan. Izin clipboard sistem, sentuhan perangkat fisik dan zoom manual belum diuji.

Sebelum publikasi, tinjau kejelasan dua pilihan karier dan kemudahan membuka karya. Sampul masih sementara. Build produksi, commit, push dan deploy menunggu arahan Fajar.

## Rencana lanjutan

**Keputusan desain yang perlu ditinjau lebih dulu** — jadikan tiga lembar graphite sebagai pusat satu komposisi yang menghubungkan Multimedia Designer dan Code. Saat ini gambar berada di atas dua tautan. Saat tautan disorot, panah dan huruf merespons, tetapi gambarnya tetap sama. Di referensi Fajar, perubahan sudut pandang, cahaya, tipografi dan penanda di sekitar subjek ikut memberi tahu kita apa yang sedang dilihat.

### Pelajaran dari 11 gambar Fajar

Nomor mengikuti urutan lampiran. Kolom terakhir berisi usulan untuk ThreeLayer. Perilaku gerak di bawah merupakan usulan berdasarkan gambar diam.

| Gambar | Yang terlihat | Penerapan yang diusulkan |
| --- | --- | --- |
| 01 · Dua lanskap terbalik | Satu horizon memisahkan dua suasana. Judul di sudut berlawanan membuat mata bergerak menyilang. | Jadikan sisi tengah lembar sebagai horizon bersama. Tempatkan dua pilihan di sisi berlawanan. Keduanya tetap terbaca tegak. |
| 02 · Ombak | Kurva, titik dan tanda skala mengikuti batas air yang tidak beraturan. Bagian bawah memudar ke putih. | Di Multimedia, tarik satu garis mengikuti lipatan lembar. Letakkan titik pada puncak dan lekuknya. Hindari gelombang terpisah seperti versi awal situs. |
| 03 dan 08 · Pohon emas | Subjek yang sama terbaca dari jauh lewat lingkaran besar dan dari dekat lewat kotak kecil di tajuk. Biru membuat emas menonjol. | Gunakan busur besar di belakang objek saat diam. Saat fokus, bingkai satu detail lipatan. Uji biru dingin hanya pada cahaya latar. |
| 04 · Diagram mesin | Garis bersiku menghubungkan titik tertentu ke label. Bidang diagonal kuning memberi arah, sementara kontur dan tekstur berada jauh di belakang. | Pakai garis penunjuk untuk menjelaskan hubungan pilihan dengan bagian objek. Pada detail karya, beri anotasi hanya jika ada bagian visual dan kontribusi yang bisa ditunjuk dengan benar. |
| 05 · Grafis monokrom | Busur terpotong tepi layar, batang berubah ketebalan, dan ruang kosong memisahkan kelompok teks kecil. | Untuk Code, tampilkan proyeksi garis dari tiga lembar di bidang terang. Jajarkan tahun dan peran dengan garis tepi. Hindari persentase atau status sistem rekaan. |
| 06 · Kristal emas | Pantulan tajam terkonsentrasi di satu sisi. Kabut tipis memisahkan objek dari hitam. Teks berhenti sebelum bagian paling terang. | Pertahankan graphite gelap. Arahkan cahaya emas dari sela lembar, sisakan satu tepi tajam dan dua pantulan lebih redup. |
| 07 dan 09 · Poster merah muda dan hijau | Huruf besar bertekstur titik tertutup sebagian oleh subjek. Siluet kedua dan bidang depan yang kabur memberi kedalaman. Tata letak tetap dikenali ketika warna berubah. | Gunakan potongan huruf kategori di belakang visual Multimedia. Biarkan warna karya membedakan poster. Judul proyek lengkap tetap berada di luar area yang tertutup. |
| 10 · Objek kecil di ruang abu-abu | Objek kecil, pantulan lantai, dan dua penanda tipis cukup untuk menarik perhatian. | Beri jeda visual sebelum kontak. Ulangi siluet tiga lembar dalam ukuran kecil dan singkirkan detail lain di sekitar email. |
| 11 · Dua subjek di ruang biru | Dua titik perhatian berjauhan terhubung oleh arah cahaya dan permukaan reflektif. | Pada beranda lebar, arahkan ujung kedua lembar terluar ke dua label karier. Ruang di antaranya tetap terbuka. |

### M2.5 · Dua studi beranda untuk dibandingkan

Pratinjau lokal tersedia di `/m25/a/` dan `/m25/b/` serta padanan `/en/m25/a/` dan `/en/m25/b/`. Beranda utama tetap seperti M2.4.

Tahap pertama setelah persetujuan hanya menghasilkan rancangan diam beranda pada 1440 × 900 dan 390 × 844. Gunakan nama, logo, ID/EN, dua tautan dan objek yang sama. Pertahankan emas logo `#FFB000` untuk aksi. Kedua studi membandingkan komposisi dan pencahayaan.

**A · Satu objek, dua cara melihatnya — rekomendasi.** Nama tetap di kiri atas, logo di tengah dan bahasa di kanan. Tiga lembar membentang di tengah layar. Letakkan Multimedia Designer di kiri sedikit di atas lipatan dan Code di kanan sedikit di bawahnya. Dua garis pendek berakhir di tepi lembar yang berbeda. Ruang di belakang objek beralih dari hitam ke abu-abu berkabut, dengan satu busur besar yang terpotong batas layar. Sisakan area gelap bersih di belakang kedua judul. Rujukan utama 04, 06, 10 dan 11.

**B · Dua sisi satu horizon.** Gunakan tepi lembar tengah sebagai batas antara bidang terang bertekstur titik di atas dan bidang graphite gelap di bawah. Sisi atas memperlihatkan material penuh, sisi bawah memperlihatkan struktur garis dari bentuk yang sama. Tempatkan Multimedia Designer di kiri atas dan Code di kanan bawah dengan ukuran visual setara. Uji apakah bidang terang membuat salah satu jalur terlalu dominan. Rujukan utama 01, 03, 05 dan 08.

**Ponsel.** Susun label Multimedia Designer, objek, lalu Code dalam satu kolom. Pendekkan penunjuk menjadi satu ruas. Pertahankan kedua panah dan area sentuh minimal 44 px. Pada layar pendek, kecilkan ruang ilustrasi lebih dulu. Kedua tautan harus langsung berfungsi dengan satu ketukan.

**Keputusan M2.5.** Fajar memilih opsi A. Prototipe M2.6 akan memakai latar gelap berkabut, tiga lembar graphite dengan pantulan emas, busur dan dua garis penunjuk. Opsi B tetap tersedia sebagai pembanding.

### M2.6 · Prototipe lokal beranda terpilih

Pada tahap M2.6, opsi A interaktif sempat memakai rute `/` dan `/en/` di server lokal. Studi statis A/B tersedia melalui rute pengembangan. Proyeksi SVG menggunakan titik yang sama untuk permukaan, garis konstruksi, dan penanda. Pilihan merespons kursor dan fokus keyboard. Satu ketukan langsung membuka jalur tujuan.

| Keadaan | Respons yang diusulkan |
| --- | --- |
| Awal | Tiga lembar terbaca utuh. Kedua label setara dan langsung bisa diklik. |
| Multimedia disorot atau mendapat fokus | Pantulan emas mengikuti lengkung lembar atas. Garis mengikuti lipatan hingga mendekati label. |
| Code disorot atau mendapat fokus | Kontur lembar bawah terlihat sebagai garis konstruksi. Dua sudut bingkai menandai titik belok yang sama dengan bentuk aslinya. |
| Fokus keluar | Kembali ke komposisi awal tanpa menggeser teks, panah atau bidang klik. |

Gunakan transisi 200 ms untuk penanda dan 280 ms untuk perubahan material. Jangan menunda navigasi. Saat pengurangan gerak aktif, tampilkan keadaan akhir langsung. Buat penanda mengikuti geometri objek agar tidak meleset ketika ukuran layar berubah. Jika hanya tersedia gambar datar, uji komposisi statis lebih dulu. Tinjau ketepatan penanda dan keterbacaan ID/EN sebelum memperluas ke halaman lain.

### M2.7 · Terapkan pada halaman karier dan satu contoh karya per jalur

Prototipe ID dan EN tersedia di `/multimedia/` dan `/code/` serta padanan `/en/`. Indeks dan kategori berada di kiri atas sampul Legaltag dan HIMATIK, baik di galeri maupun di detail. Keduanya masih memakai ilustrasi sementara. Penunjuk kontribusi menunggu aset asli.

- **Multimedia.** Uji poster dengan kata besar “GERAK” atau “MOTION” di belakang objek, tekstur titik pada huruf dan pantulan tajam di depan. Pertahankan judul editorial, nama, Lihat karya dan Unduh CV di area tenang. Jika kata latar mengganggu judul, sisakan hanya potongan bentuk huruf.
- **Code.** Uji satu bidang abu-abu terang di dalam halaman gelap. Tampilkan struktur tiga lembar dan kolom informasi HIMATIK PNUP. Satukan judul proyek yang saat ini muncul dua kali. Tampilkan periode, peran koordinasi dan tautan detail satu kali masing-masing. Pisahkan ilustrasi identitas dari tangkapan layar proyek.
- **Galeri dan detail.** Tinjau Legaltag dan HIMATIK terlebih dahulu. Pilih satu titik fokus per sampul. Tempatkan indeks dan kategori di tepi yang sama pada keduanya. Pertahankan label sementara. Setelah aset tersedia, gunakan penunjuk untuk satu bagian karya yang kontribusinya telah dikonfirmasi. Pada ponsel pindahkan keterangannya ke bawah media.
- **Kontak.** Gunakan ruang kosong dan pantulan redup dari gambar 10. Jaga alamat, tombol salin dan umpan balik tetap jelas.

Tinjau dua hero dan dua contoh tersebut sebelum menerapkan pola galeri ke karya lain. Seluruh gambar lampiran berfungsi sebagai acuan komposisi. Gunakan objek, logo, teks dan karya ThreeLayer sendiri.

### M2.8 · Pemeriksaan ulang dan keputusan

1. Bandingkan versi M2.4 dengan usulan baru pada lebar 320, 390, 768, 1440 dan 1876 px. Periksa juga pembesaran 200%. Pastikan garis mengikuti objek, teks utama utuh dan dekorasi tidak menyerupai kontrol.
2. Uji Tab, sentuhan, pengurangan gerak, gambar statis, serta penghentian animasi di luar layar. Periksa kontras di area paling terang dan paling gelap. Targetkan 4,5:1 untuk teks biasa dan 3:1 untuk teks besar.
3. Ulangi alur ID/EN dari beranda dan tautan langsung hingga detail, kembali ke galeri, unduh CV dan salin email. Pastikan dekorasi tidak menangkap klik atau dibacakan pembaca layar.
4. Catat pilihan Fajar, revisi dan bagian yang dipertahankan. Sinkronkan panduan visual dan tema bila token berubah pada tahap implementasi. Publikasi menunggu instruksi terpisah.

#### Hasil pemeriksaan lokal · 23 Desember 2026

- Beranda, Multimedia, Code, detail Legaltag dan detail HIMATIK pada ID/EN diperiksa di 320, 390, 768, 1440 dan 1876 px. `scrollWidth` tidak melebihi viewport pada semua rute. Pada simulasi pembesaran 200% dengan viewport 938 × 468 px, pilihan beranda tetap terbaca dan kedua tautan terlihat.
- Alur beranda ke jalur Multimedia, detail Legaltag dan kembali ke galeri berhasil. Jalur Code ke detail HIMATIK dan kembali ke galeri berhasil dalam ID dan EN. Perpindahan bahasa dari Multimedia juga mempertahankan jalur yang sama.
- Unduhan CV dari hero pada ID dan EN menghasilkan berkas. Tombol salin email menampilkan “Email disalin” dan “Email copied”. Fokus Tab tampak pada kedua pilihan beranda. Area kliknya 56–92 px tinggi pada lebar 320 px.
- Ilustrasi beranda dan SVG dekoratif ditandai `aria-hidden`; SVG lembar graphite memiliki `pointer-events: none`. Teks tombol emas hitam memiliki kontras 11,38:1. Style gerak hanya aktif pada `prefers-reduced-motion: no-preference`. Loop canvas memeriksa preferensi tersebut, visibilitas dokumen, dan `IntersectionObserver` sebelum menggambar.
- Pengaturan simulasi `prefers-reduced-motion` tidak tersedia di browser pemeriksaan, sehingga keadaan itu dan berhentinya animasi saat keluar layar ditinjau pada implementasi, bukan diuji langsung di browser. Uji sentuhan memakai target tautan pada viewport sempit, bukan perangkat fisik.
- M2.4 tercatat di dokumen ini, tetapi tidak memiliki checkpoint kode atau tangkapan layar tersimpan. Karena itu pemeriksaan membandingkan hasil dengan kriteria M2.4, bukan perbandingan screenshot berdampingan.

**Keputusan pada tahap M2.8**

Pemeriksaan M2.8 tidak mengubah token warna. Setelahnya, Fajar menegaskan beranda utama tetap berupa halaman pilihan jalur Multimedia atau Code. Halaman Multimedia dan Code M2.7 tetap dipertahankan. Aset sampul proyek masih berstatus sementara. Publikasi menunggu instruksi terpisah.
