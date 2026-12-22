# Fase 63 — Audit keamanan sebelum rilis

Status jalur: **ditunda — persiapan komersial/produksi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Tidak ada temuan kritis/high yang terbuka; hasil medium dan tindak lanjut jelas.
Prasyarat: [62](phase-62.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): NFR keamanan.
- Spesifikasi: [security.md](../specs/security.md) seluruhnya.
- Spesifikasi: [rbac.md](../specs/rbac.md) §5.
- Skill: [security-review](../skills/security-review/SKILL.md).
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).

## Kerjakan

1. Jalankan security-review seluruh fitur yang tersedia: RLS, owner invariants, Storage, RPC, auth, kuota dan secret/dependency scan.
2. Uji akun owner/partner/viewer/workspace lain/admin dengan grant; perbaiki temuan dan verifikasi akses DB langsung.
3. Periksa backup, konfigurasi hosted Auth/SMTP/redirects, cron secret, rate limits dan runbook sesuai layanan yang dipilih.

## Selesai jika

- [ ] Tidak ada temuan kritis/high yang terbuka; hasil medium dan tindak lanjut jelas.
- [ ] Semua tabel public ber-RLS; client/bundle/repo/log bebas secret.
- [ ] Audit menyebut bukti per kontrol dan batas pengujian; tidak menyatakan keamanan absolut.

Verifikasi khusus: Seluruh suite relevan, lint DB, dependency/secret scan dan pengujian isolasi defensif.

Di luar fase: Mereset hosted DB, membaca data user nyata untuk tes, dan menonaktifkan kontrol agar tes lulus.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
