# Fase 50 — Laporan PDF

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Angka PDF cocok dengan dashboard/riwayat periode yang dipilih.
Prasyarat: [49](phase-49.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): RPT-01–04.
- Spesifikasi: [database.md](../specs/database.md) §6 exports.
- Spesifikasi: [rbac.md](../specs/rbac.md) §2.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).

## Kerjakan

1. Buat laporan periode custom/bulanan/12 bulan dari data workspace terotorisasi, dengan lampiran KPR opsional.
2. Buat exports privat, generator PDF server yang dipakai, tanpa paywall, rate limit, signed URL 60 detik, dan cleanup Storage API setelah 24 jam.
3. Tampilkan status dan unduh; hanya empat digit rekening dan bahasa/currency yang benar.

## Selesai jika

- [ ] Angka PDF cocok dengan dashboard/riwayat periode yang dipilih.
- [ ] Semua anggota yang sah termasuk viewer boleh export untuk pengujian pribadi; user asing ditolak.
- [ ] File privat, URL kedaluwarsa dan cleanup tidak menghapus file aktif.

Verifikasi khusus: Integrasi izin/kuota, snapshot data laporan, dan pemeriksaan PDF hasil nyata.

Di luar fase: Excel dan aplikasi generator laporan generik.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
