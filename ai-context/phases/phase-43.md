# Fase 43 — Web Push PWA

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Push diterima di perangkat yang didukung; hasil perangkat yang tidak diuji dicatat jujur.
Prasyarat: [42](phase-42.md), [03](phase-03.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): NOTIF-04–05.
- Spesifikasi: [database.md](../specs/database.md) push_subscriptions.
- Spesifikasi: [security.md](../specs/security.md) T13.
- Spesifikasi: [gamification.md](../specs/gamification.md) §4–5.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [notifications-gamification](../skills/notifications-gamification/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).

## Kerjakan

1. Buat push_subscriptions privat, opt-in setelah klik, panduan install iOS, serta unsubscribe/logout.
2. Tambahkan VAPID dan handler push/notificationclick ke service worker; kirim dari notifikasi yang sudah lolos aturan jadwal.
3. Payload tidak mengandung nominal secara default; hapus subscription 404/410 dan validasi tujuan deep link.

## Selesai jika

- [ ] Push diterima di perangkat yang didukung; hasil perangkat yang tidak diuji dicatat jujur.
- [ ] Tidak meminta izin saat page load dan menghormati disable/quiet hours.
- [ ] Tidak ada nominal default atau subscription user lain terbaca.

Verifikasi khusus: Integrasi sender bermock, RLS subscription, serta uji perangkat yang tersedia.

Di luar fase: Kanal SMS/email marketing dan push tanpa izin user.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.

Uji pada localhost/secure origin yang tersedia. Hasil Android/iOS dicatat hanya jika perangkat dan origin aman benar-benar diuji; jangan menambah deploy/tunnel berbayar atau mengarang dukungan perangkat.
