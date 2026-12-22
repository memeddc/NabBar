# Fase 27 — Paket Free/Pro dan kuota server

Status jalur: **ditunda — persiapan komersial/produksi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Kuota grup/viewer berlaku sama pada UI, server, RPC dan request bersamaan.
Prasyarat: [26](phase-26.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): BILL-01, PRD §9.
- Spesifikasi: [database.md](../specs/database.md) paket/admin.
- Spesifikasi: [rbac.md](../specs/rbac.md) §2–3.
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Buat billing_plans/subscriptions dan backfill workspace yang sudah ada sebagai Free; status/hak hanya diubah jalur tepercaya.
2. Pindahkan batas Free ke satu sumber paket DB; buat can/checkLimit untuk grup/viewer serta uji batas atomik.
3. Buat halaman paket informatif untuk hak yang tersedia. Counter pemakaian baru dibuat saat upload/export benar-benar membutuhkannya.

## Selesai jika

- [ ] Kuota grup/viewer berlaku sama pada UI, server, RPC dan request bersamaan.
- [ ] User tidak dapat mengubah plan/status untuk meningkatkan hak.
- [ ] Transisi Free/Pro dan penurunan paket teruji tanpa menghapus data; batas -1 ditafsirkan konsisten.

Verifikasi khusus: Tes RLS paket, batas grup/viewer concurrent, dan downgrade tanpa menghapus data.

Di luar fase: Checkout, payment webhook, provider abstraction, dan admin panel.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.

Fase ini tidak dijalankan pada jalur personal. Aktifkan kelak atas instruksi persiapan komersial, lalu tambahkan hak paket melalui implementasi nyata dan migration non-destruktif. Fitur pribadi tidak boleh mengimpor helper billing atau mengaku user Pro sebagai bypass sementara.
