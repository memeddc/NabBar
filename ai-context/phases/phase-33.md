# Fase 33 — Ranking skenario dengan SAW

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Bobot nol semua ditolak; biaya nol/benefit nol/tie ditangani deterministik.
Prasyarat: [32](phase-32.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): KPR-06.
- Skill: [finance-formulas](../skills/finance-formulas/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat normalisasi cost/benefit dan skor tertimbang untuk skenario yang sudah dapat dibandingkan.
2. Tambahkan slider bobot total 100%, ranking, kontribusi skor, dan penjelasan dua kriteria pembeda.
3. Tetap beri peringatan untuk DTI berisiko dan jelaskan ranking mengikuti asumsi/bobot user.

## Selesai jika

- [ ] Bobot nol semua ditolak; biaya nol/benefit nol/tie ditangani deterministik.
- [ ] Mengubah bobot mengubah skor/ranking sesuai hitung manual.
- [ ] Penjelasan berasal dari kontribusi skor, tanpa klaim nasihat keuangan.

Verifikasi khusus: Unit SAW edge cases dan E2E ubah bobot pada beberapa skenario.

Di luar fase: AI pemberi rekomendasi dan kriteria yang belum disetujui.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
