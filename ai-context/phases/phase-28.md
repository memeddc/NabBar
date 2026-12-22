# Fase 28 — Bukti transaksi privat

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Upload/lihat bukti transaksi bekerja, hanya anggota workspace yang sah dapat membaca.
Prasyarat: [26](phase-26.md), [09](phase-09.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): TXN-01, UPLOAD-01–05.
- Spesifikasi: [database.md](../specs/database.md) §6 proofs.
- Spesifikasi: [security.md](../specs/security.md) §2 Storage.
- Spesifikasi: [operating-budget.md](../specs/operating-budget.md) .
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [image-upload](../skills/image-upload/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat proofs privat: JPEG/PNG/WebP maksimal 5 MB, path workspace/user/uuid; lampirkan proof_path pada transaksi manual.
2. Gunakan kompresi/re-encode browser, upload terotorisasi, preview dan signed URL baca server maksimal 60 detik setelah requireMember. Nominal/tanggal tetap diisi manual.
3. Batasi laju/jumlah upload dan anggaran storage sebelum menerbitkan token, termasuk request bersamaan; tambahkan counter/reservasi teknis hanya jika dipakai, tanpa tabel billing/subscription atau cek paket. Cleanup file yatim >24 jam memakai Storage API.

## Selesai jika

- [ ] Upload/lihat bukti transaksi bekerja, hanya anggota workspace yang sah dapat membaca.
- [ ] Folder asing, file invalid/berlebih, dan upload melewati batas storage ditolak sebelum penyimpanan.
- [ ] EXIF hilang; cleanup menjaga file yang masih dirujuk; tidak ada panggilan AI, ekstraksi otomatis atau biaya layanan yang diaktifkan.

Verifikasi khusus: Integrasi Storage: path/MIME/ukuran, kuota concurrent, expired read URL, file yatim dan transaksi tetap manual.

Di luar fase: Pembacaan isi gambar otomatis, langganan vendor, dan auto-upgrade storage.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
