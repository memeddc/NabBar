# Fase 42 — Pengingat sesuai jadwal pengguna

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Timezone/jam tenang melewati tengah malam dan DST dihitung benar.
Prasyarat: [41](phase-41.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): NOTIF-02–03.
- Spesifikasi: [database.md](../specs/database.md) reminder_settings, §7.
- Spesifikasi: [security.md](../specs/security.md) T14.
- Spesifikasi: [gamification.md](../specs/gamification.md) §4–5.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [notifications-gamification](../skills/notifications-gamification/SKILL.md).

## Kerjakan

1. Buat reminder_settings dan form tanggal snapshot, jadwal gajian, jam lokal, jam tenang, serta toggle.
2. Buat shouldSend dan job pg_cron/pg_net yang benar-benar mengisi notifikasi in-app; simpan credential job di Vault/env server.
3. Lindungi endpoint cron, deduplikasi slot kirim, dan batasi non-transaksional satu per hari.

## Selesai jika

- [ ] Timezone/jam tenang melewati tengah malam dan DST dihitung benar.
- [ ] Job diulang tidak menggandakan reminder; user yang sudah setor tidak diingatkan lagi.
- [ ] Tanpa secret ditolak; disabled settings menghentikan pengingat.

Verifikasi khusus: Unit shouldSend dengan waktu eksplisit; integrasi job aman tanpa kirim massal ke akun nyata.

Di luar fase: Web Push, rekap bulanan sebelum datanya tersedia, dan scheduler kedua.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.

Untuk pengujian pribadi, verifikasi dengan trigger job terkendali/waktu eksplisit. Aplikasi/DB lokal harus menyala; hasil ini bukan janji scheduler produksi 24/7. Jangan membeli hosting untuk menyelesaikan tes.
