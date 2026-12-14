# Fase 11 — Notifikasi (In-app + Push) & Gamifikasi

## Tujuan
Membuat menabung jadi kebiasaan yang menyenangkan: pengingat tepat waktu dengan copy lucu, streak, badge, level, perayaan yang bikin senyum, dan rekap bulanan bergaya story.

## Baca dulu
PRD §7.13 · `specs/gamification.md` (seluruhnya) · skill `notifications-gamification` · ADR-007, ADR-013 · `specs/security.md` T13, T14.

## Tugas
**Maskot**
1. Buat SVG orisinal Koko & Kiki dengan 7 ekspresi (`components/mascot/`), dianimasikan dengan `motion`. Ganti placeholder maskot di seluruh aplikasi.

**Data**
2. Migration: reminder_settings (lengkapi kolom), push_subscriptions, notifications, user_achievements, workspace_achievements, workspace_progress, member_streaks + RLS (data pribadi hanya milik user; progres workspace dibaca anggota, ditulis hanya oleh server/fungsi).

**Gamifikasi**
3. `lib/achievements/`: `definitions.ts` (badge, XP, level sesuai spec), `evaluate.ts` (idempoten). Sambungkan ke titik `afterTransactionSaved`, `afterSnapshotSaved`, `afterSettlement`, `afterScenarioSaved`.
4. `CelebrationHost` + semua jenis perayaan; hormati reduced motion & `gamification_enabled`.
5. UI: kartu streak & level di dashboard, halaman `/(app)/achievements` (badge terkunci tampil abu-abu dengan petunjuk), kartu bagikan.
6. Rekap bulanan `/(app)/recap/[month]` dengan `StorySlides`.

**Notifikasi**
7. Pusat notifikasi (lonceng + halaman), tandai dibaca, deep link.
8. Web Push: layar penjelasan + izin, panduan install iOS, simpan/hapus subscription, service worker handler `push` & `notificationclick`.
9. `POST /api/cron/reminders` (CRON_SECRET + timingSafeEqual) + `shouldSend` + pg_cron tiap jam (migration dengan URL dari setting DB, bukan hardcode secret di SQL — simpan secret di Supabase Vault).
10. Copy notifikasi en & id sesuai library spec, 3+ varian per tipe, dirotasi.
11. Pengaturan "Notifikasi & Keseruan".

## Acceptance criteria
- [ ] Setoran pertama → badge `first_deposit` + perayaan; menjalankan evaluasi dua kali tidak menggandakan XP/badge.
- [ ] Grup melewati 50% → confetti; 100% → layar penuh + kartu bagikan tanpa nominal.
- [ ] Kedua anggota setor di minggu yang sama → high five sekali.
- [ ] Push diterima di Android Chrome & iOS (PWA ter-install) pada jam lokal yang dipilih; tidak terkirim di jam tenang.
- [ ] Push tidak menampilkan nominal secara default.
- [ ] `/api/cron/reminders` tanpa secret → 401.
- [ ] Reduced motion → tanpa confetti, hanya toast.
- [ ] Test unit `evaluate` & `shouldSend` lintas timezone.
