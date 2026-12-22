# Fase 44 — Maskot Koko dan Kiki

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Maskot konsisten tanpa meniru aset merek lain.
Prasyarat: [43](phase-43.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): GAME-06–07.
- Spesifikasi: [gamification.md](../specs/gamification.md) §2.
- Spesifikasi: [design-system.md](../specs/design-system.md) §7.
- Skill: [ui-components](../skills/ui-components/SKILL.md).
- Skill: [notifications-gamification](../skills/notifications-gamification/SKILL.md).

## Kerjakan

1. Buat SVG orisinal Koko/Kiki dengan ekspresi sesuai spec yang benar-benar dipakai pada empty/error/onboarding/upload.
2. Tambahkan animasi ringan hanya bila perlu; lazy-load aset ekspresi perayaan.
3. Hormati reduced motion dan pengaturan gamifikasi, dengan fallback teks aksesibel.

## Selesai jika

- [ ] Maskot konsisten tanpa meniru aset merek lain.
- [ ] UI dasar tetap ringan dan teks/aksi tetap terbaca.
- [ ] Reduced motion tidak memicu animasi besar.

Verifikasi khusus: Review visual halaman yang berubah, aksesibilitas SVG, dan dua tema.

Di luar fase: Streak, badge, confetti, atau seluruh expression registry yang tidak dipakai.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
