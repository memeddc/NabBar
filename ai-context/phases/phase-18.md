# Fase 18 — Riwayat dan filter transaksi

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Filter dan pagination tidak melewatkan/menggandakan baris dengan tanggal sama.
Prasyarat: [17](phase-17.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): TXN-03.
- Spesifikasi: [database.md](../specs/database.md) transactions indexes.
- Spesifikasi: [design-system.md](../specs/design-system.md) §5–6.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat riwayat bertanggal dengan filter anggota, grup, rekening, tipe, dan periode.
2. Tambahkan pagination cursor stabil (tanggal,id), detail transaksi, dan tautkan ke edit milik sendiri.
3. Pilih kolom eksplisit, index query yang terbukti dipakai, serta empty/loading/error state.

## Selesai jika

- [ ] Filter dan pagination tidak melewatkan/menggandakan baris dengan tanggal sama.
- [ ] Filter tak dapat membuka transaksi workspace lain.
- [ ] Riwayat usable di mobile dan keyboard; data terhapus tidak muncul.

Verifikasi khusus: Integrasi cursor/filter dengan fixture lokal beberapa bulan; browser riwayat.

Di luar fase: Export, upload bukti, dan virtualisasi tanpa bukti kebutuhan.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
