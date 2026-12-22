# Fase 41 — Pusat notifikasi dalam aplikasi

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: User hanya membaca/menandai notifikasinya sendiri.
Prasyarat: [40](phase-40.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): NOTIF-01.
- Spesifikasi: [database.md](../specs/database.md) notifications.
- Spesifikasi: [gamification.md](../specs/gamification.md) §4.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat notifications privat per user, lonceng, daftar, unread dan tandai dibaca.
2. Hubungkan event yang sudah tersedia, mulai aktivitas pasangan dan budget alert; tulis notifikasi melalui jalur server tepercaya.
3. Gunakan key terjemahan, deep link yang divalidasi, serta event id untuk mencegah duplikasi.

## Selesai jika

- [ ] User hanya membaca/menandai notifikasinya sendiri.
- [ ] Mutasi yang gagal tidak membuat notifikasi; event ulang tidak menggandakan.
- [ ] Lonceng hanya muncul setelah benar-benar berfungsi.

Verifikasi khusus: Tes RLS notifikasi, idempotensi dan browser read/unread.

Di luar fase: Web Push, cron pengingat, maskot, dan broadcast admin.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
