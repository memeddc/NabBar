# Fase 06 — Snapshot Saldo Bulanan + Rekonsiliasi

## Tujuan
Setiap bulan pasangan memotret saldo rekening, dan aplikasi menunjukkan apakah catatan cocok dengan kenyataan — seperti mencocokkan isi dompet dengan catatan belanja.

## Baca dulu
PRD §7.7 SNAP · skill `finance-formulas` §9, `ocr-upload` · `specs/database.md` balance_snapshots.

## Tugas
1. Halaman `/(app)/balances`: daftar rekening per anggota untuk periode terpilih (default bulan ini), status: ✓ sudah / ⏳ belum.
2. Alur upload snapshot: `ProofCapture` dengan `kind=balance` → autofill saldo & tanggal → pilih periode (default bulan dari tanggal screenshot) → simpan. Satu snapshot per rekening per periode; upload ulang = ganti (yang lama soft delete).
3. RPC `get_reconciliation(ws, period)` + `lib/finance/reconcile.ts` (dipakai juga untuk test): per rekening → tercatat, snapshot, selisih.
4. Tampilan rekonsiliasi: kartu per rekening dengan selisih dan penjelasan bahasa awam; selisih 0 → centang hijau "Cocok!".
5. Aksi "Catat selisih sebagai transaksi" (RPC `record_reconciliation_adjustment`, `source='reconciliation'`), hanya pemilik rekening.
6. Riwayat snapshot per rekening (grafik garis kecil saldo 12 bulan).

## Di luar scope
Pengingat push (fase 11); badge `perfect_match` (fase 11).

## Acceptance criteria
- [ ] Data seed menampilkan minimal satu selisih positif dan satu selisih nol.
- [ ] Mencatat selisih membuat selisih periode itu menjadi 0.
- [ ] Partner tidak bisa mengunggah snapshot untuk rekening owner.
- [ ] Test unit rekonsiliasi (termasuk transaksi terhapus & transaksi sebelum `opening_date`).
