# Fase 31 — Menyimpan skenario KPR

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Skenario tersimpan bisa dibuka ulang dengan versi perhitungan yang jelas.
Prasyarat: [30](phase-30.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): KPR-07.
- Spesifikasi: [database.md](../specs/database.md) kpr_scenarios.
- Spesifikasi: [rbac.md](../specs/rbac.md) §2.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [finance-formulas](../skills/finance-formulas/SKILL.md).

## Kerjakan

1. Buat kpr_scenarios dengan inputs tervalidasi, hasil dihitung ulang server, calc_version, RLS, dan audit.
2. Tambahkan simpan/lihat/ubah/hapus skenario sendiri dan daftar bersama pasangan.
3. Skenario dapat disimpan tanpa batas paket Free/Pro; viewer tetap tidak menulis. Batasi input/ukuran data secara teknis bila diperlukan.

## Selesai jika

- [ ] Skenario tersimpan bisa dibuka ulang dengan versi perhitungan yang jelas.
- [ ] User tidak mengirim hasil palsu untuk disimpan begitu saja.
- [ ] Pasangan hanya membaca skenario satu sama lain; mutasi tetap konsisten pada request bersamaan.

Verifikasi khusus: Tes RLS dan integrasi round-trip input/hasil.

Di luar fase: Ranking dan mode support admin.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
