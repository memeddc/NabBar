# Fase 20 — Halaman log aktivitas

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Perubahan transaksi dan anggota terbaca jelas dalam en/id.
Prasyarat: [19](phase-19.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): TXN-04.
- Spesifikasi: [database.md](../specs/database.md) activity_logs.
- Spesifikasi: [rbac.md](../specs/rbac.md) §2.
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Tampilkan activity_logs yang sudah tercatat sejak fase workspace.
2. Format siapa/apa/kapan dan diff field yang relevan, dengan filter anggota/entitas dan pagination.
3. Sembunyikan token, kode undangan, data sensitif, credential, dan data internal dari tampilan/log.

## Selesai jika

- [ ] Perubahan transaksi dan anggota terbaca jelas dalam en/id.
- [ ] Semua anggota melihat log workspace sendiri; log tidak bisa ditulis/diubah user.
- [ ] Nominal memakai AmountText dan tidak ada field sensitif.

Verifikasi khusus: Integrasi akses log dan rendering create/update/soft-delete.

Di luar fase: Audit browser/perangkat atau dashboard admin.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
