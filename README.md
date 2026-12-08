# Fresh & Fold Laundry — POS Preview

Preview UI 5 halaman untuk aplikasi POS laundry (SaaS multi-tenant, rencana wrap Cordova).
**Mode preview**: tidak ada koneksi backend/API, semua data (transaksi, pelanggan, layanan) adalah data dummy yang hanya hidup di memori browser selama sesi berjalan. Login "Masuk dengan Google" bersifat visual saja (tanpa OAuth sungguhan).

## Halaman

- `/login` — Login (visual only)
- `/dashboard` — Dashboard Toko (omzet, status antrian, grafik)
- `/pos` — Transaksi Baru (form POS)
- `/receipt` — Struk (preview struk dari transaksi terakhir yang dibuat)
- `/queue` — Antrian & Status Pesanan

## Tech Stack

- Vite + React 18 + TypeScript
- Tailwind CSS v3 + komponen bergaya shadcn/ui (Radix UI primitives, ditulis manual di `src/components/ui`)
- Sidebar bergaya shadcn "sidebar-07" (https://ui.shadcn.com/blocks/sidebar#sidebar-07), diadaptasi agar tetap berada di dalam frame lebar-tablet (lihat catatan di `src/components/ui/sidebar.tsx`)
- react-router-dom untuk client-side routing
- recharts untuk grafik ringkasan dashboard

## Menjalankan di Lokal

```bash
npm install
npm run dev
```

Buka http://localhost:5173

## Build Produksi

```bash
npm run build
npm run preview   # opsional, untuk cek hasil build secara lokal
```

Hasil build statis ada di folder `dist/`.

## Deploy ke Vercel

1. Push project ini ke repository GitHub/GitLab/Bitbucket.
2. Import project di vercel.com/new — Vercel otomatis mendeteksi framework Vite (build command `npm run build`, output directory `dist`).
3. `vercel.json` sudah disediakan untuk memastikan routing client-side (react-router) tidak 404 saat refresh di rute selain `/`.

Atau lewat CLI:

```bash
npm i -g vercel
vercel
```

## Catatan Arsitektur & Batasan

- **Frontend-only preview**: tidak ada backend/API, database, atau autentikasi sungguhan. Cocok untuk validasi alur & tampilan sebelum tahap implementasi fungsional.
- **Framing lebar tablet**: seluruh aplikasi (sidebar + konten) dibingkai di tengah layar dengan lebar maksimum ~860px (lihat `src/components/layout/app-frame.tsx`), sesuai revisi terakhir — bukan hanya area konten.
- **Sidebar**: diadaptasi dari pola shadcn "sidebar-07". Karena aplikasi dibingkai (bukan full-bleed viewport), sidebar dibuat sebagai flex child dengan posisi `sticky`, bukan `fixed` ke viewport seperti kode stock shadcn. Fitur lanjutan seperti drag-resize rail, penyimpanan status via cookie (untuk SSR), dan shortcut keyboard belum diimplementasikan karena app ini murni client-side (Vite SPA) dan berada di luar scope preview.
- **Kompatibilitas Cordova**: struktur ini sudah cocok untuk static build (`npm run build` menghasilkan HTML/CSS/JS statis di `dist/`) yang bisa langsung dibungkus Cordova nantinya — tanpa perlu dependensi server-side rendering.
