# Fase 09 — Avatar privat

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Avatar baru bisa dipasang dan diganti tanpa membuka bucket ke publik.
Prasyarat: [08](phase-08.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): AUTH-05.
- Spesifikasi: [database.md](../specs/database.md) §6 avatars.
- Spesifikasi: [security.md](../specs/security.md) §2 Storage.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat bucket avatars privat, batas 1 MB dan MIME gambar, serta path milik user.
2. Re-encode gambar untuk membuang EXIF, upload langsung dengan mekanisme autentikasi yang sesuai cookie server.
3. Simpan avatar_path dan tampilkan via signed URL maksimal 60 detik; hapus file pengganti dengan Storage API.

## Selesai jika

- [ ] Avatar baru bisa dipasang dan diganti tanpa membuka bucket ke publik.
- [ ] User tidak membaca/menulis folder user lain; file berlebih/non-gambar ditolak.
- [ ] Tidak ada sesi browser persisten atau service key di client.

Verifikasi khusus: Uji upload nyata, isolasi folder, tipe/ukuran, dan alur penggantian.

Di luar fase: Berbagi avatar dengan pasangan sebelum membership tersedia dan OCR.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
