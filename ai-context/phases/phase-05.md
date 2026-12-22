# Fase 05 — Daftar akun dan verifikasi email

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Daftar → email → konfirmasi bekerja pada en/id; tautan tidak dikonsumsi oleh GET pemindai.
Prasyarat: [04](phase-04.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): AUTH-01.
- Spesifikasi: [database.md](../specs/database.md) profiles.
- Spesifikasi: [security.md](../specs/security.md) §2 Auth/Server/HTTP headers.
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).

## Kerjakan

1. Buat registrasi email/password minimal 10 karakter, halaman cek email, dan konfirmasi melalui POST.
2. Buat profiles minimal dan trigger signup; locale berasal dari metadata yang divalidasi. Kolom sensitif is_blocked tidak bisa diubah user.
3. Pasang RLS profil pribadi, template email en/id, callback allowlist, dan header keamanan untuk alur auth.

## Selesai jika

- [ ] Daftar → email → konfirmasi bekerja pada en/id; tautan tidak dikonsumsi oleh GET pemindai.
- [ ] Profil dibuat sekali, termasuk backfill akun yang sudah ada bila diperlukan.
- [ ] Password/credential tidak bocor; akun belum verifikasi tidak memperoleh akses aplikasi.

Verifikasi khusus: Alur email lokal nyata, input invalid, serta RLS profil dan kolom is_blocked.

Di luar fase: Login Google, login/logout, reset password, workspace, dan reminder_settings.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
