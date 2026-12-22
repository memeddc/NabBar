# Fase 00 — Repo minimal yang bisa dijalankan

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Instalasi dari lockfile dan pnpm dev berhasil; halaman awal tampil.
Prasyarat: Tidak ada; mulai dari kondisi repo aktual.

## Baca seperlunya

- [PRD](../prd/PRD.md): NFR.

## Kerjakan

1. Buat Next.js App Router + TypeScript strict, pnpm, ESLint, Prettier, dan halaman awal sederhana. Pakai struktur tanpa src/.
2. Tambahkan dev, build, typecheck, lint, format:check, .gitignore, dan CI untuk perintah yang sudah tersedia. Kunci versi Node/pnpm yang benar-benar dipakai.
3. Tulis README setup. Pasang hanya dependency yang diimpor oleh kode atau konfigurasi fase ini.

## Selesai jika

- [ ] Instalasi dari lockfile dan pnpm dev berhasil; halaman awal tampil.
- [ ] Typecheck, lint, format:check, dan build lulus; versi runtime terdokumentasi.
- [ ] Tidak ada folder kosong, komponen demo tersisa, credential, atau dependency fitur masa depan.

Verifikasi khusus: Smoke halaman awal dan empat pemeriksaan dasar; belum perlu unit test tanpa logika.

Di luar fase: Supabase, auth, i18n, PWA, tema, chart, billing, dan migration. Jangan memulihkan scaffold lama.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
