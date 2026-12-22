# Fase 02 — Bahasa Indonesia dan Inggris

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Kedua bahasa dapat dibuka dan dipilih tanpa kehilangan tema.
Prasyarat: [01](phase-01.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): I18N-01–02.
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).

## Kerjakan

1. Tambahkan next-intl, routing /en dan /id, deteksi bahasa, serta switcher.
2. Pindahkan seluruh teks yang sudah ada ke messages/en.json dan messages/id.json.
3. Buat i18n:check untuk kunci dan parameter ICU, lalu tambahkan ke CI.

## Selesai jika

- [ ] Kedua bahasa dapat dibuka dan dipilih tanpa kehilangan tema.
- [ ] Seluruh teks UI yang sudah tersedia diterjemahkan.
- [ ] i18n:check lulus dan gagal saat kunci terjemahan hilang.

Verifikasi khusus: Smoke kedua locale dan periksa checker dengan fixture kecil.

Di luar fase: Terjemahan fitur yang belum dibuat dan konfigurasi banyak negara.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
