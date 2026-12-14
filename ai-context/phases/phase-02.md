# Fase 02 — Skema Database Inti + RLS + Tes

## Tujuan
Semua tabel inti, enum, helper, trigger, RPC dasar, storage bucket, dan RLS dibuat dan **terbukti** aman lewat tes otomatis. Ini fondasi beton — sesudah ini, kebocoran data lintas pasangan harus mustahil.

## Baca dulu
`specs/database.md` (seluruhnya) · `specs/rbac.md` · `specs/security.md` §2 Database, Storage · skill `supabase-db`.

## Tugas
Buat migration bertahap (beberapa file, berurutan):
1. `extensions_and_enums`: pgcrypto, pg_cron, pg_net; schema `private`; semua enum.
2. `core_identity`: profiles, workspaces, workspace_members, workspace_invites + trigger `handle_new_user` (profil + reminder_settings default).
3. `helpers`: `set_updated_at`, `set_owner_columns`, `prevent_owner_change`, `enforce_currency`, `is_member`, `has_role`, `is_platform_admin`, `has_support_access` (sementara return false sampai fase 13 — tabelnya sudah dibuat di sini).
4. `savings_core`: bank_accounts, savings_groups, transactions, balance_snapshots.
5. `audit`: activity_logs + `log_activity` (tanpa salin `ocr_raw`) dipasang ke tabel yang ada.
6. `billing_admin`: billing_plans (seed free & pro sesuai PRD §9), subscriptions, usage_counters, platform_admins, support_grants.
7. `rate_limit`: `private.rate_limits` + `check_rate_limit`, `consume_usage`.
8. `rpc_membership`: `create_workspace`, `create_invite`, `accept_invite`, `revoke_invite`, `change_member_role`, `remove_member`, `leave_workspace`.
9. `rpc_savings`: `soft_delete_transaction`, `soft_delete_snapshot`, `transfer_between_groups`.
10. `storage`: bucket `proofs`, `avatars`, `exports` + policy.
11. RLS + policy untuk semua tabel di atas, sesuai `rbac.md`.
12. `revoke` default pada fungsi; grant spesifik.
13. Tabel untuk fase lanjut (kpr_scenarios, event_plans, pengeluaran, notifikasi, gamifikasi) **BELUM** dibuat — dibuat di fasenya masing-masing.

Tes (`supabase/tests/`), dengan helper membuat 4 user: ownerA, partnerA, viewerA, userB:
- Semua kasus di `rbac.md` §5 untuk setiap tabel yang ada.
- `accept_invite`: kode salah, kedaluwarsa, sudah dipakai, dicabut, kuota penuh.
- `change_member_role`/`remove_member`: tidak bisa menghapus owner terakhir; partner tidak bisa memanggil.
- `check_rate_limit`: batas tercapai → false.
- Storage: userB tidak bisa membaca file workspace A; partner tidak bisa upload ke folder user lain.

Seed `supabase/seed.sql`: 2 user demo (email `budi@demo.test`, `sari@demo.test`), 1 workspace IDR, 2 rekening, 3 grup, transaksi 6 bulan, snapshot 6 bulan.
Generate `lib/supabase/database.types.ts`.

## Di luar scope
UI apa pun.

## Acceptance criteria
- [ ] `supabase db reset` sukses dari nol.
- [ ] `supabase test db` lulus semua; jumlah tes dicantumkan di laporan.
- [ ] `supabase db lint` bersih; Security Advisor (lokal: query manual `pg_tables where rowsecurity = false` di schema public) → 0 tabel tanpa RLS.
- [ ] `specs/database.md` sesuai dengan yang dibuat (perbarui bila ada penyesuaian).
