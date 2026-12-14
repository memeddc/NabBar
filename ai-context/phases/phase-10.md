# Fase 10 — Budget Bersama & Split Bill

## Tujuan
Mencatat pengeluaran bersama (makan, liburan, belanja rumah) dan tahu siapa berutang ke siapa — terpisah dari tabungan.

## Baca dulu
PRD §7.12 EXP · `specs/database.md` pengeluaran bersama · skill `money-and-i18n` (`allocate`), `ocr-upload` (`kind=receipt`).

## Tugas
1. Migration: expense_categories (seed default per locale), shared_expenses, expense_splits (constraint trigger deferred Σ = total), settlements, budgets + RLS + log + RPC soft delete.
2. `lib/finance/splits.ts`: hitung bagian (equal/percentage/exact) dengan `allocate`, saldo bersih antar anggota, + test.
3. Halaman `/(app)/shared`: tab "Pengeluaran" (daftar per bulan), "Saldo" ("Sari berutang Rp 150.000 ke Budi" + tombol Lunasi), "Budget".
4. Form pengeluaran: pembayar, nominal, kategori, tanggal, deskripsi, tipe pembagian, foto struk (OCR `kind=receipt` → total, tanggal, merchant).
5. Budget per kategori per bulan: progress, status 80% (warning) & 100%.
6. Pastikan modul ini tidak memengaruhi angka tabungan di dashboard.

## Acceptance criteria
- [ ] Rp 100.001 dibagi rata 2 → 50.001 (pembayar) + 50.000.
- [ ] Persentase yang tidak berjumlah 100 ditolak client & server; Σ split ≠ total ditolak DB.
- [ ] Pelunasan membuat saldo bersih menjadi 0.
- [ ] Viewer hanya bisa melihat.
- [ ] Test unit splits & saldo bersih.
