# Fase 07 — Lupa dan ganti password

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Email reset mengarah ke locale yang benar dan password baru bisa dipakai.
Prasyarat: [06](phase-06.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): AUTH-02.
- Spesifikasi: [security.md](../specs/security.md) §2 Auth/Server.
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).

## Kerjakan

1. Buat permintaan reset, email recovery en/id, dan formulir password baru.
2. Validasi token melalui POST dari origin aplikasi; beri referrer-policy yang sesuai.
3. Samakan respons email terdaftar/tidak terdaftar; tutup sesi lama setelah perubahan sesuai kemampuan Auth.

## Selesai jika

- [ ] Email reset mengarah ke locale yang benar dan password baru bisa dipakai.
- [ ] Token salah/kedaluwarsa ditangani tanpa detail internal.
- [ ] Password lama ditolak; respons tidak mengungkap keberadaan akun.

Verifikasi khusus: E2E email lokal lengkap, invalid token, dan respons generik.

Di luar fase: Profil, MFA, atau provider login lain.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
