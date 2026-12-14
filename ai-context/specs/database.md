# Spesifikasi Database

> Sumber kebenaran skema. Perubahan skema = migration baru di `supabase/migrations/` + update file ini di PR yang sama.
> Cara menulis migration & RLS: skill `supabase-db`.

## 1. Prinsip
- Schema `public` = terekspos ke API (selalu RLS). Schema `private` = TIDAK terekspos (rate limit, helper internal).
- PK: `id uuid primary key default gen_random_uuid()`.
- Setiap tabel: `created_at timestamptz not null default now()`; tabel yang bisa diubah: `updated_at` + trigger `set_updated_at`.
- Kolom pemilik diisi trigger dari `auth.uid()`, BUKAN dari input client (mencegah pemalsuan).
- Kolom `workspace_id`, `user_id`, `created_by` tidak boleh berubah setelah insert (trigger `prevent_owner_change`).
- Uang: `amount_minor bigint not null` + `currency char(3) not null`; trigger memastikan `currency = workspaces.base_currency`.
- Foreign key ke `workspaces` memakai `on delete cascade`; ke `auth.users` memakai `on delete cascade` untuk data pribadi, `on delete set null` untuk jejak log.
- Index wajib: setiap FK, dan pola query utama `(workspace_id, <tanggal> desc)`.

## 2. Enum
```
member_role:        owner | partner | viewer
txn_type:           deposit | withdrawal
ocr_kind:           transfer | balance | receipt
payday_frequency:   monthly | biweekly | weekly
split_type:         equal | percentage | exact
plan_item_status:   todo | booked | paid
event_plan_type:    wedding
notification_type:  reminder_snapshot | reminder_deposit | partner_activity | milestone | streak_risk | streak | badge | monthly_recap | budget_alert | system
subscription_status: trialing | active | past_due | canceled
```

## 3. Tabel

### Identitas & tenant
**profiles** — 1:1 dengan `auth.users` (dibuat trigger saat signup)
`id uuid pk → auth.users`, `full_name text`, `avatar_path text`, `locale text default 'en'`, `country char(2)`, `timezone text default 'UTC'`, `monthly_income_minor bigint null`, `income_currency char(3) null`, `hide_amounts_in_push bool default true`, `gamification_enabled bool default true`, `is_blocked bool default false`, timestamps.

**workspaces**
`id`, `name text (1–60)`, `base_currency char(3)`, `tenant text default 'default'`, `created_by uuid`, `deleted_at`, timestamps.

**workspace_members** — PK `(workspace_id, user_id)`
`role member_role`, `joined_at`. Constraint: minimal 1 owner per workspace (dijaga RPC + trigger).

**workspace_invites**
`id`, `workspace_id`, `code_hash text unique` (SHA-256 dari kode; kode asli hanya ditampilkan sekali), `role member_role check (role <> 'owner')`, `created_by`, `expires_at`, `used_by null`, `used_at null`, `revoked_at null`.

### Tabungan
**bank_accounts**
`id`, `workspace_id`, `owner_user_id`, `bank_name text`, `label text`, `last4 char(4) check (last4 ~ '^[0-9]{4}$')`, `opening_balance_minor bigint default 0`, `opening_date date`, `currency char(3)`, `is_active bool default true`, timestamps.

**savings_groups**
`id`, `workspace_id`, `name`, `icon text`, `color text`, `target_minor bigint null check (>0)`, `target_date date null`, `priority int default 0`, `is_archived bool default false`, `created_by`, timestamps.

**transactions**
`id`, `workspace_id`, `user_id`, `bank_account_id`, `group_id`, `type txn_type`, `amount_minor bigint check (>0)`, `currency`, `txn_date date`, `note text (≤280)`, `proof_path text null`, `ocr_raw jsonb null`, `ocr_confidence numeric(3,2) null`, `reference_id uuid null` (pasangan transfer antar grup / koreksi rekonsiliasi), `source text check in ('manual','ocr','reconciliation','transfer')`, `deleted_at`, `deleted_by`, timestamps.
Index: `(workspace_id, txn_date desc) where deleted_at is null`, `(bank_account_id, txn_date)`, `(group_id)`.
Trigger: rekening harus milik `user_id`; rekening & grup harus satu workspace.

