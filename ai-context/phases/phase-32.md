# Fase 32 — Membandingkan dan menunda KPR

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Perbandingan memakai formula/versi yang sama dan angka sesuai kalkulator.
Prasyarat: [31](phase-31.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): KPR-03–05.
- Skill: [finance-formulas](../skills/finance-formulas/SKILL.md).
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Tampilkan 2–4 skenario berdampingan dengan cicilan, biaya, DTI, dan kemampuan DP dari grup Rumah.
2. Tambahkan skenario tunda N bulan dengan asumsi kenaikan harga dan akumulasi setoran.
3. Tangani rata setoran nol/negatif dan saldo belum cukup tanpa tanggal perkiraan palsu.

## Selesai jika

- [ ] Perbandingan memakai formula/versi yang sama dan angka sesuai kalkulator.
- [ ] Kapan DP siap serta skenario tunda sesuai contoh manual.
- [ ] Tabel tetap dapat dipakai pada mobile dan tidak memberi rekomendasi ranking dulu.

Verifikasi khusus: Unit dpReadiness/delayScenario dan browser 2–4 skenario.

Di luar fase: SAW, saran investasi, dan koneksi bank.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
