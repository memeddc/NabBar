# Fase 16 — Mencatat setoran dan penarikan

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Owner/partner mencatat transaksi miliknya dan melihat hasil setelah refresh.
Prasyarat: [15](phase-15.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): TXN-01, TXN-04.
- Spesifikasi: [database.md](../specs/database.md) transactions, activity_logs.
- Spesifikasi: [security.md](../specs/security.md) T1–3, T16.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat transactions untuk input manual, RLS, audit, serta FK komposit/trigger yang menjaga rekening dan grup dalam workspace yang sama.
2. Buat form rekening sendiri, grup aktif, nominal positif < 10^15, tanggal dan catatan; simpan source manual.
3. Tampilkan transaksi tersimpan dan tambahkan aksi setor ke navigasi. Total tidak menghitung transaksi sebelum opening_date.

## Selesai jika

- [ ] Owner/partner mencatat transaksi miliknya dan melihat hasil setelah refresh.
- [ ] Rekening orang lain, grup workspace lain, nominal invalid, dan viewer ditolak DB/server.
- [ ] Audit ada sejak pencatatan; grup bertransaksi tidak bisa dihapus.

Verifikasi khusus: E2E catat manual; tes RLS empat persona, FK, pemilik dan mata uang.

Di luar fase: Upload, after-save hook kosong, dan fitur edit/hapus.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
