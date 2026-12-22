---
name: ui-components
description: UI Nabung Bareng yang kecil, konsisten, responsif dan aksesibel, tanpa komponen/fitur placeholder.
---

# UI sesuai fitur saat ini

- Baca bagian relevan design-system.md. Cek komponen yang sudah ada sebelum menambah.
- Halaman memakai Server Component; pisahkan interaksi client sekecil perlu. Buat hanya komponen shadcn yang dirender.
- Token CSS untuk warna/spasi; font dan tema konsisten. Jangan membuat katalog seluruh komponen atau menu segera hadir.
- Sejak fase 02 semua teks lewat next-intl en/id. Uang lewat AmountText/AmountInput ketika helper itu hadir pada fase 08; jangan membuat UI uang sebelum kebutuhan fase.
- Data punya loading/empty/error/success yang sesuai; empty state memakai teks/ikon dan satu aksi yang berfungsi. Maskot baru dibuat di fase 44.
- Form native/halaman sederhana boleh cukup. RHF/resolver, Drawer/vaul, toast atau ResponsiveModal hanya bila benar-benar dipakai untuk interaksi fase itu.
- Validasi server tetap otoritatif; izin UI menyembunyikan aksi yang tidak boleh tetapi tidak menggantikan RLS/guard.
- Nonaktifkan submit selama proses dan beri hasil yang jelas. Optimistic update hanya bila rollback dan konsistensi terjamin; tidak wajib untuk semua mutasi uang.
- Navigasi hanya memuat route yang sudah berfungsi. Tambahkan fitur baru ke shell bersama implementasinya, tanpa ruang kosong untuk badge/notifikasi.
- Chart hanya saat ada data/fiturnya, dengan ringkasan teks, tooltip uang dan lazy loading. Tidak menambahkan virtualisasi tanpa kebutuhan terbukti.

## Periksa halaman yang berubah

- 360/768/1280 px; tidak ada scroll horizontal tak disengaja.
- Light/dark dan en/id sejak dukungannya tersedia.
- Keyboard, fokus jelas, label/error field, aria-label ikon dan target sentuh 44 px.
- Kontras AA, status tidak hanya warna, reduced motion.
- Mode sembunyikan uang berlaku pada teks, tooltip, chart, aria dan kartu share yang terkait.

Satu hasil fase harus bisa dicoba dengan data nyata/fixture lokal. Jangan menampilkan angka dummy sebagai seolah data pengguna atau menyebut keberhasilan integrasi yang belum diuji.
