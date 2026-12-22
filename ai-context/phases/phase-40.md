# Fase 40 — Lampiran foto struk

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Struk dapat diunggah/dilihat tanpa ekstraksi otomatis dan tanpa mengubah input manual.
Prasyarat: [39](phase-39.md), [28](phase-28.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): EXP-01, UPLOAD-01–05.
- Spesifikasi: [database.md](../specs/database.md) shared_expenses.
- Spesifikasi: [security.md](../specs/security.md) §2 Storage.
- Skill: [image-upload](../skills/image-upload/SKILL.md).
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Tambahkan receipt_path pada shared_expenses dan gunakan uploader privat/re-encode yang sudah ada.
2. Foto struk hanya menjadi lampiran. User mengisi total, tanggal, merchant/deskripsi dan pembagian secara manual.
3. Simpan referensi setelah validasi kepemilikan/path/file; gunakan kuota dan cleanup yang sama dengan bukti transaksi.

## Selesai jika

- [ ] Struk dapat diunggah/dilihat tanpa ekstraksi otomatis dan tanpa mengubah input manual.
- [ ] Lampiran tidak mengubah nominal atau jumlah split; validasi expense tetap berlaku.
- [ ] User asing, path pemilik lain, file invalid dan upload melebihi kuota ditolak.

Verifikasi khusus: Integrasi lampiran expense, izin folder, kuota dan cleanup; jumlah tabungan tetap tidak berubah.

Di luar fase: OCR/AI, pengisian total otomatis dan parsing baris struk.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
