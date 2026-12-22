# Fase 03 — PWA yang bisa dipasang

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Manifest valid dan service worker aktif pada build produksi.
Prasyarat: [02](phase-02.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): NFR PWA.
- Spesifikasi: [security.md](../specs/security.md) §2 Client & PWA.
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Tambahkan manifest, ikon sementara milik proyek, metadata Apple, dan display standalone.
2. Integrasikan Serwist untuk aset publik dan halaman offline; data/API/auth memakai jaringan dan tidak masuk cache.
3. Aktifkan service worker pada build produksi, matikan saat development, dokumentasikan uji instalasi.

## Selesai jika

- [ ] Manifest valid dan service worker aktif pada build produksi.
- [ ] Navigasi tanpa jaringan membuka fallback offline, tanpa menyimpan respons privat.
- [ ] Instalasi standalone Android/iOS diuji bila perangkat tersedia; keterbatasan perangkat dicatat, tidak diklaim lulus.

Verifikasi khusus: Browser produksi: manifest, aktivasi, cache, offline, dan pemulihan koneksi.

Di luar fase: Push notification, sinkronisasi offline, dan prompt update.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
