# Audit ThreeLayer

Audit mencakup beranda, kedua jalur karier, lima detail karya, versi ID/EN, empat SVG gelombang, dan dokumen proyek. Pemeriksaan visual dilakukan di Chromium lokal menggunakan preview produksi.

## Status setelah audit

Catatan di bawah mendokumentasikan pemeriksaan awal sebelum B0. Versi sekarang memakai potret Hero, potret Fajar, empat sampul Multimedia dan transisi ke detail. Sampul HIMATIK masih sementara. Lihat [inventaris](../../docs/m0-PLAN.md) dan [panduan visual](../../DESIGN.md).

## Temuan dan perbaikan awal

| Temuan | Perbaikan |
| --- | --- |
| Akses lewati navigasi hanya tersedia di Multimedia. | Pindahkan tautan ke Layout dan beri target fokus `#main` di seluruh templat. |
| GSAP dan Lenis terdaftar, sementara interaksi memakai CSS dan JavaScript bawaan. | Hapus kedua dependensi dari manifest dan lockfile. |
| Dua komponen hanya membungkus satu kartu, beberapa komponen lama tidak dirender, dan beberapa kunci terjemahan tidak mempunyai pemakai. | Pakai WorkCard langsung, hapus modul tanpa pemanggil, dan pangkas kunci ID/EN bersama. |
| Dokumen mencampur rancangan lama dengan implementasi yang berlaku. | Perbarui README, AGENTS, DESIGN, dan catatan M0–M3. Tandai usulan serta hasil lama sebagai arsip. M4 yang sebelumnya dihapus tetap dihapus. |

Hasil pemeriksaan wiring mempertahankan 34 tautan sumber dan 44 dari 46 ID sumber. ID `teknologi` dan `technology-title` hanya berada di komponen Technology yang tidak pernah dirender. Berkas yang dikeluarkan adalah Design dan Video yang digantikan pemanggilan WorkCard, serta Technology, PixelOrbit, ThreeLayer, dan renderer sculpture yang sudah tidak tersambung ke rute. Aset sumber tetap tersedia.

Detektor melaporkan 11 kandidat. Gradasi nama, kilau robot, hover lokal, label monospasi, dan tanda pemisah dipertahankan sebagai keputusan visual yang sudah dipakai. Kandidat lain berada pada contoh HTML di `src/references/`, yang tidak diterbitkan sebagai halaman.

## Pemeriksaan setelah perubahan

- Build menghasilkan 16 halaman dan 4 SVG. Rute, tautan lokal, pemilih bahasa, PDF CV, dan tujuan kembali dari halaman detail diperiksa pada hasil produksi.
- Pemeriksaan DOM mencakup ID ganda, referensi ARIA yang diperiksa, target fokus tautan lewati navigasi, dan overflow horizontal. Semua 16 halaman lolos pada lebar 375, 768, 1280, dan 1920 px. Pemeriksaan rute tambahan mencakup lebar 320 dan 390 px.
- Clipboard menampilkan pesan berhasil pada Multimedia dan Code dalam ID dan EN. Rincian Experience terbuka. Monitor menuju Karya lewat klik, keyboard, dan sentuhan emulasi. Divider Multimedia menandai lima bagian.
- Tangkapan layar diperiksa pada empat templat produksi. Pemeriksaan DOM dijalankan dengan pengurangan gerak aktif. Tautan relatif pada Markdown proyek diperiksa.

## Batas pemeriksaan saat audit awal

Performa belum diprofilkan ulang. Perangkat fisik, pembaca layar, browser selain Chromium, pembesaran browser 200%, dan status tautan eksternal belum diuji. Aset karya masih memakai sampul sementara. Foto Tentang dan media asli menunggu bahan yang disetujui pemilik. Paket skill lokal dan dokumentasi vendor berada di luar dokumentasi produk.
