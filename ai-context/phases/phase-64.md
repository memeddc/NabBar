# Fase 64 — Rilis produksi terkontrol

Status jalur: **ditunda — persiapan komersial/produksi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Daftar → undang pasangan → catat → verifikasi saldo → dashboard bekerja pada produksi.
Prasyarat: [59](phase-59.md), [60](phase-60.md), [61](phase-61.md), [62](phase-62.md), [63](phase-63.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): NFR rilis.
- Spesifikasi: [security.md](../specs/security.md) §2 Operasional.
- Skill: [security-review](../skills/security-review/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).

## Kerjakan

1. Siapkan domain/HTTPS, environment produksi terpisah staging, backup, SMTP, monitoring tanpa PII dan panduan operasional.
2. Inventaris migration target, tinjau perubahan, lakukan backup sesuai kebutuhan lalu push migration teruji; jangan reset cloud atau menyalin seed demo.
3. Uji alur utama fitur yang benar-benar dirilis serta rollback/restore runbook. Publikasi mengikuti otorisasi pengguna yang berlaku.

## Selesai jika

- [ ] Daftar → undang pasangan → catat → verifikasi saldo → dashboard bekerja pada produksi.
- [ ] Env/cron/storage/auth benar dan hasil uji perangkat dicatat.
- [ ] Rilis diberi scope jelas; Free/Pro siap ditegakkan, pembayaran otomatis tetap menunggu keputusan provider/harga.

Verifikasi khusus: Smoke produksi menggunakan akun uji khusus, health monitoring dan verifikasi konfigurasi tanpa secret.

Di luar fase: Memaksa semua fitur lanjutan sudah selesai atau mengaktifkan checkout/provider yang belum disetujui.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
