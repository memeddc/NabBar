# Fase 58 — Menghapus workspace

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Partner/viewer/user asing tidak dapat menghapus workspace.
Prasyarat: [57](phase-57.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): WS-06.
- Spesifikasi: [database.md](../specs/database.md) delete_workspace.
- Spesifikasi: [security.md](../specs/security.md) §4.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat delete_workspace RPC dan konfirmasi ketik nama oleh owner, dengan soft delete awal yang segera menutup semua akses.
2. Jadwalkan lifecycle purge data/file workspace secara idempoten menggunakan mekanisme cleanup yang sudah ada.
3. Pindahkan workspace aktif user ke workspace sah lain atau onboarding; jelaskan dampak sebelum konfirmasi.

## Selesai jika

- [ ] Partner/viewer/user asing tidak dapat menghapus workspace.
- [ ] Setelah soft delete, semua anggota kehilangan akses data dan signed URL baru tidak dibuat.
- [ ] Purge tidak merusak profil/workspace lain dan aman diulang.

Verifikasi khusus: Tes RPC/RLS, konfirmasi salah, dan cleanup parsial/ulang.

Di luar fase: Reset database cloud atau hapus bucket lintas workspace.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
