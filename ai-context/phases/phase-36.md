# Fase 36 — Pengeluaran bersama dan pembagian rata

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: 100001 dibagi dua menghasilkan 50001 untuk pembayar dan 50000 untuk anggota lain.
Prasyarat: [26](phase-26.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): EXP-01–02, EXP-05.
- Spesifikasi: [database.md](../specs/database.md) pengeluaran bersama.
- Spesifikasi: [rbac.md](../specs/rbac.md) §2.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat kategori, shared_expenses, expense_splits, RLS/audit dan soft delete; simpan expense+split secara atomik.
2. Buat daftar/form pengeluaran sendiri dengan pembagian rata antaranggota; sisakan pembulatan ke pembayar.
3. Tegakkan jumlah split = total lewat constraint deferred, tanpa memengaruhi transaksi/saldo tabungan.

## Selesai jika

- [ ] 100001 dibagi dua menghasilkan 50001 untuk pembayar dan 50000 untuk anggota lain.
- [ ] Jumlah split invalid ditolak DB, juga bila API dipanggil langsung.
- [ ] Viewer tidak menulis; partner tidak mengedit pengeluaran pemilik lain.

Verifikasi khusus: Unit pembagian dan tes integrasi constraint/RLS serta total tabungan tetap.

Di luar fase: Persentase/exact, budget, settlement, dan OCR struk.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
