# Fase 57 — Menghapus akun

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Owner terakhir tidak meninggalkan workspace tanpa owner.
Prasyarat: [56](phase-56.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): AUTH-06.
- Spesifikasi: [security.md](../specs/security.md) §4.
- Spesifikasi: [database.md](../specs/database.md) prinsip FK.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat alur konfirmasi dan reautentikasi; owner terakhir harus memindahkan kepemilikan atau menghapus workspace dulu.
2. Hapus profil/membership/subscription perangkat/file pribadi; anonimkan jejak finansial bersama sesuai spesifikasi.
3. Jalankan lifecycle melalui jalur server tepercaya, idempoten dan dapat diulang bila cleanup gagal.

## Selesai jika

- [ ] Owner terakhir tidak meninggalkan workspace tanpa owner.
- [ ] Data bersama yang masih dipakai pasangan tetap konsisten dengan user_id anonim.
- [ ] Sesi dicabut, file privat dibersihkan lewat API, dan request ulang aman.

Verifikasi khusus: Integrasi lifecycle akun, constraint/FK/anonymization serta kegagalan cleanup.

Di luar fase: Penghapusan pasangan/workspace lain dan SQL delete metadata Storage secara langsung.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
