# Fase 37 — Split persentase dan nominal pasti

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Jumlah bagian selalu tepat sama dengan total.
Prasyarat: [36](phase-36.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): EXP-02.
- Spesifikasi: [database.md](../specs/database.md) expense_splits.
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Perluas form split dengan percentage/exact menggunakan helper allocate yang sama.
2. Validasi jumlah persentase 100 dan jumlah nominal = total di client/server serta constraint DB.
3. Tampilkan pratinjau pembagian dan pembulatan yang transparan.

## Selesai jika

- [ ] Jumlah bagian selalu tepat sama dengan total.
- [ ] Persentase berlebih/kurang, anggota asing, dan share negatif ditolak.
- [ ] Edit pembagian mengganti seluruh split secara atomik.

Verifikasi khusus: Unit rounding/validation dan integrasi update split.

Di luar fase: Mata uang berbeda dan settlement.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
