# Fase 45 — Streak menabung

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Bulan terlewat memutus current, best tetap; viewer bukan peserta streak pasangan.
Prasyarat: [44](phase-44.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): GAME-01.
- Spesifikasi: [gamification.md](../specs/gamification.md) §3.1.
- Spesifikasi: [database.md](../specs/database.md) member_streaks.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [notifications-gamification](../skills/notifications-gamification/SKILL.md).

## Kerjakan

1. Buat member_streaks dan progres streak pasangan dari setoran nyata per bulan/timezone.
2. Hubungkan evaluasi sesudah commit dan backfill data yang sudah ada; transfer/reconciliation bukan setoran kebiasaan baru.
3. Tampilkan current/best dan reminder streak risk melalui saluran notifikasi yang sudah tersedia.

## Selesai jika

- [ ] Bulan terlewat memutus current, best tetap; viewer bukan peserta streak pasangan.
- [ ] Evaluasi ulang/backfill tidak menggandakan hasil atau notifikasi.
- [ ] Perubahan/hapus setoran memiliki aturan perhitungan yang terdokumentasi.

Verifikasi khusus: Unit pergantian bulan/timezone serta integrasi evaluasi idempoten.

Di luar fase: XP/badge, leaderboard, dan hukuman karena nominal kecil.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
