# Fase 11 — Navigasi aplikasi dan workspace aktif

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Pindah workspace menampilkan data yang tepat tanpa mencampur cache.
Prasyarat: [10](phase-10.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): WS-01, NFR responsif.
- Spesifikasi: [design-system.md](../specs/design-system.md) §5–6.
- Spesifikasi: [rbac.md](../specs/rbac.md) §4.
- Skill: [ui-components](../skills/ui-components/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).

## Kerjakan

1. Buat AppShell dengan header, bottom navigation mobile/sidebar desktop; tautan hanya ke halaman yang sudah berfungsi.
2. Tambahkan pemilihan workspace untuk user dengan beberapa membership; validasi cookie/parameter workspace di server.
3. Tambahkan pemetaan izin untuk aksi yang sudah ada, serta empty state menuju tindakan yang tersedia.

## Selesai jika

- [ ] Pindah workspace menampilkan data yang tepat tanpa mencampur cache.
- [ ] ID workspace dari client tidak pernah menggantikan requireMember.
- [ ] Navigasi usable di 360/768/1280 px, kedua tema dan locale, tanpa tombol segera hadir.

Verifikasi khusus: Browser ganti workspace dan request ID workspace asing.

Di luar fase: Lonceng, tombol setor, atau menu fitur yang belum diimplementasikan.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
