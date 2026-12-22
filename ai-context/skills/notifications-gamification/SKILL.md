---
name: notifications-gamification
description: Notifikasi dan reward bertahap dengan event idempoten, privasi, timezone dan reduced motion.
---

# Implementasi sesuai fase

Aturan mekanik/copy ada di specs/gamification.md. Urutan aktif: in-app 41, reminder 42, push 43, maskot 44, streak 45, high five 46, milestone 47, badge/XP/level 48, recap 49. Buat tabel/evaluator/UI pada fasenya, bukan di transaksi awal.

## Event dan penyimpanan

- Hubungkan event setelah commit berhasil ketika evaluator sudah ada. Tidak ada afterTransactionSaved no-op dari fase awal.
- Event id/constraint menjamin notifikasi, milestone, high five dan XP tidak dobel ketika retry/concurrent/backfill. Jangan hanya mengandalkan boolean di client.
- Evaluasi hanya aktivitas sah: transfer antargrup/koreksi rekonsiliasi bukan setoran baru untuk reward. Perubahan/hapus transaksi punya aturan recompute yang jelas; badge historis tidak dicabut.
- Current/best streak dan periode memakai timezone tervalidasi; XP dari konsistensi dengan cap per periode, bukan jumlah uang.
- Tabel pribadi hanya milik user; tabel progress workspace dibaca anggota, ditulis jalur server/fungsi tepercaya.

## Pengingat dan push

- shouldSend menerima waktu eksplisit untuk tes: enabled, preferensi tipe, timezone/jam tenang, cap satu non-transaksional per hari, sudah setor sejak payday, dan deduplikasi slot.
- Gunakan pg_cron/pg_net yang sudah ada untuk job terotorisasi; secret di Vault/env, bukan literal migration. Tidak membuat scheduler kedua.
- Push baru ditambahkan setelah in-app/schedule bekerja. Izin setelah klik user, panduan install iOS, unsubscribe/logout dan cleanup 404/410.
- Payload minimal dan tanpa nominal default; destination URL internal tervalidasi. Public VAPID key boleh publik, private key server saja.

## Perayaan dan rekap

- UI perayaan lazy-loaded, antrean hanya ketika event nyata, hormati reduced motion dan gamification off.
- Maskot SVG orisinal, ukuran kecil pada UI biasa; tidak membuat semua ekspresi bila belum dipakai.
- Kartu share/rekap menyembunyikan nominal default, termasuk chart/aria. Rekap memakai agregat periode yang sama dengan dashboard, bisa dibuka ulang tanpa reward ganda.

## Uji

Unit batas bulan/minggu/DST/quiet-hours, event ulang dan limit reward. Integrasi RLS/constraint concurrent dan sender push bermock. Manual perangkat yang tersedia; sebutkan bila Android/iOS belum diuji. Jangan mengirim pengingat massal ke user nyata untuk pengujian.
