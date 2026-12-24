# ThreeLayer

Portofolio Fajar Adillah Darwis, Multimedia Designer berbasis di Indonesia. Situs statis ini menampilkan karya desain visual, motion graphics, produksi video, dan web dalam bahasa Indonesia dan Inggris. ThreeLayer menggunakan Astro, Tailwind CSS v4 melalui Vite, dan tema Noir Ember.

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

Astro membangun 16 halaman statis, termasuk lima detail karya per bahasa, serta empat SVG gelombang. Studi beranda A/B di `/m25/a/`, `/m25/b/` dan padanan Inggris tersedia saat menjalankan server pengembangan.

## Interaksi

Multimedia menandai divider bagian aktif selama halaman digulir. Robot dekoratif mengikuti linimasa Experience jika pengurangan gerak dinonaktifkan. Animasi meja kerja dan gelombang berhenti saat keluar dari area tampilan. Palet gelombang kontak memiliki SVG statis untuk mode pengurangan gerak. Interaksi menggunakan CSS dan JavaScript browser. [Catatan B5 dan B6](docs/IMPROVEMENT-BATCHES.md#hasil-b5--gerak-dan-performa) memuat hasil pengukuran dan pemeriksaan lokal.

## Build dan preview

```sh
npm run build
npm run preview
```

Astro menghasilkan berkas statis di `dist/`. Untuk Cloudflare Pages, gunakan `npm run build` sebagai perintah build dan `dist` sebagai direktori keluaran.

## Struktur proyek

- [`src/data/`](src/data/) memuat terjemahan, profil, dan data karya.
- [`src/pages/`](src/pages/) memuat rute pilihan jalur, halaman karier, dan detail karya untuk kedua bahasa.
- [`src/components/`](src/components/) memuat komponen yang dipakai bersama.
- [`DESIGN.md`](DESIGN.md) mendokumentasikan token dan tata letak Noir Ember.
- [`docs/m0-PLAN.md`](docs/m0-PLAN.md) mencatat inventaris karya dan tahapan pengembangan. [Catatan M2](docs/m2-PLAN.md) menyimpan riwayat studi visual dan pemeriksaan lokal. [Catatan M3](docs/m3-PLAN.md) menjelaskan gelombang piksel di beranda dan kontak Multimedia, interaksi, serta hasil uji historis.

## Hak cipta

Hak cipta ThreeLayer dilindungi. Ketentuan penggunaan dan cakupannya tercantum dalam [LICENSE](LICENSE).
