# Fase 04 — Transaksi Manual, Riwayat, Log Aktivitas

## Tujuan
Pasangan bisa mencatat setoran/penarikan secara manual, memindah saldo antar grup, melihat riwayat, dan melihat siapa mengubah apa.

## Baca dulu
PRD §7.5 TXN, §7.4 GRP-03 · `specs/database.md` transactions, activity_logs · skill `feature-workflow`, `money-and-i18n`.

## Tugas
1. **Sheet "+ Setor"**: dua pilihan besar "Foto bukti" (tombol nonaktif dengan label "segera" sampai fase 05) & "Isi manual".
2. **Form transaksi**: tipe (setoran/penarikan, segmented control), rekening (hanya milik sendiri), grup, nominal (`AmountInput`), tanggal (default hari ini, timezone user), catatan. Validasi bersama client-server.
3. **Server actions**: `createTransaction`, `updateTransaction` (hanya milik sendiri), `deleteTransaction` (RPC soft delete), `transferBetweenGroups` (RPC).
4. **Riwayat** `/(app)/transactions`: dikelompokkan per tanggal, chip filter (anggota, grup, rekening, tipe, rentang tanggal), infinite scroll cursor, avatar pemilik di tiap item, ikon bukti bila ada. Detail transaksi di sheet: semua field + tombol edit/hapus bila milik sendiri.
5. **Detail grup**: header progres + riwayat transaksi grup + tombol "Pindah saldo".
6. **Log aktivitas** `/(app)/activity`: timeline "Sari mengubah setoran Rumah: Rp 1.000.000 → Rp 1.200.000 · 2 jam lalu", difilter per entitas & anggota. Diff hanya field yang berubah; nominal lewat `AmountText`.
7. Optimistic update + toast; haptic ringan Android saat simpan.

## Di luar scope
OCR (05), snapshot (06), achievement (11 — tapi siapkan titik panggil `afterTransactionSaved()` yang masih no-op).

## Acceptance criteria
- [ ] Mencatat setoran manual ≤ 4 tap setelah sheet terbuka (rekening & grup terakhir dipakai jadi default).
- [ ] Partner tidak bisa edit/hapus transaksi owner (UI tidak menampilkan, action ditolak, RLS menolak).
- [ ] Transaksi terhapus hilang dari riwayat & perhitungan, tetapi muncul di log aktivitas sebagai "menghapus".
- [ ] Pindah saldo menghasilkan 2 transaksi dengan `reference_id` sama, total keseluruhan tidak berubah.
- [ ] Filter + infinite scroll bekerja dengan seed 6 bulan.
- [ ] Test unit untuk validasi & mapping; E2E tambah-edit-hapus.
