# Fase 06 — Login, sesi, dan logout

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Login terverifikasi bertahan setelah refresh; logout menutup akses halaman terlindungi.
Prasyarat: [05](phase-05.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): AUTH-02.
- Spesifikasi: [security.md](../specs/security.md) §2 Auth dan Client & PWA.
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).

## Kerjakan

1. Buat login/logout, refresh sesi @supabase/ssr, cookie HttpOnly/Secure/SameSite, dan requireUser yang memvalidasi getUser().
2. Lindungi route aplikasi yang sudah ada; profil hilang, sesi invalid, belum verifikasi, atau is_blocked ditolak.
3. Tampilkan halaman akun minimal yang benar-benar dipakai untuk logout; bersihkan state privat ketika keluar.

## Selesai jika

- [x] Login terverifikasi bertahan setelah refresh; logout menutup akses halaman terlindungi.
- [x] User blocked ditolak oleh server dan akses data, bukan hanya UI.
- [x] Pesan login generik; sesi tidak dibaca JavaScript browser.

Verifikasi khusus: E2E login/logout, refresh, cookie, user belum verifikasi, dan profil blocked.

Di luar fase: Guard admin/member palsu, route dashboard finansial kosong, dan MFA.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
