# Fase 56 — Export data pribadi

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Data pribadi bisa diekspor juga oleh pengguna Free.
Prasyarat: [51](phase-51.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): AUTH-06.
- Spesifikasi: [security.md](../specs/security.md) §4.
- Spesifikasi: [database.md](../specs/database.md) §6.
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).

## Kerjakan

1. Buat unduhan data pribadi milik user beserta file yang berhak diekspor, dalam format terstruktur.
2. Terapkan requireUser, reautentikasi bila diperlukan, rate limit, file privat, expiry dan minimisasi data pasangan.
3. Pisahkan hak portabilitas data pribadi dari paket Pro untuk laporan workspace.

## Selesai jika

- [ ] Data pribadi bisa diekspor juga oleh pengguna Free.
- [ ] User tidak menerima data pribadi orang lain atau credential/token internal.
- [ ] Proses/tautan unduh aman dan kegagalan dapat dipulihkan tanpa file publik.

Verifikasi khusus: Integrasi dua akun/workspace dan pemeriksaan isi arsip.

Di luar fase: Penghapusan akun dan pemenuhan regulasi lanjutan yang belum disetujui.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
