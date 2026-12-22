# Fase 23 — Snapshot saldo manual bulanan

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Snapshot dapat disimpan/diganti tanpa dua baris aktif untuk periode sama.
Prasyarat: [22](phase-22.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): SNAP-01, SNAP-04, DASH-01.
- Spesifikasi: [database.md](../specs/database.md) balance_snapshots.
- Spesifikasi: [rbac.md](../specs/rbac.md) §2.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat balance_snapshots, satu snapshot aktif per rekening/bulan, RLS pemilik, audit, dan soft delete/replacement atomik.
2. Buat daftar saldo bulanan dan formulir saldo manual; hanya rekening sendiri dapat diisi.
3. Perbarui dashboard menampilkan total snapshot terakhir berdampingan dengan tercatat; jelaskan rekening/periode yang belum lengkap.

## Selesai jika

- [ ] Snapshot dapat disimpan/diganti tanpa dua baris aktif untuk periode sama.
- [ ] Saldo nol valid, periode harus awal bulan, currency dan pemilik diperiksa.
- [ ] Terverifikasi dibedakan dari tercatat; rekening tanpa snapshot tidak dianggap saldo nol terverifikasi.

Verifikasi khusus: Tes RLS, uniqueness/replacement bersamaan, dan agregat dashboard.

Di luar fase: OCR saldo, pengingat, dan koreksi selisih.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
