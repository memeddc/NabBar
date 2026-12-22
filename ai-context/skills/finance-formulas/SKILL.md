---
name: finance-formulas
description: Rumus keuangan Nabung Bareng — KPR anuitas fixed→floating, amortisasi, DTI, kapan DP siap, skenario tunda, SAW untuk DSS, setoran per bulan dengan inflasi, estimasi tanggal tujuan, rekonsiliasi. Pakai saat menulis atau mengubah lib/finance.
---

# Finance Formulas

## Scope v2.2

Implementasikan hanya rumus yang dipakai fase berjalan: estimasi tujuan pada dashboard 21, rekonsiliasi 24–25, rencana tabungan 26, KPR 30, kesiapan DP/tunda 32, SAW 33, ringkasan nikah 35 dan split/settlement 36–38. Jangan membuat seluruh lib/finance pada satu fase. Setiap fungsi punya consumer nyata dan tes hitung manual/edge case; coverage ketat berlaku pada fungsi yang sudah diimplementasikan, bukan alasan menambah kode masa depan.


Semua di `lib/finance/*.ts` sebagai **pure function** (tanpa I/O, tanpa Date.now() — tanggal dikirim sebagai argumen) + test Vitest dengan contoh hitungan tangan. Uang masuk & keluar sebagai `bigint` minor unit; perhitungan internal boleh `number`, pembulatan ke minor unit hanya di akhir (`Math.round`).
Setiap hasil yang disimpan memiliki `calcVersion` agar skenario lama tetap bisa dijelaskan bila rumus berubah.

## 1. Cicilan anuitas
```
r = bunga_tahunan / 12
PMT = P × r / (1 − (1 + r)^−n)        // r = 0 → PMT = P / n
```
Contoh tes: P = 500.000.000, bunga 6,5%/th, n = 240 → PMT ≈ 3.727.866 (3.727.865,68 dibulatkan; toleransi ±1).

## 2. KPR fixed → floating
1. Pokok `P = harga − DP`.
2. Fase fixed: `PMT1 = anuitas(P, r1, n_total)`.
3. Sisa pokok setelah k bulan: `B_k = P(1+r1)^k − PMT1 × ((1+r1)^k − 1) / r1`.
4. Fase floating: `PMT2 = anuitas(B_k, r2, n_total − k)`.
5. Amortisasi bulanan: bunga = saldo × r_fase; pokok = PMT − bunga; bulan terakhir menyesuaikan sisa agar saldo tepat 0.
6. Output: `{ phases:[{fromMonth,toMonth,rate,payment}], totalInterest, totalPaid, upfrontCosts, schedule[] }`.
Biaya awal = provisi% × pokok + notaris + pajak + asuransi (semua input, default regional).

## 3. DTI
`DTI = (PMT_tertinggi + cicilan_lain) / penghasilan_gabungan`. Status dari config regional: `≤ safe` Aman, `≤ warning` Waspada, `> warning` Berisiko. Pakai PMT fase floating (biasanya tertinggi) supaya konservatif, dan tampilkan keduanya.

## 4. Kapan DP siap
```
butuh = DP + biaya_awal − saldo_grup_rumah
rata = rata-rata setoran bersih bulanan grup 3 bulan terakhir (atau input manual)
bulan = butuh ≤ 0 ? 0 : (rata > 0 ? ceil(butuh / rata) : null)   // null → "belum bisa diperkirakan"
```

## 5. Skenario tunda beli N bulan
`harga_nanti = harga × (1 + kenaikan_tahunan)^(N/12)`; saldo nanti = saldo + rata × N; hitung ulang DP, pokok, cicilan.

## 6. Setoran per bulan menuju target (dengan inflasi)
```
n  = bulan sampai tanggal target
FV = target_hari_ini × (1 + inflasi)^(n/12)
r  = imbal_hasil / 12
PMT = (FV − PV × (1+r)^n) × r / ((1+r)^n − 1)     // r = 0 → (FV − PV) / n ; hasil < 0 → 0 (sudah cukup)
```
Bagi per anggota: rata (`allocate(PMT,[1,1])`) atau persentase custom.

## 7. Estimasi tanggal tujuan tercapai
`bulan = ceil((target − terkumpul) / rata_3_bulan)`; rata ≤ 0 → null ("tambah setoran untuk melihat estimasi").

## 8. SAW (Simple Additive Weighting)
Alternatif = skenario (2–4). Kriteria default:
| Kriteria | Jenis |
|---|---|
| Cicilan bulanan tertinggi | cost |
| Total bunga | cost |
| DTI | cost |
| Waktu tunggu DP (bulan) | cost |
| Sisa dana darurat setelah DP & biaya | benefit |
Normalisasi:
```
benefit: r_ij = x_ij / max_j        (max = 0 → r = 0)
cost:    r_ij = min_j / x_ij        (x_ij = 0 → r = 1)
skor_i  = Σ w_j × r_ij               (Σ w_j = 1; slider 0–100 dinormalisasi)
```
Output: ranking + kontribusi tiap kriteria ke skor (untuk penjelasan). Penjelasan bahasa awam dibangkitkan dari 2 kriteria dengan selisih kontribusi terbesar antara #1 dan #2, contoh: "Skenario B unggul terutama karena cicilannya Rp 900 rb lebih ringan dan DTI-nya masih di zona aman."
Skenario dengan DTI berisiko tetap diranking tetapi diberi label peringatan.

## 9. Rekonsiliasi
```
tercatat(akun, periode) = opening_balance + Σ deposit − Σ withdrawal   (txn_date ≤ akhir periode, deleted_at null)
selisih = snapshot.balance − tercatat
```
Hanya transaksi dengan `txn_date ≥ opening_date` dihitung.

## Tes minimal
- Anuitas: r = 0, n = 1, contoh bank nyata (toleransi ±1 minor unit).
- Fixed→floating: saldo akhir = 0; total pokok = P.
- SAW: bobot nol semua → error validasi; x = 0 cost; satu alternatif saja.
- PMT target: sudah tercapai → 0; inflasi 0 & return 0 → (FV − PV)/n.
- Rekonsiliasi: transaksi terhapus tidak dihitung.
