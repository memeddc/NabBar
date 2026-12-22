# Fase 08 — Pengaturan profil

Status jalur: **aktif untuk penggunaan pribadi**. Ikuti [scope personal](../specs/personal-testing.md).

Hasil: Perubahan profil tersimpan dan bahasa/timezone diterapkan.
Prasyarat: [07](phase-07.md)

## Baca seperlunya

- [PRD](../prd/PRD.md): AUTH-05, I18N-02–03.
- Spesifikasi: [database.md](../specs/database.md) profiles.
- Spesifikasi: [security.md](../specs/security.md) §4.
- Skill: [money-and-i18n](../skills/money-and-i18n/SKILL.md).
- Skill: [secure-server-code](../skills/secure-server-code/SKILL.md).
- Skill: [supabase-db](../skills/supabase-db/SKILL.md).
- Skill: [ui-components](../skills/ui-components/SKILL.md).

## Kerjakan

1. Lengkapi profil: nama, bahasa, negara, timezone, dan penghasilan opsional; tambahkan kolom yang dipakai saja.
2. Buat helper uang minor unit serta AmountText/AmountInput yang langsung dipakai field penghasilan; uji precision/locale tanpa float untuk saldo.
3. Terapkan akses profil sendiri; aturan berbagi dengan pasangan ditambahkan saat workspace hadir. Penghasilan disertai penjelasan akses.

## Selesai jika

- [ ] Perubahan profil tersimpan dan bahasa/timezone diterapkan.
- [ ] IDR/USD serta parsing id/en benar; income/currency null konsisten.
- [ ] User lain tidak membaca atau mengubah profil; is_blocked tetap bukan field form.

Verifikasi khusus: Unit money termasuk batas precision dan locale; integrasi simpan profil dan RLS.

Di luar fase: Upload avatar, default mortgage, dan seluruh helper rumus yang belum dipakai.

Ikuti [aturan selesai](00-overview.md#aturan-selesai), catat bukti di progress, lalu berhenti. Jangan lanjut ke fase berikutnya otomatis.
