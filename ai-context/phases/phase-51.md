# Fase 51 — Laporan Excel

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: PDF dan Excel untuk periode sama memuat angka yang sama.
Prasyarat: [50](phase-50.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): RPT-01–04.
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).

## Kerjakan

1. Gunakan ulang sumber data/izin export PDF; tambahkan generator Excel server.
2. Buat sheet per bagian dengan header beku, tipe/format uang/tanggal yang tepat dan data tekstual aman dari formula injection.
3. Gunakan storage, signed URL, kuota, dan cleanup yang sama; tambah pilihan xlsx pada UI.

## Selesai jika

- [ ] PDF dan Excel untuk periode sama memuat angka yang sama.
- [ ] Deskripsi/nama dari user tidak dieksekusi sebagai formula spreadsheet.
- [ ] Izin anggota/viewer dan isolasi workspace tetap konsisten; tanpa cek paket.

Verifikasi khusus: Buka/read-back workbook, formula-injection fixture, dan integrasi export.

Di luar fase: Duplikasi query laporan dan library Excel di bundle browser.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
