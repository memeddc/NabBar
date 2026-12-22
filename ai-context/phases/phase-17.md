# Fase 17 — Mengubah dan menghapus transaksi sendiri

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Edit/hapus sendiri berhasil, perubahan tetap benar setelah reload.
Prasyarat: [16](phase-16.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): TXN-02.
- Spesifikasi: [database.md](../specs/database.md) transactions.
- Spesifikasi: [rbac.md](../specs/rbac.md) §2.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat edit transaksi dan soft_delete_transaction RPC; kolom pemilik/workspace tidak bisa diganti.
2. Sediakan konfirmasi hapus, hasil mutasi yang jelas, dan pencatatan before/after tanpa field sensitif.
3. Semua query daftar/perhitungan menyaring deleted_at. Jangan menyediakan hard delete atau restore tanpa kebutuhan.

## Selesai jika

- [ ] Edit/hapus sendiri berhasil, perubahan tetap benar setelah reload.
- [ ] Owner dan partner saling gagal mengubah data milik yang lain di semua lapisan.
- [ ] Soft delete tetap tercatat di audit dan hilang dari total aktif.

Verifikasi khusus: E2E tambah-edit-hapus dan tes RLS/RPC terhadap ID user lain.

Di luar fase: Bulk edit, recycle bin, dan optimistic mutation yang sulit dijamin benar.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
