# Fase 26 — Kalkulator kebutuhan menabung

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Target tercapai, deadline lewat, bunga nol dan pembulatan ditangani.
Prasyarat: [25](phase-25.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): CALC-01–04.
- Spesifikasi: [database.md](../specs/database.md) savings_groups.
- Spesifikasi: [rbac.md](../specs/rbac.md) §2.
- Skill: [finance-formulas](../skills/finance-formulas/SKILL.md).
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat savingsPlan: target, deadline, saldo grup, asumsi inflasi/imbal hasil, dan kebutuhan setoran bulanan.
2. Tampilkan proyeksi, pembagian rata/custom anggota, dan peringatan penghasilan sesuai config regional yang benar-benar dipakai.
3. Owner/partner dapat menjadikan hasil target grup; viewer hanya simulasi/baca.

## Selesai jika

- [ ] Target tercapai, deadline lewat, bunga nol dan pembulatan ditangani.
- [ ] Jumlah pembagian persis sama dengan kebutuhan total.
- [ ] Asumsi/disclaimer jelas dan perubahan target lolos izin server/RLS.

Verifikasi khusus: Unit rumus dengan hitung manual dan integrasi update target.

Di luar fase: KPR, investasi otomatis, dan rekomendasi produk keuangan.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
