# Fase 39 — Budget pengeluaran bersama

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Realisasi sesuai expense aktif dan filter periode/timezone.
Prasyarat: [38](phase-38.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): EXP-04.
- Spesifikasi: [database.md](../specs/database.md) budgets.
- Spesifikasi: [design-system.md](../specs/design-system.md) §9.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat budgets per kategori/bulan dengan RLS, currency workspace, dan keunikan periode.
2. Tampilkan realisasi dari pengeluaran aktif, progress dan status 80%/100%.
3. Owner/partner mengatur limit; viewer hanya melihat; status tidak bergantung pada warna saja.

## Selesai jika

- [ ] Realisasi sesuai expense aktif dan filter periode/timezone.
- [ ] Batas nol/invalid serta duplikasi periode ditangani.
- [ ] Peringatan tampil dalam aplikasi tanpa membuat push sebelum fiturnya ada.

Verifikasi khusus: Unit batas 80/100 persen dan integrasi agregat/RLS.

Di luar fase: Budget pengeluaran pribadi lengkap dan push.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
