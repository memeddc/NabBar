# Fase 01 — Tampilan dasar dan tema

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Tema bisa diganti dan tersimpan per perangkat.
Prasyarat: [00](phase-00.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): NFR.
- Spesifikasi: [design-system.md](../specs/design-system.md) §1–5, §9.
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Terapkan token Vow, Plus Jakarta Sans, light/dark, dan preferensi tema.
2. Gunakan Button/Card hanya jika halaman saat ini membutuhkannya; tetap satu halaman awal.
3. Periksa kontras, fokus, ukuran sentuh, dan reduced motion; jangan memasang library animasi.

## Selesai jika

- [ ] Tema bisa diganti dan tersimpan per perangkat.
- [ ] Halaman terbaca dan tidak melebar di 360/768/1280 px.
- [ ] Token dipakai konsisten; hanya komponen yang dirender yang ditambahkan.

Verifikasi khusus: Periksa dua tema pada tiga lebar layar; tes token hanya bila ada logika yang perlu dibuktikan.

Di luar fase: AppShell, maskot, dashboard, dan katalog komponen.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
