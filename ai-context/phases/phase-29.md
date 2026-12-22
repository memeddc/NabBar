# Fase 29 — Bukti gambar snapshot saldo

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Screenshot dapat dilampirkan/dilihat tanpa mengisi nominal, rekening atau tanggal secara otomatis.
Prasyarat: [28](phase-28.md), [23](phase-23.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): SNAP-01, UPLOAD-01–05.
- Spesifikasi: [database.md](../specs/database.md) balance_snapshots dan §6.
- Spesifikasi: [security.md](../specs/security.md) §2 Storage.
- Skill: [image-upload](../skills/image-upload/SKILL.md).
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Tambahkan screenshot_path pada balance_snapshots dan gunakan uploader privat yang sudah ada.
2. User memilih rekening/periode, mengetik saldo, dan melampirkan screenshot; gambar hanya untuk dilihat, bukan dibaca sistem.
3. Pertahankan replacement snapshot atomik, kuota upload bersama, dan cleanup gambar pengganti yang tidak lagi dirujuk.

## Selesai jika

- [ ] Screenshot dapat dilampirkan/dilihat tanpa mengisi nominal, rekening atau tanggal secara otomatis.
- [ ] Saldo 0 valid; hanya pemilik rekening membuat/mengganti snapshot.
- [ ] Penggantian tidak meninggalkan dua snapshot aktif atau menghapus gambar yang masih dirujuk.

Verifikasi khusus: Integrasi upload/lampiran/ganti snapshot, RLS lintas pemilik dan kuota Storage.

Di luar fase: OCR/AI, analisis gambar, dan perubahan mesin rekonsiliasi.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
