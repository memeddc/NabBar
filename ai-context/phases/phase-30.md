# Fase 30 — Kalkulator KPR

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Bunga nol, tenor minimal, perpindahan fase, dan bulan terakhir menghasilkan saldo nol.
Prasyarat: [26](phase-26.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): KPR-01–02, KPR-08.
- Skill: [finance-formulas](../skills/finance-formulas/SKILL.md).
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat anuitas, fixed→floating, biaya awal, DTI, dan amortisasi sebagai fungsi murni dengan pembulatan minor unit yang teruji.
2. Buat form asumsi dan hasil: cicilan per fase, total bunga/bayar, status DTI, tabel amortisasi dan CSV.
3. Gunakan default regional sebagai asumsi yang dapat diubah; beri disclaimer dan label Mortgage pada en.

## Selesai jika

- [ ] Bunga nol, tenor minimal, perpindahan fase, dan bulan terakhir menghasilkan saldo nol.
- [ ] Jumlah pokok amortisasi sama dengan pinjaman; contoh hitung manual cocok ±1 minor unit.
- [ ] Input tidak valid ditolak dan DTI memakai cicilan tertinggi.

Verifikasi khusus: Unit rumus beserta coverage cabang dan browser form kedua locale.

Di luar fase: Penyimpanan skenario, bandingkan, ranking SAW, KPR syariah, dan preset negara baru.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
