# Fase 34 — Membuat rencana pernikahan

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Rencana dan komponen template tampil sesuai locale.
Prasyarat: [26](phase-26.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): PLAN-01–02, PLAN-04.
- Spesifikasi: [database.md](../specs/database.md) event_plans, event_plan_items.
- Spesifikasi: [rbac.md](../specs/rbac.md) §2.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat event_plans bertipe wedding, tanggal, kontribusi lain, dan linked_group_id dalam workspace yang sama; RLS dan audit.
2. Buat alur rencana baru dan template komponen en/id melalui event_plan_items minimal yang langsung ditampilkan.
3. Hubungkan atau buat grup tabungan secara atomik tanpa mengecek paket berbayar.

## Selesai jika

- [ ] Rencana dan komponen template tampil sesuai locale.
- [ ] Kegagalan membuat grup atau item membatalkan pembuatan rencana, tanpa orphan.
- [ ] Owner/partner menulis, viewer membaca, user asing ditolak.

Verifikasi khusus: Tes RLS dan create-from-template atomik.

Di luar fase: Registry tipe acara lain, vendor marketplace, dan detail pembayaran item.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
