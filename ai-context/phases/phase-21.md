# Fase 21 — Dashboard ringkas

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Angka cocok dengan fixture dan hitung manual; nol/target tercapai/rata negatif ditangani.
Prasyarat: [20](phase-20.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): DASH-01–03, DASH-05–06.
- Spesifikasi: [database.md](../specs/database.md) get_dashboard_summary.
- Spesifikasi: [design-system.md](../specs/design-system.md) §1, §5–6.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).
- Skill: [finance-formulas](../skills/finance-formulas/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat agregat total tercatat, kontribusi anggota, progres tujuan, estimasi dari rata 3 bulan, dan aktivitas terakhir.
2. Tampilkan saldo awal satu kali, abaikan transaksi terhapus/transfer internal pada kontribusi, serta gunakan workspace/timezone terverifikasi.
3. Tambahkan sembunyikan nominal per perangkat yang berlaku pada seluruh AmountText; sebelum snapshot tersedia, jelaskan status belum diverifikasi.

## Selesai jika

- [ ] Angka cocok dengan fixture dan hitung manual; nol/target tercapai/rata negatif ditangani.
- [ ] Ikon mata menyembunyikan seluruh nominal yang relevan.
- [ ] Dashboard baru memiliki empty state nyata, tanpa kartu dummy/streak placeholder.

Verifikasi khusus: Integrasi agregat + browser dua persona dan mode nominal tersembunyi.

Di luar fase: Chart tren, saldo terverifikasi palsu, dan badge/streak.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
