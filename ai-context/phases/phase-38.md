# Fase 38 — Saldo utang dan pelunasan

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Pelunasan tepat membuat saldo menjadi nol.
Prasyarat: [37](phase-37.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): EXP-03.
- Spesifikasi: [database.md](../specs/database.md) settlements.
- Spesifikasi: [rbac.md](../specs/rbac.md) §2.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [finance-formulas](../skills/finance-formulas/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat saldo bersih dari pengeluaran aktif/split dan settlements; setiap pasangan anggota dihitung konsisten.
2. Buat aksi Lunasi milik pembayar dengan nominal/currency/anggota dalam workspace; audit mutasi.
3. Hindari pelunasan ganda pada request ulang; pisahkan seluruh hasil dari tabungan.

## Selesai jika

- [ ] Pelunasan tepat membuat saldo menjadi nol.
- [ ] Soft-deleted expense tidak ikut saldo dan settlement bukan transfer bank nyata.
- [ ] User tidak dapat mencatat pembayaran atas nama orang lain.

Verifikasi khusus: Unit saldo bersih dan tes RLS/idempotensi settlement.

Di luar fase: Payment gateway dan transfer rekening otomatis.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
