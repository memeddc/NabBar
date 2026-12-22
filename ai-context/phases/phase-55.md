# Fase 55 — Izin support sementara

Status jalur: **ditunda — persiapan komersial/produksi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Tanpa grant/expired/revoked, admin tidak melihat data keuangan.
Prasyarat: [54](phase-54.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): ADM-03.
- Spesifikasi: [database.md](../specs/database.md) support_grants.
- Spesifikasi: [rbac.md](../specs/rbac.md) §2.
- Spesifikasi: [security.md](../specs/security.md) T12.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat support_grants, grant/revoke RPC milik owner, expiry maksimal 24 jam, dan helper akses baca yang sesungguhnya.
2. Perluas policy baca yang diperlukan secara eksplisit hanya untuk admin MFA dengan grant aktif; jangan menambah izin tulis.
3. Buat banner read-only, catat akses support, dan tampilkan riwayatnya kepada anggota workspace.

## Selesai jika

- [ ] Tanpa grant/expired/revoked, admin tidak melihat data keuangan.
- [ ] Dengan grant aktif, admin hanya membaca dan setiap akses tercatat.
- [ ] Pencabutan efektif pada request berikutnya; nominal tidak bocor lewat cache/log.

Verifikasi khusus: Tes RLS admin dengan/tanpa grant, expiry, revoke, mutasi langsung dan audit akses.

Di luar fase: Akses permanen support dan impersonasi user.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
