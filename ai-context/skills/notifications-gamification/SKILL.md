---
name: notifications-gamification
description: Cara membangun notifikasi in-app, Web Push terjadwal, streak, XP, badge, milestone, high five, rekap bulanan, dan animasi perayaan di Nabung Bareng. Pakai saat mengerjakan notifikasi atau gamifikasi.
---

# Notifications & Gamification

Mekanik & copy: `ai-context/specs/gamification.md`. Skill ini = cara implementasi.

## 1. Arsitektur
```
event (transaksi/snapshot/settlement tersimpan)
   → lib/achievements/evaluate.ts (server, setelah commit)
      → update member_streaks, workspace_progress (XP/level), achievements
      → createNotification(user, type, params)   // tabel notifications
      → return { celebrations: [...] } ke client → tampilkan animasi

pg_cron tiap jam → POST /api/cron/reminders (CRON_SECRET)
   → pilih user yang jam lokalnya = remind_hour & bukan jam tenang
   → bangun notifikasi terjadwal (snapshot/gajian/streak risk/recap)
   → kirim push (web-push) untuk tipe yang diizinkan + catat pushed_at
```
Evaluasi achievement harus **idempoten**: menjalankan dua kali tidak memberi XP/badge dobel (pakai PK unik + `on conflict do nothing`, XP dicatat per event id).

## 2. Web Push
- Env: `VAPID_PUBLIC_KEY` (juga diekspos sebagai `NEXT_PUBLIC_VAPID_PUBLIC_KEY`), `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT=mailto:...`.
- Minta izin HANYA setelah aksi user (tombol "Nyalakan pengingat"), tidak saat halaman dibuka. Sebelum prompt browser, tampilkan layar penjelasan dengan maskot.
- iOS: deteksi standalone (`window.matchMedia('(display-mode: standalone)')`); jika belum di-install, tampilkan panduan "Bagikan → Tambahkan ke Layar Utama".
- Simpan subscription via server action (rate limit 10/hari). Hapus subscription saat respons 404/410.
- Payload push minimal: `{ title, body, url, tag }`. Teks sudah diterjemahkan di server sesuai locale penerima; nominal disembunyikan bila `hide_amounts_in_push`.
- Service worker: `push` → `showNotification` dengan ikon app & badge monokrom; `notificationclick` → buka/fokus `url`.
- `tag` per tipe agar notifikasi sejenis saling menggantikan, tidak menumpuk.

## 3. Aturan kirim (dicek di satu fungsi `shouldSend(user, type, now)`)
- `reminder_settings.enabled` & tipe dinyalakan.
- Bukan jam tenang (timezone user).
- Non-transaksional (reminder, streak_risk, recap): maks 1/hari.
- Partner activity: gabungkan bila > 3 dalam 1 jam ("Sari menambah 3 setoran").
- Tidak mengirim reminder setoran jika user sudah setor sejak gajian terakhir.

## 4. Komponen perayaan (client, lazy-loaded)
- `CelebrationHost` di layout `(app)` menerima antrean `celebrations` (dari respons server action) dan menampilkan satu per satu.
- Jenis: `toast-mascot` (10%), `confetti-light` (25/50/75%), `fullscreen-goal` (100%), `high-five`, `badge-unlocked`, `level-up`, `streak-up`.
- `canvas-confetti` dengan warna grup + `--celebrate`; `motion` untuk maskot.
- `prefers-reduced-motion` atau `gamification_enabled=false` → cukup toast teks.
- Kartu bagikan: render ke canvas → PNG → `navigator.share({ files })` bila didukung, fallback unduh. Nominal disembunyikan secara default.

## 5. Rekap bulanan
- Route `/(app)/recap/[month]`; data dari RPC agregat; komponen `StorySlides` (tap kanan/kiri, swipe, auto-advance 6 dtk, pause saat ditekan).
- Dapat dibuka ulang dari arsip rekap.

## 6. Tes
- Unit `evaluate` dengan skenario: setoran pertama → badge `first_deposit`; dua anggota setor minggu yang sama → high five sekali; bulan terlewat → streak reset, best tetap.
- Unit `shouldSend` lintas timezone (Asia/Jakarta, America/New_York) & jam tenang melewati tengah malam.
- E2E: simpan setoran yang membuat grup 50% → overlay confetti muncul.
