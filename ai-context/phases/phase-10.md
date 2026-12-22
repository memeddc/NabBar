# Fase 10 — Membuat workspace pasangan

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: User membuat workspace dan membaca membership-nya sendiri; mata uang tervalidasi.
Prasyarat: [08](phase-08.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): WS-01.
- Spesifikasi: [database.md](../specs/database.md) identitas, activity_logs.
- Spesifikasi: [rbac.md](../specs/rbac.md) §2–5.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat workspaces, workspace_members, member_role, helper anggota/role, dan create_workspace atomik; user pembuat menjadi owner.
2. Buat activity_logs dan trigger audit untuk membership sejak mutasi pertama; log tidak dapat diubah user.
3. Buat formulir nama/mata uang, requireMember nyata, dan tampilan workspace minimal. Terapkan minimal satu owner, owner immutable, blocked checks, dan RLS.

## Selesai jika

- [ ] User membuat workspace dan membaca membership-nya sendiri; mata uang tervalidasi.
- [ ] User B tidak bisa membaca/menulis workspace A lewat query/RPC langsung.
- [ ] Workspace + owner + log atomik; audit tidak bisa dipalsukan.

Verifikasi khusus: Tes RLS empat persona dan rollback kegagalan create_workspace; smoke form.

Di luar fase: Undangan, rekening, tabel subscription, admin/support, dan semua skema fitur lanjutan.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
