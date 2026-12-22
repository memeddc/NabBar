# Fase 22 — Tren dan filter dashboard

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Tren dan total filter sesuai riwayat aktif; transfer internal tidak membesar-besarkan setoran.
Prasyarat: [21](phase-21.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): DASH-04, DASH-07.
- Spesifikasi: [design-system.md](../specs/design-system.md) §6, §9.
- Spesifikasi: [database.md](../specs/database.md) transactions.
- Skill: [finance-formulas](../skills/finance-formulas/SKILL.md).
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Tambahkan tren 12 bulan dan filter periode, anggota, grup pada agregat dashboard.
2. Pasang Recharts hanya untuk chart yang dirender; gunakan lazy loading dan warna token.
3. Sediakan ringkasan teks/tabel aksesibel; uji tanggal berdasarkan timezone profil.

## Selesai jika

- [ ] Tren dan total filter sesuai riwayat aktif; transfer internal tidak membesar-besarkan setoran.
- [ ] Periode batas bulan/tahun benar untuk timezone berbeda.
- [ ] Chart terbaca tanpa warna dan tanpa scroll horizontal.

Verifikasi khusus: Integrasi agregat dan boundary timezone; browser chart/filter.

Di luar fase: Analitik platform dan forecasting kompleks.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
