# Fase 24 — Rekonsiliasi saldo

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Fixture selisih positif, negatif, dan nol cocok dengan hitung manual.
Prasyarat: [23](phase-23.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): SNAP-02.
- Spesifikasi: [database.md](../specs/database.md) get_reconciliation.
- Spesifikasi: [security.md](../specs/security.md) T1–2.
- Skill: [finance-formulas](../skills/finance-formulas/SKILL.md).
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat perhitungan saldo awal + setoran - penarikan sampai akhir periode; abaikan deleted_at dan transaksi sebelum opening_date.
2. Buat hasil per rekening: tercatat, snapshot, selisih, dan penjelasan sederhana.
3. Tampilkan riwayat saldo rekening 12 bulan menggunakan komponen chart yang sudah ada.

## Selesai jika

- [ ] Fixture selisih positif, negatif, dan nol cocok dengan hitung manual.
- [ ] Rekening belum snapshot ditandai belum tersedia, bukan selisih nol.
- [ ] User asing tidak membaca rekonsiliasi dan viewer hanya membaca.

Verifikasi khusus: Unit pure reconcile, integrasi RPC dan batas periode.

Di luar fase: Menyimpan koreksi otomatis dan badge perfect_match.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
