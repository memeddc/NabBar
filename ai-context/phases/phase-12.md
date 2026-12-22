# Fase 12 — Mengundang dan bergabung dengan pasangan

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Budi mengundang Sari; keduanya melihat workspace yang sama.
Prasyarat: [11](phase-11.md), [09](phase-09.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): WS-02, WS-05.
- Spesifikasi: [database.md](../specs/database.md) workspace_invites dan RPC.
- Spesifikasi: [rbac.md](../specs/rbac.md) §3–5.
- Spesifikasi: [security.md](../specs/security.md) T4, §3.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat workspace_invites serta create/accept/revoke RPC: kode acak 128-bit dari API kriptografi standar, hash tersimpan, sekali pakai, 7 hari.
2. Buat alur owner membagikan kode/link dan penerima login lalu bergabung; tambahkan helper rate limit dan batas teknis anggota dari satu konfigurasi server, tanpa paket berbayar.
3. Serialisasi penerimaan/kuota dan cabutan; perluas RLS profil/avatar hanya untuk anggota workspace yang sama.

## Selesai jika

- [ ] Budi mengundang Sari; keduanya melihat workspace yang sama.
- [ ] Undangan salah, expired, dipakai, dicabut, kuota penuh, dan dua penerimaan bersamaan ditangani aman.
- [ ] Partner/viewer tidak bisa mengundang; percobaan gagal tetap masuk pembatasan yang efektif.

Verifikasi khusus: E2E dua akun, tes RLS/RPC serta race penerimaan dan kuota.

Di luar fase: Billing tables, payment, mutasi role, dan penyimpanan kode mentah di log.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
