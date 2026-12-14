# Fase 12 — Export Laporan PDF & Excel

## Tujuan
Pasangan bisa mengunduh laporan rapi untuk arsip atau dibawa ke bank saat mengajukan KPR.

## Baca dulu
PRD §7.14 RPT · `specs/database.md` §6 bucket exports · skill `secure-server-code`, `money-and-i18n`.

## Tugas
1. Route `POST /api/export` (`runtime='nodejs'`): Zod (ws, jenis: monthly/range/savings12m, format: pdf/xlsx, opsi lampiran KPR), `requireMember` (semua role), `can(ws,'export')` sesuai paket, rate limit 10/jam.
2. Data via RPC agregat (bukan query per baris dari client).
3. PDF (`@react-pdf/renderer`): sampul (nama workspace, periode, logo tenant), ringkasan, kontribusi, progres grup, rekonsiliasi, transaksi, budget vs realisasi, lampiran skenario KPR; font Plus Jakarta Sans tertanam; teks sesuai locale.
4. Excel (`exceljs`): satu sheet per bagian, format angka mata uang sesuai locale, header beku, lebar kolom rapi.
5. File disimpan ke bucket `exports` via service role → kembalikan signed URL 60 dtk; dihapus otomatis 24 jam (job harian).
6. UI: halaman `/(app)/reports` dengan pilihan periode & format, status sedang membuat, unduh.

## Acceptance criteria
- [ ] PDF & Excel id-ID menampilkan "Rp 1.500.000", en-US "$1,500.00" untuk workspace USD.
- [ ] Rekening hanya tampil 4 digit terakhir.
- [ ] Paket free tidak bisa export (pesan ramah); pro bisa.
- [ ] User workspace lain tidak bisa memicu export workspace A.
- [ ] File export hilang setelah 24 jam (uji dengan memajukan waktu di test job).
