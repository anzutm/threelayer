---
version: alpha-11
name: Fajar Adillah Darwis Portfolio
description: Portofolio Noir Ember untuk Multimedia Designer dan Code.
colors:
  primary: "#FF5A1F"
  neutral: "#F3F3F5"
  background: "#070708"
  border: "rgba(255, 255, 255, 0.08)"
  surface: "#111114"
  muted: "#9A9AA3"
  description: "var(--muted)"
  meta: "color-mix(in srgb, var(--muted) 76%, var(--text))"
  secondary: "var(--muted)"
typography:
  editorial:
    fontFamily: Instrument Serif
    fontStyle: italic
  hero:
    fontSize: "clamp(2.5rem, 7.1vw, 6rem)"
  feature:
    fontSize: "clamp(1.625rem, 3vw, 2.375rem)"
  headline:
    fontFamily: Space Grotesk
    fontSize: "clamp(1.875rem, 3.4vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: -0.03em
  workTitle:
    fontFamily: Space Grotesk
    fontSize: "clamp(1.25rem, 1.85vw, 1.5rem)"
    fontWeight: 600
  title:
    fontFamily: Space Grotesk
    fontSize: 1.25rem
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: Inter
    fontSize: 0.875rem
    lineHeight: 1.7
  label:
    fontFamily: Inter
    fontSize: 0.8125rem
    fontWeight: 500
    lineHeight: 1.4
  detail:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
spacing:
  pixel: 4px
  gutter: 24px
  section: "clamp(45px, 4.8vw, 64px)"
  gutterTablet: 32px
  gutterDesktop: 48px
  contentMax: 1296px
  control: 2.75rem
  portfolioColumnGap: "clamp(1.5rem, 4vw, 4rem)"
---

# Noir Ember · Panduan visual

Bagian YAML mencatat nilai dasar dari [tema Tailwind](src/styles/global.css). CSS global dan CSS komponen menyesuaikan ukuran akhir menurut konteks. Semua ukuran dalam piksel di bawah mengasumsikan ukuran akar 16px.

## Warna dan keterbacaan

| Pemakaian | Token |
| --- | --- |
| Latar halaman dan kontak | `background` |
| Teks utama dan isi tombol utama | `neutral` untuk teks halaman, `background` untuk teks tombol utama |
| Subjudul dan deskripsi | `muted` dan `description` |
| Tanggal dan metadata | `meta` |
| Logo, fokus, indeks, panah beranda dan nomor bagian | `primary` |
| Panel dan garis pemisah | `surface` dan `border` |

Di Hero Multimedia, Lihat karya memakai latar putih dan teks gelap, dengan latar ember saat kursor diarahkan ke tombol, Unduh CV memakai garis tepi tipis, dan Email berupa tautan teks dengan panah. Di tempat lain, tombol utama memakai latar `neutral`, teks `background`, dan sudut siku. Interaksi hover dan fokus memakai garis tepi `primary`. Fokus keyboard pada tombol utama juga menambahkan garis gelap di bagian dalam. Ukur kontras sesuai pasangan warna dan latar yang benar-benar tampil, termasuk area bertekstur. Pada perangkat dengan mouse, kursor berupa panah piksel ember 18 × 22 dengan garis tepi gelap. Tautan dan tombol memakai penunjuk tangan bawaan. Perangkat sentuh, mode warna paksa, dan preferensi pengurangan gerak memakai kursor bawaan.

## Tipografi yang tampil

| Keluarga | Sumber dan bobot | Penggunaan |
| --- | --- | --- |
| Inter | Lokal, variabel | Isi, menu dan tombol |
| Space Grotesk | Lokal, 600 | Hero, judul bagian dan kontak Multimedia |
| JetBrains Mono | Lokal, variabel | Tanggal dan metadata |
| Instrument Serif | Lokal, 400 italic | Aksen pada studi beranda M2.5 |

## Multimedia