**balance_snapshots**
`id`, `workspace_id`, `bank_account_id`, `user_id`, `period date check (extract(day from period)=1)`, `balance_minor bigint check (>=0)`, `currency`, `screenshot_path`, `ocr_raw jsonb`, `ocr_confidence`, `deleted_at`, `deleted_by`, timestamps.
Unique: `(bank_account_id, period) where deleted_at is null`.

### Log & audit
**activity_logs** (insert hanya oleh trigger; tidak ada policy insert/update/delete untuk user)
`id bigint identity`, `workspace_id`, `actor_id uuid null`, `actor_kind text check in ('user','admin','system')`, `action text` (create/update/delete/restore/support_access), `entity text`, `entity_id uuid`, `before jsonb`, `after jsonb`, `created_at`.
Index: `(workspace_id, created_at desc)`. Kolom sensitif (`ocr_raw`) tidak disalin ke log.

### Kalkulator & rencana
**kpr_scenarios** — `id`, `workspace_id`, `created_by`, `name`, `inputs jsonb`, `results jsonb`, `calc_version int`, timestamps.
**event_plans** — `id`, `workspace_id`, `type event_plan_type`, `name`, `event_date date`, `linked_group_id uuid null`, `other_contributions_minor bigint default 0`, `created_by`, timestamps.
**event_plan_items** — `id`, `plan_id`, `workspace_id`, `name`, `category text`, `estimated_minor`, `actual_minor null`, `paid_minor default 0`, `due_date null`, `vendor text null`, `status plan_item_status`, `note`, `sort_order int`, timestamps.

### Pengeluaran bersama
**expense_categories** — `id`, `workspace_id null` (null = default global), `key text`, `name text`, `icon`, `color`.
**shared_expenses** — `id`, `workspace_id`, `paid_by`, `amount_minor`, `currency`, `category_id`, `description`, `expense_date`, `split_type`, `receipt_path null`, `created_by`, `deleted_at`, `deleted_by`, timestamps.
**expense_splits** — PK `(expense_id, user_id)`, `share_minor bigint`. Trigger deferred: Σ share = amount.
**settlements** — `id`, `workspace_id`, `from_user`, `to_user`, `amount_minor`, `currency`, `settled_at date`, `note`, `created_by`, timestamps.
**budgets** — `id`, `workspace_id`, `category_id`, `month date`, `limit_minor`. Unique `(workspace_id, category_id, month)`.

### Notifikasi & gamifikasi
**reminder_settings** — PK `user_id`; `snapshot_day int check 1–28 default 1`, `payday_frequency`, `payday_anchor date`, `remind_hour int check 0–23 default 9`, `quiet_start int default 21`, `quiet_end int default 8`, `notify_partner_activity bool default true`, `enabled bool default true`.
**push_subscriptions** — `id`, `user_id`, `endpoint text unique`, `p256dh`, `auth`, `user_agent`, `last_used_at`, `created_at`.
**notifications** — `id`, `user_id`, `workspace_id null`, `type notification_type`, `title_key`, `body_key`, `params jsonb`, `link text`, `read_at null`, `pushed_at null`, `created_at`. Index `(user_id, created_at desc)`.
**user_achievements** — PK `(user_id, workspace_id, key)`, `achieved_at`.
**workspace_achievements** — PK `(workspace_id, key)`, `achieved_at`.
**workspace_progress** — PK `workspace_id`; `xp int default 0`, `level int default 1`, `couple_streak int`, `best_couple_streak int`, `updated_at`.
**member_streaks** — PK `(workspace_id, user_id)`; `current int`, `best int`, `last_month date`.

### Paket & admin
**billing_plans** — `id`, `key text unique` (free/pro/enterprise), `limits jsonb`, `is_active`.
**subscriptions** — PK `workspace_id`; `plan_id`, `status subscription_status`, `current_period_end`, `provider text null`, `provider_ref text null`.
**usage_counters** — PK `(workspace_id, metric, period)`; `count int`.
**platform_admins** — PK `user_id`; `created_at`. Diisi hanya lewat SQL.
**support_grants** — `id`, `workspace_id`, `granted_by`, `expires_at` (≤ now()+24h), `revoked_at null`, `created_at`.

