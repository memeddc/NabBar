# Fase 53 — Statistik platform admin

Status jalur: **ditunda — persiapan komersial/produksi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Statistik cocok dengan fixture dan definisi periode.
Prasyarat: [52](phase-52.md), [27](phase-27.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): ADM-01.
- Spesifikasi: [rbac.md](../specs/rbac.md) §2.
- Spesifikasi: [database.md](../specs/database.md) admin_platform_stats.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat admin_platform_stats dengan agregat user/workspace/paket/pemakaian dan definisi metrik yang jelas.
2. Buat halaman admin yang memakai guard MFA dan hanya mengirim agregat yang diperlukan.
3. Tetap default-deny akses admin ke rekening/transaksi/snapshot workspace.

## Selesai jika

- [ ] Statistik cocok dengan fixture dan definisi periode.
- [ ] Non-admin/aal1 tidak bisa memanggil RPC langsung.
- [ ] Admin tanpa support grant tidak membaca data keuangan.

Verifikasi khusus: Tes RPC/RLS admin vs user dan minimisasi payload.

Di luar fase: Mode support, white-label, dan analitik pihak ketiga.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
