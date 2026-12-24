# ThreeLayer

Portofolio Fajar Adillah Darwis, Multimedia Designer berbasis di Indonesia. Situs statis ini menampilkan karya desain visual, motion graphics, produksi video, dan web dalam bahasa Indonesia dan Inggris. ThreeLayer menggunakan Astro 7 dan Tailwind CSS v4 melalui Vite. Multimedia menggunakan grid Swiss Editorial dengan potret sinematik. Beranda, Code, dan detail karya menggunakan tema dasar Noir Ember.

## Menjalankan secara lokal

Gunakan Node.js 22.23.4 atau lebih baru.

```sh
npm ci
npm run dev
```

Buka [localhost:4321](http://localhost:4321). Beranda Indonesia (`/`) dan Inggris (`/en/`) menyediakan pilihan jalur Multimedia Designer dan Code.

## Rute

| Halaman | Indonesia | English |
| --- | --- | --- |
| Pilihan jalur | `/` | `/en/` |
| Multimedia Designer | `/multimedia/` | `/en/multimedia/` |
| Code | `/code/` | `/en/code/` |
| Detail karya | `/works/{slug}/` | `/en/works/{slug}/` |

Astro membangun 16 halaman statis, termasuk lima detail karya per bahasa, serta dua SVG cadangan untuk gelombang beranda. Studi beranda A/B di `/m25/a/`, `/m25/b/` dan padanan Inggris tersedia saat menjalankan server pengembangan.

## Interaksi dan aksesibilitas

Multimedia memakai grid editorial 12 kolom, Neue Montreal dan Space Grotesk. Menu layar penuh menyediakan tautan lima bagian, penanda bagian aktif dan akses Code. Escape menutup menu. Transisi sampul ke detail menggunakan View Transitions bila tersedia. Gerak masuk mengikuti preferensi pengurangan gerak. Robot dekoratif mengikuti linimasa Experience jika pengurangan gerak dinonaktifkan. Potret Hero menautkan Karya. Foto pada Hero dan Tentang memakai ukuran responsif dari Astro. Animasi gelombang beranda berhenti saat keluar dari area tampilan. Kontak Multimedia dan Code memakai [ember.svg](src/assets/ember.svg) tanpa canvas atau robot. Interaksi menggunakan CSS dan JavaScript browser. [Catatan B5 dan B6](docs/IMPROVEMENT-BATCHES.md#hasil-b5--gerak-dan-performa) memuat hasil pengukuran historis sebelum perubahan fotografi.

## Media Multimedia

- Hero memakai `public/photos/fajar-adillah-darwis.jpg` dengan motion blur asli. Tentang memakai [PP .jpg](public/photos/PP%20.jpg) selebar kisi dengan rasio asli 3253 × 1347.
- Kartu desain menampilkan karya media sosial Afila dengan label karya terkait. Sampul Legaltag memakai frame dari video pada detik 19,6. Video hanya diputar atas permintaan di halaman detail.
- Smartick dan profil perusahaan Afila memakai sampul lokal, pemutar YouTube pada domain youtube-nocookie.com dan tautan langsung. Pemutaran memerlukan akses internet. Daftar media dan rasio ada di [inventaris](docs/m0-PLAN.md).

## Build dan preview

```sh
npm run build
npm run preview
```

Astro menghasilkan berkas statis di `dist/`. Untuk Cloudflare Pages, gunakan `npm run build` sebagai perintah build dan `dist` sebagai direktori keluaran.

## Verifikasi

`package.json` menyediakan perintah dev, build, preview, dan Astro CLI. Belum ada skrip tes otomatis di repositori. Setelah build, buka alamat yang dicetak oleh preview dan ikuti [alur pemeriksaan](docs/m1-REVISI.md#pemeriksaan-versi-aktif). Periksa juga tampilan dengan gerak dikurangi serta tautan detail pada kedua bahasa.

## Struktur proyek

- [`src/data/`](src/data/) memuat terjemahan, profil, dan data karya.
- [`src/pages/`](src/pages/) memuat rute pilihan jalur, halaman karier, dan detail karya untuk kedua bahasa.
- [`src/components/`](src/components/) memuat komponen yang dipakai bersama.
- [`src/styles/global.css`](src/styles/global.css) dan [`colors.css`](src/styles/colors.css) memuat fondasi bersama. [`multimedia.css`](src/styles/multimedia.css) membatasi gaya editorial pada halaman Multimedia.
- [`DESIGN.md`](DESIGN.md) memetakan tema dasar, grid 12 kolom, tipografi, fotografi, breakpoint, dan gerak ke komponen sumber.
- [`docs/m0-PLAN.md`](docs/m0-PLAN.md) mencatat inventaris karya dan tahapan pengembangan. [Catatan M2](docs/m2-PLAN.md) menyimpan riwayat studi visual dan pemeriksaan lokal. [Catatan M3](docs/m3-PLAN.md) menjelaskan gelombang piksel di beranda, latar kontak, interaksi, serta hasil uji historis.

## Hak cipta

Hak cipta ThreeLayer dilindungi. Ketentuan penggunaan dan cakupannya tercantum dalam [LICENSE](LICENSE).
