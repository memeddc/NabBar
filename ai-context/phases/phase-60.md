# Fase 60 — PWA update dan pengalaman instalasi

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Instalasi standalone dan upgrade build pribadi bekerja pada perangkat yang diuji; tidak memerlukan deployment publik.
Prasyarat: [03](phase-03.md), [51](phase-51.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): NFR PWA, NOTIF-05.
- Spesifikasi: [security.md](../specs/security.md) §2 Client & PWA.
- Spesifikasi: [design-system.md](../specs/design-system.md) §5.
- Skill: [ui-components](../skills/ui-components/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).

## Kerjakan

1. Lengkapi ikon yang layak untuk pengujian, maskable, shortcuts hanya untuk fitur tersedia, serta panduan instalasi Android/iOS.
2. Buat prompt versi baru tanpa membuang draft form; uji service-worker upgrade dan pemulihan koneksi.
3. Periksa ulang cache aset publik, data/auth network-only, dan pembersihan state saat logout.

## Selesai jika

- [ ] Instalasi standalone dan upgrade build pribadi bekerja pada perangkat yang diuji; tidak memerlukan deployment publik.
- [ ] Update tidak kehilangan input aktif dan offline tidak membuka data finansial cache.
- [ ] Prompt install hanya muncul pada saat yang relevan dan bisa ditutup.

Verifikasi khusus: Browser produksi dua versi service worker, offline/online dan perangkat nyata bila tersedia.

Di luar fase: Offline write/sync finansial dan shortcut fitur yang belum dibangun.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
