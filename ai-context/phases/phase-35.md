# Fase 35 — Biaya dan timeline pernikahan

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Ringkasan cocok dengan contoh dan berubah ketika item/kontribusi diperbarui.
Prasyarat: [34](phase-34.md), [26](phase-26.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): PLAN-03, PLAN-05.
- Spesifikasi: [database.md](../specs/database.md) event_plan_items.
- Skill: [finance-formulas](../skills/finance-formulas/SKILL.md).
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Lengkapi item: estimasi, aktual, dibayar, vendor, jatuh tempo, status todo/booked/paid, tambah/edit/hapus.
2. Tampilkan ringkasan, kontribusi lain, sisa kebutuhan, kebutuhan setoran per bulan, dan timeline jatuh tempo.
3. Perbarui target grup tertaut dengan aturan yang dijelaskan; jangan menimpa saldo/setoran historis.

## Selesai jika

- [ ] Ringkasan cocok dengan contoh dan berubah ketika item/kontribusi diperbarui.
- [ ] Nominal negatif/dibayar melebihi nilai yang diizinkan ditangani konsisten.
- [ ] Tanggal lewat dan target tercapai memiliki state yang jelas.

Verifikasi khusus: Unit ringkasan dan integrasi item/target grup satu workspace.

Di luar fase: Tipe acara tambahan, pembayaran vendor, dan badge.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
