# Fase 13 — Platform Admin, Paket & Kuota, Mode Support

## Tujuan
Toto sebagai pemilik produk bisa memantau platform dan membantu user **tanpa** bisa mengintip data keuangan mereka sembarangan; batas paket ditegakkan konsisten.

## Baca dulu
PRD §7.15 ADM, BILL, §9 · `specs/rbac.md` · ADR-011 · `specs/security.md` T12.

## Tugas
1. `requireAdmin`: cek `platform_admins` + MFA `aal2` (paksa enroll TOTP saat admin pertama login).
2. Halaman MFA (enroll & verify) untuk semua user (opsional) dan wajib untuk admin.
3. `/[locale]/admin`: statistik dari `admin_platform_stats()` (hanya agregat: user, workspace, DAU/MAU, per paket, OCR bulan ini, export, error); cari akun berdasarkan email → hanya data akun (tanggal daftar, status, paket workspace), bukan data keuangan.
4. Aksi admin: blokir/buka akun (`is_blocked`), ubah paket workspace manual, kirim email reset. Semua tercatat (`actor_kind='admin'`).
5. Support grant: owner di Pengaturan → "Izinkan tim support melihat (24 jam)" + cabut; admin melihat daftar grant aktif dan membuka tampilan read-only workspace tersebut; banner jelas "Mode support — read-only"; setiap akses tercatat dan muncul di log aktivitas user.
6. `lib/billing`: `can(ws, feature)`, `checkLimit(ws, metric)`, dipakai di: jumlah grup, OCR, skenario KPR, export, rencana, viewer. Halaman "Paket" yang menjelaskan perbedaan Free/Pro (tanpa pembayaran; tombol "Segera hadir").
7. `lib/tenant` dilengkapi: config branding per tenant (nama, logo, warna, domain), `app/manifest.ts` dinamis per tenant; README bagian "Menambah tenant dedicated".

## Acceptance criteria
- [ ] Admin tanpa grant: query ke data keuangan workspace mana pun → 0 baris (tes RLS).
- [ ] Admin dengan grant: bisa membaca, tidak bisa mengubah; setelah 24 jam/dicabut → tidak bisa lagi.
- [ ] User melihat entri "Tim support melihat workspace" di log aktivitas.
- [ ] Admin tanpa MFA tidak bisa membuka `/admin`.
- [ ] Batas paket free (mis. grup ke-4) ditolak di server dengan pesan ramah.
