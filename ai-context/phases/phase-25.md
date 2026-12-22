# Fase 25 — Mencatat koreksi rekonsiliasi

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Koreksi positif/negatif membuat selisih menjadi nol.
Prasyarat: [24](phase-24.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): SNAP-03.
- Spesifikasi: [database.md](../specs/database.md) record_reconciliation_adjustment.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [finance-formulas](../skills/finance-formulas/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat record_reconciliation_adjustment RPC untuk pemilik rekening; hitung selisih di server dan pilih grup satu workspace.
2. Buat transaksi source reconciliation yang mengoreksi periode terkait, dengan referensi snapshot dan audit.
3. Cegah koreksi ganda/race, tanpa nominal dari client yang dipercaya begitu saja.

## Selesai jika

- [ ] Koreksi positif/negatif membuat selisih menjadi nol.
- [ ] Klik ulang/request bersamaan tidak menghasilkan koreksi ganda.
- [ ] Partner tidak dapat mengoreksi rekening owner; grup asing ditolak.

Verifikasi khusus: Tes RPC atomik, idempotensi, lintas pemilik, dan tanggal efektif.

Di luar fase: Pencocokan bank otomatis dan penggabungan saldo antar-rekening.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
