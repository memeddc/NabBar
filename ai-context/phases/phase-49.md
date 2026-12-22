# Fase 49 — Rekap bulanan

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Angka rekap sama dengan dashboard pada periode yang sama.
Prasyarat: [48](phase-48.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): GAME-05.
- Spesifikasi: [gamification.md](../specs/gamification.md) §3.6.
- Spesifikasi: [database.md](../specs/database.md) agregat.
- Skill: [notifications-gamification](../skills/notifications-gamification/SKILL.md).
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat agregat bulan sebelumnya dan story ringkas: tabungan, tujuan, streak, badge, target berikutnya.
2. Jadwalkan notifikasi rekap via job yang sudah ada, dengan keunikan per user/bulan.
3. Sediakan arsip, pause/navigasi keyboard, reduced motion dan kartu bagikan privat.

## Selesai jika

- [ ] Angka rekap sama dengan dashboard pada periode yang sama.
- [ ] Nominal tersembunyi tetap tersembunyi pada semua slide/kartu.
- [ ] Rekap dapat dibuka ulang tanpa notifikasi/XP ganda.

Verifikasi khusus: Integrasi agregat/period boundaries dan browser story keyboard.

Di luar fase: Story publik dan template marketing.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
