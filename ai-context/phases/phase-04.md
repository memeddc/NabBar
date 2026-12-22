# Fase 04 — Koneksi Supabase dan tooling database

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Konfigurasi valid tersambung ke project yang dimaksud; credential tidak dicetak.
Prasyarat: [03](phase-03.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): Fondasi backend.
- Spesifikasi: [database.md](../specs/database.md) §0–1.
- Spesifikasi: [security.md](../specs/security.md) §2 Database dan Operasional.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).

## Kerjakan

1. Konfigurasikan Supabase CLI lokal, script reset lokal/test RLS/db lint/generate types, serta panduan akses cloud.
2. Buat konfigurasi server untuk NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, dan NEXT_PUBLIC_APP_URL; contoh env hanya memuat variabel yang dipakai.
3. Jalankan aplikasi lokal; gunakan Supabase lokal atau project testing yang sudah diotorisasi, tanpa membuat resource berbayar. Uji koneksi dengan operasi baca yang tidak mengubah data. Client server dibuat saat dibutuhkan; jangan membuat client admin atau resolver white-label.

## Selesai jika

- [ ] Konfigurasi valid tersambung ke project yang dimaksud; credential tidak dicetak.
- [ ] Env kosong menghasilkan petunjuk konfigurasi yang jelas, tanpa mengarang koneksi sukses.
- [ ] Perintah lokal dan cloud dibedakan; reset lokal tidak bisa salah diarahkan ke hosted.

Verifikasi khusus: Validasi konfigurasi dan koneksi nyata bila credential tersedia; blokir penerapan cloud jika akses DB belum ada.

Di luar fase: Tabel aplikasi, semua enum sekaligus, billing, Storage, pg_cron, pg_net, dan reset cloud.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
