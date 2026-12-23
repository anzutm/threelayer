# ThreeLayer

Portofolio Fajar Adillah, Multimedia Designer berbasis di Indonesia. Situs statis ini menampilkan karya desain visual, motion graphics, produksi video, dan web dalam bahasa Indonesia dan Inggris. ThreeLayer menggunakan Astro, Tailwind CSS, dan tema Noir Ember.

## Menjalankan secara lokal

Gunakan Node.js 22.23.4 atau lebih baru.

```sh
npm ci
npm run dev
```

Buka [localhost:4321](http://localhost:4321). Beranda Indonesia berada di `/`, sedangkan versi Inggris berada di `/en/`.

## Build dan preview

```sh
npm run build
npm run preview
```

Astro menghasilkan berkas statis di `dist/`. Untuk Cloudflare Pages, gunakan `npm run build` sebagai perintah build dan `dist` sebagai direktori keluaran.

## Struktur proyek

- [`src/data/`](src/data/) memuat terjemahan, profil, dan data karya.
- [`src/pages/`](src/pages/) memuat rute beranda dan detail karya untuk kedua bahasa.
- [`src/components/`](src/components/) memuat komponen yang dipakai bersama.
- [`DESIGN.md`](DESIGN.md) mendokumentasikan token dan tata letak Noir Ember.
- [`docs/m0-PLAN.md`](docs/m0-PLAN.md) mencatat inventaris karya dan tahapan pengembangan.

## Hak cipta

Hak cipta ThreeLayer dilindungi. Ketentuan penggunaan dan cakupannya tercantum dalam [LICENSE](LICENSE).
