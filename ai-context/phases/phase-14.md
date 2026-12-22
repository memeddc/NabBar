# Fase 14 — Rekening milik anggota

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Nomor rekening hanya 4 digit, tanpa field nomor lengkap.
Prasyarat: [13](phase-13.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): ACC-01–03.
- Spesifikasi: [database.md](../specs/database.md) bank_accounts.
- Spesifikasi: [rbac.md](../specs/rbac.md) §2.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat bank_accounts, constraint mata uang workspace, pemilik dari auth.uid(), kolom immutable, RLS, dan audit.
2. Buat tambah/edit/nonaktifkan rekening sendiri: bank, label, 4 digit terakhir, saldo awal dan tanggal.
3. Pakai helper money yang sudah ada; anggota boleh membaca bersama, hanya pemilik owner/partner boleh mutasi.

## Selesai jika

- [ ] Nomor rekening hanya 4 digit, tanpa field nomor lengkap.
- [ ] Partner tidak mengubah rekening owner; viewer hanya membaca.
- [ ] Rekening nonaktif tidak ditawarkan untuk transaksi baru; saldo/currency valid.

Verifikasi khusus: Tes RLS, pemalsuan owner/workspace/currency, serta form rekening.

Di luar fase: Transaksi, impor bank, daftar bank multi-negara yang belum diperlukan.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
