# Fase 48 — Badge dan level pasangan

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Evaluasi ulang/concurrent tidak menggandakan XP atau badge.
Prasyarat: [47](phase-47.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): GAME-04.
- Spesifikasi: [gamification.md](../specs/gamification.md) §3.4–5.
- Spesifikasi: [database.md](../specs/database.md) achievements/progress.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [notifications-gamification](../skills/notifications-gamification/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat achievements/progress dan event ledger agar XP maksimal per event/periode bisa ditegakkan atomik.
2. Implementasikan badge/XP untuk aktivitas yang sudah ada sesuai spec, backfill secara terkontrol.
3. Tampilkan badge dan level; kemajuan dihargai dari konsistensi, bukan besar nominal.

## Selesai jika

- [ ] Evaluasi ulang/concurrent tidak menggandakan XP atau badge.
- [ ] Limit setoran yang menghasilkan XP per bulan berlaku.
- [ ] Badge tidak dicabut; perhitungan current state dan reward historis dibedakan.

Verifikasi khusus: Unit evaluasi/threshold level dan integrasi ledger idempoten.

Di luar fase: Leaderboard antaranggota/pasangan dan badge fitur backlog.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
