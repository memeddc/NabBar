# Fase 08 — Kalkulator KPR + DSS (SAW) + Harus-Nabung

## Tujuan
Membantu pasangan memutuskan KPR dengan membandingkan skenario secara objektif, dan menghitung berapa yang harus ditabung per bulan untuk tujuan apa pun.

## Baca dulu
PRD §7.9 KPR, §7.10 CALC · skill `finance-formulas` (seluruhnya) · `money-and-i18n` §Default regional.

## Tugas
1. `lib/finance/`: `annuity`, `mortgage` (fixed→floating + amortisasi), `dti`, `dpReadiness`, `delayScenario`, `saw`, `savingsPlan`, `goalEta` + test sesuai skill (100% branch coverage untuk folder ini).
2. Migration `kpr_scenarios` + RLS + log.
3. Halaman `/(app)/tools/mortgage` (label "KPR"/"Mortgage" per locale):
   - Form skenario dengan default dari `config/regional`, tiap asumsi berlabel "asumsi" + tooltip penjelasan.
   - Hasil langsung terhitung di client (pure function) saat input berubah (debounce).
   - Kartu hasil: cicilan per fase, total bunga, total bayar, biaya awal, DTI dengan status (warna + ikon + teks), "DP siap dalam X bulan" dari grup Rumah (pilih grup).
   - Tabel amortisasi bisa dibuka + export CSV.
   - Simpan skenario (server action, `calc_version`).
4. Halaman bandingkan: pilih 2–4 skenario tersimpan atau buat cepat dari preset (DP 10/20/30%, tenor 10/15/20, beli sekarang vs tunda 12 bulan) → tabel berdampingan → slider bobot SAW (total otomatis 100%) → ranking + penjelasan bahasa awam + peringatan DTI berisiko.
5. Halaman `/(app)/tools/savings-plan` + juga tersedia di detail grup: input & output sesuai CALC, grafik proyeksi vs target, pembagian per anggota, tombol "Jadikan target grup".
6. Disclaimer di semua alat.

## Acceptance criteria
- [ ] Contoh tes anuitas di skill cocok ±1.
- [ ] Mengubah bobot SAW langsung mengubah ranking dan penjelasan.
- [ ] Skenario tersimpan terlihat oleh pasangan; viewer bisa melihat tapi tidak membuat.
- [ ] Semua angka & label mengikuti locale; en menampilkan "Mortgage".
- [ ] E2E: buat 3 skenario → bandingkan → ranking tampil.
