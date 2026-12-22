# Fase 19 — Memindahkan tabungan antar tujuan

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Transfer menghasilkan dua sisi dengan total gabungan tetap.
Prasyarat: [18](phase-18.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): GRP-03.
- Spesifikasi: [database.md](../specs/database.md) transfer_between_groups.
- Spesifikasi: [rbac.md](../specs/rbac.md) §2.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat transfer_between_groups RPC atomik untuk rekening sendiri, dua grup berbeda dalam workspace yang sama.
2. Buat dua transaksi penarikan/setoran dengan reference_id sama, source transfer, dan log audit.
3. Buat form pindah tujuan; atur edit/hapus pasangan transfer agar tidak meninggalkan satu sisi.

## Selesai jika

- [ ] Transfer menghasilkan dua sisi dengan total gabungan tetap.
- [ ] Kegagalan salah satu sisi membatalkan seluruh transfer.
- [ ] Transfer tidak menjadi kontribusi/setoran baru pada tren, dashboard, atau gamifikasi.

Verifikasi khusus: Tes atomisitas, kepemilikan, grup asing, dan penanganan pasangan transfer.

Di luar fase: Transfer bank nyata, beda mata uang, atau fitur bulk.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
