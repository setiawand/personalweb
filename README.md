# Personal Web — Deni Setiawan

Situs personal sederhana berbasis Next.js (App Router) yang menampilkan informasi tentang diri, hobi, pengalaman kerja, dan kontak. Konten disusun menggunakan data statis sehingga mudah diedit dan dipelihara.

## Fitur Utama
- Halaman beranda dengan 4 section: Tentang, Hobi, Pengalaman, Kontak.
- Navigasi anchor dan smooth scroll (`#tentang`, `#hobi`, `#pengalaman`, `#kontak`).
- Data statis yang mudah dikustomisasi di `src/data/profile.ts`.
- Desain responsif dan dukungan mode gelap via `prefers-color-scheme: dark`.
- Aksesibilitas dasar: elemen semantik, `lang="id"`, fokus `:focus-visible`, dan `rel="noopener noreferrer"` untuk tautan eksternal.
- Font lokal menggunakan `next/font` (Geist Sans & Geist Mono).

## Teknologi
- Next.js 14
- React 18
- TypeScript
- CSS Modules (`src/app/page.module.css`) + Global CSS (`src/app/globals.css`)

## Struktur Direktori Singkat
```
src/
  app/
    layout.tsx         # Kerangka HTML global & metadata
    page.tsx           # Halaman beranda
    page.module.css    # Style modular untuk halaman beranda
    globals.css        # Style global & variabel tema
    fonts/             # Font lokal (Geist)
  data/
    profile.ts         # Sumber data statis (profil, hobi, pengalaman, kontak)
```

## Menjalankan Secara Lokal
Prasyarat: Node.js versi 18+ (disarankan LTS) dan npm.

1. Instal dependencies:
   ```bash
   npm install
   ```
2. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
3. Buka di browser:
   ```
   http://localhost:3000/
   ```

Jika port 3000 sudah terpakai, jalankan dengan port lain:
```bash
npm run dev -- -p 3001
```

## Mode Produksi
Bangun dan jalankan build produksi:
```bash
npm run build
npm run start
```
Secara default terbuka di `http://localhost:3000`.

## Kustomisasi Konten
- Edit data profil, hobi, pengalaman, dan kontak di: `src/data/profile.ts`.
- Ubah style halaman beranda di: `src/app/page.module.css`.
- Ubah tema global dan warna di: `src/app/globals.css`.
- Atur judul dan deskripsi (metadata) di: `src/app/layout.tsx`.

## Troubleshooting
- Install error: coba bersihkan lalu install ulang
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```
- Port konflik: gunakan opsi `-p` saat `npm run dev`.

## Deployment (Opsional)
Cara termudah adalah menggunakan Vercel:
- Hubungkan repository `setiawand/personalweb` ke Vercel.
- Deploy langsung dari branch `main`.


## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
