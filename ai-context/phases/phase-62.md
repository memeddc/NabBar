# Fase 62 — Audit performa

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Target PRD tercapai atau gap/lingkungan pengukuran dilaporkan tanpa klaim palsu.
Prasyarat: [61](phase-61.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): NFR performa.
- Spesifikasi: [security.md](../specs/security.md) §2 Client & PWA.
- Skill: [ui-components](../skills/ui-components/SKILL.md).
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).

## Kerjakan

1. Ukur LCP, bundle dashboard dan query nyata pada build produksi sebelum mengoptimalkan.
2. Perbaiki bottleneck terukur, lazy-load chart/perayaan/export dan index query yang dibutuhkan.
3. Simpan bukti pengukuran dan pastikan optimasi tidak meng-cache data privat atau mencampur workspace.

## Selesai jika

- [ ] Target PRD tercapai atau gap/lingkungan pengukuran dilaporkan tanpa klaim palsu.
- [ ] Angka/izin sama sebelum dan sesudah optimasi.
- [ ] Dependency/bundle yang tidak dipakai dibersihkan tanpa mengganti stack.

Verifikasi khusus: Build/bundle analysis, Lighthouse mobile dan regresi agregat yang tersentuh.

Di luar fase: Micro-optimization tanpa pengukuran, caching privat lintas user, dan rewrite framework.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
