# Fase 61 — Audit aksesibilitas

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Tidak ada pelanggaran axe serius/kritis pada halaman utama.
Prasyarat: [60](phase-60.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): NFR aksesibilitas.
- Spesifikasi: [design-system.md](../specs/design-system.md) §9.
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Audit halaman yang sudah tersedia dengan keyboard, pembaca layar dasar, kontras dan axe.
2. Perbaiki label, fokus dialog, error form, chart alternatif, target sentuh dan reduced motion.
3. Periksa en/id, dua tema, serta 360/768/1280 px; tambah regresi hanya untuk perilaku penting.

## Selesai jika

- [ ] Tidak ada pelanggaran axe serius/kritis pada halaman utama.
- [ ] Alur register → workspace → transaksi → laporan bisa dijalankan dengan keyboard.
- [ ] Informasi status tidak mengandalkan warna; nominal tersembunyi juga aman untuk pembaca layar.

Verifikasi khusus: Axe/browser dan uji manual keyboard; catat halaman/perangkat yang belum diuji.

Di luar fase: Redesign menyeluruh atau komponen baru yang tidak perlu.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
