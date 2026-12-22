# Fase 46 — High five pasangan

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: High five maksimal sekali per workspace/minggu walaupun event diproses ulang.
Prasyarat: [45](phase-45.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): GAME-02.
- Spesifikasi: [gamification.md](../specs/gamification.md) §3.2.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [notifications-gamification](../skills/notifications-gamification/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Deteksi kedua anggota aktif setor pada minggu Senin–Minggu yang sama dengan aturan timezone yang terdokumentasi.
2. Simpan event unik mingguan, tampilkan high five dan notifikasi lewat saluran yang sudah ada.
3. Evaluasi setelah commit, hormati gamifikasi off/reduced motion, dan jangan membuat no-op hook baru.

## Selesai jika

- [ ] High five maksimal sekali per workspace/minggu walaupun event diproses ulang.
- [ ] Satu anggota saja, viewer, atau transfer antargrup tidak memicu.
- [ ] Batas minggu lintas timezone diuji dan konsisten.

Verifikasi khusus: Unit minggu/timezone dan tes keunikan event bersamaan.

Di luar fase: XP, level, badge, dan leaderboard.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
