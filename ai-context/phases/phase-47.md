# Fase 47 — Milestone tujuan dan perayaan

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Event ulang dan saldo turun-naik tidak menggandakan milestone yang sama.
Prasyarat: [46](phase-46.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): GAME-03, GAME-07.
- Spesifikasi: [gamification.md](../specs/gamification.md) §3.3.
- Spesifikasi: [security.md](../specs/security.md) T13.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [notifications-gamification](../skills/notifications-gamification/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Simpan capaian 10/25/50/75/100% satu kali per grup/level dan evaluasi dari saldo yang sah.
2. Buat toast/celebration yang benar-benar dipicu event; lazy-load motion/confetti saat dipakai.
3. Untuk 100%, buat kartu bagikan dengan nominal tersembunyi default dan fallback unduh.

## Selesai jika

- [ ] Event ulang dan saldo turun-naik tidak menggandakan milestone yang sama.
- [ ] Reduced motion/gamification off memakai respons sederhana.
- [ ] Kartu bagikan tidak membocorkan nominal tanpa opt-in.

Verifikasi khusus: Unit crossing/idempotensi dan browser perayaan/mode privasi.

Di luar fase: XP, level, dan ekspor laporan.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
