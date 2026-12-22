# Fase 52 — MFA untuk akses admin

Status jalur: **ditunda — persiapan komersial/produksi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: User non-admin ditolak walaupun sudah MFA.
Prasyarat: [51](phase-51.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): AUTH-04.
- Spesifikasi: [database.md](../specs/database.md) platform_admins.
- Spesifikasi: [security.md](../specs/security.md) §2 Auth.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat enroll/verify MFA TOTP melalui Supabase Auth dan pemulihan UX tanpa menyimpan secret di aplikasi.
2. Buat platform_admins minimal lewat SQL tepercaya dan requireAdmin nyata yang mensyaratkan user aktif + aal2.
3. Sediakan alur MFA user opsional yang sama bila dipakai; jangan membuka halaman admin sebelum guard lulus.

## Selesai jika

- [ ] User non-admin ditolak walaupun sudah MFA.
- [ ] Admin aal1 diwajibkan verifikasi dan admin aal2 lolos guard.
- [ ] Role admin tidak bisa ditambahkan lewat metadata/form/client.

Verifikasi khusus: Integrasi guard dan alur enroll/verify dengan akun uji.

Di luar fase: Statistik, pencarian akun, dan akses data finansial admin.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
