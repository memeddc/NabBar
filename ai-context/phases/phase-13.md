# Fase 13 — Mengelola anggota

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Partner/viewer gagal mengubah role via UI, action, dan RPC.
Prasyarat: [12](phase-12.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): WS-03–04.
- Spesifikasi: [rbac.md](../specs/rbac.md) §2–5.
- Spesifikasi: [database.md](../specs/database.md) workspace_members.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat daftar anggota, change_member_role, remove_member, dan leave_workspace lewat RPC saja.
2. Owner bisa mengubah role atau mengeluarkan anggota; konfirmasi tindakan dan tampilkan alasan owner terakhir tidak bisa keluar.
3. Kunci workspace ketika mutasi; perbarui UI izin serta log audit. Kehilangan membership langsung menutup akses data/file.

## Selesai jika

- [ ] Partner/viewer gagal mengubah role via UI, action, dan RPC.
- [ ] Minimal satu owner tetap berlaku pada request bersamaan.
- [ ] User yang keluar/dikeluarkan tidak lagi membaca workspace dan avatar/bukti terkait.

Verifikasi khusus: Tes RLS dan konkurensi owner terakhir; browser kelola anggota.

Di luar fase: Hapus workspace, support access, dan admin platform.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