- Judul bagian rata kiri tanpa titik akhir. Angka JetBrains Mono 12px di ujung kiri garis pemisah mengikuti urutan bagian, 01–05 di Multimedia dan 01–02 di Code. Di Multimedia, angka dan tanda plus berwarna ember pada bagian aktif. Hero Multimedia tidak bernomor. Logo tampil di navbar serta footer Code. Monitor meja kerja menampilkan pratinjau video dan linimasa penyuntingan. Panah SVG mengikuti kisi 16 × 16. Jarak dari pemisah ke judul 32–40px. Garis pemisah setebal 1px mengikuti lebar konten dengan tanda plus 9px di ujung kanan.
- Hero Multimedia dan navbar mengisi minimal satu layar. Latar halaman memakai hitam dengan tekstur film tipis. Sorot diagonal mengisi layar pembuka di belakang navbar transparan dan Hero. Cahaya lampu dan monitor melengkapi ilustrasi meja. Latar dekoratif dinonaktifkan saat mencetak atau menggunakan mode warna paksa. Tekstur titik samar berada di belakang meja kerja selebar maksimal 37rem. Monitor menautkan bagian Karya melalui klik, sentuhan, atau keyboard. Hero memakai tinggi viewport dinamis dikurangi tinggi aktual navbar. Profesi berada di atas nama lengkap. Teks dan ilustrasi berada di tengah secara vertikal, dengan ruang untuk bertambah tinggi saat teks diperbesar. Baris bawah menampilkan lokasi dan tautan ke Tentang, disembunyikan pada layar pendek agar tombol dan ilustrasi tetap muat. Di bawah 24rem tombol Lihat karya mengisi satu baris, diikuti Unduh CV dan Email. Meja kerja piksel berada di kanan nama mulai 52rem atau 42rem pada layar pendek dengan tinggi maksimal 28rem. Pada layar lain, ilustrasi berada di bawah tombol. Monitor memutar adegan kereta melintasi jembatan saat senja. Kereta dan penunjuk waktu mengulang satu siklus setiap 12 detik. Lampu meredup singkat secara bertahap, sorotan piksel hangat jatuh pada permukaan meja, dan daun bergoyang dari pangkalnya. Semua gerakan meja kerja berhenti di luar layar.
- Garis pemisah tipis menandai awal Tentang. Meja kerja dan robot tetap statis saat pengurangan gerak aktif.
- Tentang menampilkan lokasi, pengalaman agensi, pendidikan, daftar fokus dan tautan kontak. Program studi, kampus, dan periode memiliki hierarki tersendiri. Ruang di bawah judul disediakan untuk foto profil. Pada layar sempit bio langsung mengikuti judul.

## Galeri dan riwayat

- Galeri Multimedia mempertahankan empat tautan serta rasio bingkai 16:10. Mulai 48rem, karya utama memakai visual besar di kiri, dua video berikutnya berdampingan, lalu profil Afila menutup galeri dengan visual di kanan. Di layar sempit, gambar selalu di atas judul.
- Dua sudut ember dan tekstur papan catur menandai sampul. Tekstur memudar dalam empat langkah saat hover atau fokus. Label Sampul sementara berada di bawah ilustrasi pada kartu dan halaman detail hingga aset asli tersedia.
- Pengalaman menggabungkan pekerjaan, aktivitas organisasi dan penghargaan dalam satu linimasa. Tautan `#aktivitas` mengarah ke entri HIMATIK PNUP. Robot dekoratif mengikuti guliran di dalam batas linimasa, lalu berhenti sebelum bagian berikutnya. Rincian pekerjaan tetap menggunakan `details`.
- Perangkat kerja dibagi menurut fungsi dan tiap kelompok diawali garis tipis. Ikon 20 × 20 tampil monokrom dengan nama lengkap. Hover mewarnai satu ikon dan fokus keyboard mewarnai kelompoknya. Pengurangan gerak menampilkan perubahan warna langsung dan titik linimasa statis.

## Kontak dan konsistensi halaman