### Private (tidak terekspos)
**private.rate_limits** — PK `(key, window_start)`; `count int`.

## 4. Fungsi (RPC) — semua `security definer`, `set search_path = ''`, cek `auth.uid()` di dalam
| Fungsi | Siapa | Fungsi |
|---|---|---|
| `is_member(ws)` / `has_role(ws, roles[])` | internal policy | helper RLS |
| `is_platform_admin()` / `has_support_access(ws)` | internal | helper admin |
| `create_workspace(name, currency)` | user login | buat workspace + owner + subscription free, atomik |
| `create_invite(ws, role)` → kode | owner | kode acak 128-bit (base32), simpan hash |
| `accept_invite(code)` | user login | validasi hash, expiry, belum dipakai, kuota anggota |
| `revoke_invite(id)` | owner | |
| `change_member_role(ws, user, role)` | owner | tidak boleh menghilangkan owner terakhir |
| `remove_member(ws, user)` / `leave_workspace(ws)` | owner / diri sendiri | |
| `transfer_between_groups(ws, account, from_group, to_group, amount, date, note)` | owner/partner (rekening sendiri) | 2 transaksi, `reference_id` sama |
| `soft_delete(entity, id)` | pemilik baris | transactions/snapshots/expenses |
| `record_reconciliation_adjustment(snapshot_id, group_id)` | pemilik rekening | buat transaksi selisih |
| `get_dashboard_summary(ws, from, to)` | anggota | agregat dashboard (1 round trip) |
| `get_reconciliation(ws, period)` | anggota | per rekening |
| `check_rate_limit(action, limit, window_s)` → bool | user login | key = uid + action |
| `consume_usage(ws, metric)` → bool | anggota | cek & tambah kuota paket |
| `grant_support_access(ws, hours)` / `revoke_support_access(ws)` | owner | maks 24 jam |
| `admin_platform_stats()` | admin | hanya angka agregat |
| `delete_workspace(ws, confirm_name)` | owner | soft delete + jadwal hapus file |

EXECUTE semua fungsi di-`revoke` dari `public` & `anon`, lalu `grant` ke `authenticated` sesuai kebutuhan.

## 5. Trigger
- `handle_new_user` (auth.users insert) → buat `profiles` + `reminder_settings`.
- `set_updated_at` → semua tabel dengan `updated_at`.
- `set_owner_columns` (before insert) → `user_id/created_by = auth.uid()`.
- `prevent_owner_change` (before update) → tolak perubahan `workspace_id`, `user_id`, `created_by`.
- `enforce_currency` → `currency = workspaces.base_currency`.
- `log_activity` (after insert/update/delete) → `activity_logs` untuk: transactions, balance_snapshots, savings_groups, bank_accounts, workspace_members, shared_expenses, settlements, event_plans, event_plan_items, kpr_scenarios, support_grants.
- `after insert transactions/snapshots` → evaluasi achievement & streak (atau dipanggil server action — pilih satu, catat di ADR).

## 6. Storage
| Bucket | Path | Batas | Policy |
|---|---|---|---|
| `proofs` (privat) | `{workspace_id}/{user_id}/{uuid}.jpg` | 5 MB, `image/jpeg,image/png,image/webp` | read: anggota workspace; insert: owner/partner & folder kedua = uid; delete: pemilik folder |
| `avatars` (privat) | `{user_id}/{uuid}.jpg` | 1 MB | read: user yang berbagi workspace; write: diri sendiri |
| `exports` (privat) | `{workspace_id}/{uuid}.pdf\|xlsx` | 20 MB | hanya via service role, dibagikan lewat signed URL 60 dtk, dihapus otomatis 24 jam |

## 7. Penjadwalan (pg_cron)
- Tiap jam: `net.http_post` ke `/api/cron/reminders` (header `Authorization: Bearer CRON_SECRET`).
- Harian 02:00 UTC: bersihkan `private.rate_limits` lama, `exports` > 24 jam, undangan kedaluwarsa, `support_grants` lewat waktu.
- Tanggal 1 tiap bulan 01:00 UTC: buat notifikasi `monthly_recap` (dikirim sesuai timezone oleh job reminder).
