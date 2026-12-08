# PRD — Fase Awal (UI Preview, 5 Halaman)
## Aplikasi POS Laundry — SaaS Multi-Tenant

**Versi:** 2.0 (revisi — dipersempit jadi 5 halaman, preview UI saja)
**Tanggal:** 28 Agustus 2026
**Rujukan:** Turunan dari `PRD-POS-Laundry-SaaS.md` (dokumen lengkap)

---

## 1. Tujuan Fase Ini

Membangun **preview visual/UI** dari 5 halaman inti — bukan aplikasi fungsional. Tidak ada integrasi backend, tidak ada data transaksi sungguhan, tidak ada penyimpanan data (baik ke server maupun local storage/IndexedDB). Tujuannya murni untuk melihat dan memvalidasi tampilan, layout, dan alur navigasi antar halaman sebelum masuk ke tahap implementasi fungsional.

**Asumsi yang saya ambil** (mohon dikoreksi jika salah):
- "Belum ada transaksi data" berarti: form/tombol ada dan bisa diklik (interaktif secara UI — misal navigasi antar halaman, buka modal), tapi **tidak** memanggil API dan **tidak** menyimpan apapun secara persisten.
- Data yang ditampilkan (nama pelanggan, daftar layanan, angka omzet, status antrian) adalah **data dummy/hardcode** di frontend, bukan dari database.
- Login Google **belum tentu perlu fungsional penuh** di preview ini — perlu dikonfirmasi: apakah halaman Login cukup ditampilkan secara visual (tombol "Login dengan Google" tanpa OAuth flow sungguhan), atau OAuth-nya memang harus jalan di tahap ini?
- Role yang direpresentasikan di preview: **Staff** (karena 4 dari 5 halaman — Dashboard, POS, Cetak Struk, Antrian — adalah wilayah kerja Staff/Admin toko, bukan Super Admin/Developer).
- Multi-tenant (pemilih toko) **tidak termasuk** di 5 halaman ini — preview langsung asumsikan sudah berada di satu toko/tenant tertentu.

---

## 2. Halaman yang Termasuk (5 Halaman)

| # | Halaman | Isi UI |
|---|---|---|
| 1 | **Login** | Tampilan layar login, tombol "Login dengan Google" |
| 2 | **Dashboard Toko** | Ringkasan omzet harian (angka dummy), status antrian (jumlah per status: diterima/diproses/selesai/diambil), grafik/ringkasan sederhana |
| 3 | **POS / Transaksi Baru** | Form input transaksi: pilih/isi nama pelanggan, pilih jenis layanan & harga (dari daftar dummy), input qty/berat, kalkulasi total otomatis (di sisi client, tanpa simpan) |
| 4 | **Cetak/Kirim Struk** | Tampilan preview struk (layout siap cetak) dari data transaksi yang baru diisi di halaman POS (data sementara, tidak persisten) |
| 5 | **Antrian & Status Pesanan** | List transaksi dummy dengan status berbeda-beda, UI untuk mengubah status (perubahan hanya di state lokal sementara, hilang saat refresh) |

---

## 3. Di Luar Scope Preview Ini

- Integrasi API/backend apapun
- Autentikasi Google yang sungguhan berjalan (kecuali dikonfirmasi perlu — lihat pertanyaan di Bagian 1)
- Penyimpanan data (server, database, maupun local storage/IndexedDB)
- Offline support & sync
- RBAC fungsional (role lain: Admin, Super Admin, Developer, Pemilih Toko/Tenant)
- Manajemen Staff, Layanan & Harga, Pelanggan, Outlet, Laporan, Pengaturan Toko
- Push notification

---

## 4. Tech Stack

Sama seperti dokumen PRD lengkap dari sisi tooling (Vite + React + TypeScript, shadcn/ui + Tailwind, react-router-dom untuk navigasi antar 5 halaman). Karena tidak ada data sungguhan di fase ini, TanStack Query, Zustand (session/tenant), axios, dan Dexie.js **belum diperlukan** — cukup local component state (`useState`) untuk data dummy dan interaksi form.

---

## 5. Definition of Done (Fase Ini)

- 5 halaman di atas bisa diakses dan dinavigasi (Login → Dashboard → POS → Cetak Struk → Antrian, dengan alur yang masuk akal).
- Form di halaman POS bisa diisi dan menghasilkan preview struk yang sesuai input (tanpa simpan ke mana pun).
- Perubahan status di halaman Antrian terlihat berubah di UI (state lokal), meski tidak persisten.
- Tampilan responsif dan konsisten dengan shadcn/ui + Tailwind.
- Tidak ada pemanggilan API eksternal maupun penyimpanan data di luar sesi browser saat itu.

---

## 6. Yang Perlu Dikonfirmasi Sebelum Mulai Build

1. Apakah tombol "Login dengan Google" perlu benar-benar menjalankan OAuth flow, atau cukup tampilan visual saja untuk preview ini?
2. Apakah 5 halaman ini perlu dibungkus dalam satu alur berurutan (wizard-like) untuk demo, atau cukup bisa diakses bebas lewat menu/navigasi?
3. Apakah ada referensi desain/mockup yang sudah ada (Figma dll), atau desain diserahkan sepenuhnya ke saya berdasarkan shadcn/ui?
