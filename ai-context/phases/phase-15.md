# Fase 15 — Tujuan tabungan

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Tujuan dapat dibuat, diurutkan dan diarsipkan tanpa batas paket Free/Pro.
Prasyarat: [14](phase-14.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): GRP-01–02, GRP-04.
- Spesifikasi: [database.md](../specs/database.md) savings_groups.
- Spesifikasi: [rbac.md](../specs/rbac.md) §2.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat savings_groups dengan target, deadline, ikon/warna terpilih, prioritas, arsip, RLS, dan audit.
2. Buat daftar, tambah/edit/urutkan/arsipkan tujuan; sediakan template en/id yang langsung dipakai.
3. Owner dapat menghapus grup kosong. Jangan membuat batas 3 grup, billing guard, atau paywall; batas sumber daya yang nyata tetap berlaku.

## Selesai jika

- [ ] Tujuan dapat dibuat, diurutkan dan diarsipkan tanpa batas paket Free/Pro.
- [ ] Owner/partner mengelola tujuan; viewer dan user asing ditolak.
- [ ] Hanya owner menghapus grup kosong; constraint diperluas saat tabel transaksi hadir.

Verifikasi khusus: Tes RLS, urutan, target invalid, dan form kedua bahasa.

Di luar fase: Progress palsu, transaksi, tabel subscription, dan estimasi tanpa data.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
