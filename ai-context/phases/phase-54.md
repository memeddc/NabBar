# Fase 54 — Pengelolaan akun dan paket oleh admin

Status jalur: **ditunda — persiapan komersial/produksi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Admin ber-MFA dapat menjalankan aksi yang diizinkan dan semuanya tercatat.
Prasyarat: [53](phase-53.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): ADM-02, BILL-01.
- Spesifikasi: [rbac.md](../specs/rbac.md) §2–3.
- Spesifikasi: [security.md](../specs/security.md) T12.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Tambahkan pencarian akun terbatas dan aksi blokir/buka, email reset, serta ubah paket manual lewat server tepercaya.
2. Audit aktor admin dan alasan perubahan tanpa menyalin data keuangan atau token.
3. Pastikan blocked ditegakkan server/RLS/RPC dan perubahan paket mengikuti aturan downgrade yang sudah ada.

## Selesai jika

- [ ] Admin ber-MFA dapat menjalankan aksi yang diizinkan dan semuanya tercatat.
- [ ] User tidak bisa memalsukan is_blocked/paket/role.
- [ ] Pencarian akun tidak mengembalikan saldo/transaksi; reset tidak menampilkan token.

Verifikasi khusus: Integrasi admin mutations, blocked enforcement dan audit.

Di luar fase: Pembayaran otomatis, bulk broadcast, dan akses support.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