- Kontak Multimedia dan Code memakai judul dua baris. Alamat email bergaris bawah menjadi tindakan utama. Salin email dan LinkedIn memakai tombol berbingkai. Mulai 56rem saluran kontak berada di kanan judul. Di Multimedia, kontak dan footer mengisi satu layar di bawah navbar. Gelombang piksel bergerak saat terlihat dan menjadi statis saat pengurangan gerak aktif. Footer hanya memuat unduhan CV dan tautan kembali ke atas. Code mempertahankan gelombang statis dan tautan beranda di footer.
- Robot interaktif dibatasi pada ilustrasi Hero dan gelombang kontak. Versi dekoratif memakai pola piksel yang sama di meja kerja, sisi linimasa dan saat ikon perangkat kerja disorot. Saat pengurangan gerak aktif, robot terbang disembunyikan dan penanda linimasa tampil diam.
- Beranda utama memakai Space Grotesk untuk kedua pilihan jalur dan gelombang Silk Flow di bawahnya. Code memakai susunan proyek unggulan. Galeri kedua jalur dan detail menggunakan [ProjectFrame](src/components/ProjectFrame.astro). Detail menampilkan indeks dan kategori di atas judul serta panah kembali ke galeri asal.

## Skala konten

Pada ukuran dasar 16px, isi memakai 14px, navigasi dan tombol 13px, serta metadata 12px. Judul Hero maksimal 96px pada desktop, judul bagian 44px dan proyek utama 38px. Tombol utama, tautan navbar, dan footer memakai tinggi minimum 44px. Setiap pilihan bahasa berukuran minimum 44 × 44px, dengan cincin fokus di dalam area sentuh. Metadata galeri, detail, dan periode Experience memakai JetBrains Mono 12px serta warna `meta`. Galeri utama, proyek Code, dan detail berbagi token jarak antarkolom. Gelombang tetap selebar layar.

## Komposisi dan gerak

Tema mendefinisikan kurva `--ease-out` serta token gerak 160, 200, dan 280 ms. Warna angka divider aktif berubah selama 200 ms saat gerak diizinkan. Tombol portofolio memakai transisi transform 300 ms dan warna 240 ms.

Lebar konten bersih maksimal 1200px di dalam wadah 1296px. Jarak dalam tiap sisi 24px hingga lebar layar 760px, 32px di atas 760px dan 48px di atas 1000px. Jarak bawah bagian mengikuti 4,8vw dalam rentang 45–64px. Mulai 48rem, judul dan pengantar berbagi dua kolom sama lebar.

Beranda memakai dua baris tautan berukuran besar dengan ringkasan isi tiap jalur. Logo 24 px berada di samping nama dan pemilih bahasa di kanan. Studi A/B pengembangan memakai ilustrasi tiga lembar graphite dari [StudySheets](src/components/StudySheets.astro).

Sapuan kursor menerangi kisi piksel di sampul karya Multimedia. Fokus keyboard memicu riak dari tengah sampul.

Bidang piksel beranda membentang selebar layar. Lipatan Silk Flow memakai piksel arang beropasitas rendah, aksen ember dan sorotan krem. Kepadatan piksel berkurang di tepi lipatan agar gelombang menyatu dengan latar hitam. Canvas dan SVG memakai skala opasitas yang sama. Gelombang animasi dan SVG statis memakai pola piksel utuh tanpa potongan logo. Kursor menghangatkan sel di sepanjang lintasan. Klik atau ketukan pada bidang memicu satu gelombang lokal. SVG statis dari grid yang sama tampil saat pengurangan gerak aktif atau JavaScript nonaktif. Lihat [hasil pengujian M3](docs/m3-PLAN.md).

Detail memakai bingkai sampul sementara 16:10 yang sama dengan kartu. Jenis dan rasio media sumber dicantumkan di keterangan bingkai. Kontribusi ditampilkan sebelum metadata tahun, peran, dan perangkat lunak. Tautan kembali menuju galeri jalur asal. [Inventaris proyek](docs/m0-PLAN.md) mencatat rasio sumber.

Judul Karya pilihan langsung diikuti kartu proyek. Bagian kontak memakai latar global. Konten Multimedia mengikuti gulir bawaan tanpa paralaks atau fade-in. Pengurangan gerak menonaktifkan gulir halus dan transisi dekoratif terkait.

Lihat [catatan implementasi M1](docs/m1-REVISI.md) untuk perilaku navigasi, pilihan bahasa dan detail interaksi.
