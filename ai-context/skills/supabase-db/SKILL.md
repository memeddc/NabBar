---
name: supabase-db
description: Cara menulis migration Supabase untuk Nabung Bareng — tabel, RLS policy, fungsi RPC security definer, trigger, storage policy, dan tes RLS. Pakai setiap kali menyentuh skema database.
---

# Supabase DB

## Aturan
- Satu perubahan = satu file `supabase/migrations/<timestamp>_<nama>.sql` (buat dengan `supabase migration new <nama>`). Jangan pernah mengedit migration yang sudah di-merge.
- Skema mengikuti `ai-context/specs/database.md`. Kalau perlu menyimpang, update spec di PR yang sama.
- Setiap tabel public: `enable row level security` di migration yang sama dengan `create table`.

## Template tabel
```sql
create table public.transactions (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  bank_account_id uuid not null references public.bank_accounts(id),
  group_id uuid not null references public.savings_groups(id),
  type public.txn_type not null,
  amount_minor bigint not null check (amount_minor > 0 and amount_minor < 1000000000000000),
  currency char(3) not null,
  txn_date date not null,
  note text check (char_length(note) <= 280),
  -- ...
  deleted_at timestamptz,
  deleted_by uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.transactions (workspace_id, txn_date desc) where deleted_at is null;
alter table public.transactions enable row level security;

create trigger set_updated_at before update on public.transactions
  for each row execute function public.set_updated_at();
create trigger set_owner before insert on public.transactions
  for each row execute function public.set_owner_columns();
create trigger immutable_owner before update on public.transactions
  for each row execute function public.prevent_owner_change();
create trigger log_activity after insert or update or delete on public.transactions
  for each row execute function public.log_activity();
```

## Helper RLS (dibuat sekali di migration awal)
```sql
create or replace function public.is_member(ws uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.workspace_members m
    where m.workspace_id = ws and m.user_id = (select auth.uid())
  );
$$;

create or replace function public.has_role(ws uuid, roles public.member_role[])
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.workspace_members m
    where m.workspace_id = ws and m.user_id = (select auth.uid()) and m.role = any(roles)
  );
$$;

revoke all on function public.is_member(uuid), public.has_role(uuid, public.member_role[]) from public, anon;
grant execute on function public.is_member(uuid), public.has_role(uuid, public.member_role[]) to authenticated;
```
Gunakan `(select auth.uid())` (dibungkus select) agar Postgres meng-cache nilainya per query — jauh lebih cepat di tabel besar.

## Pola policy
```sql
-- baca: semua anggota (+ admin dengan grant)
create policy txn_select on public.transactions for select to authenticated
  using (public.is_member(workspace_id) or public.has_support_access(workspace_id));

-- tambah: owner/partner, atas nama sendiri, rekening sendiri
create policy txn_insert on public.transactions for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and public.has_role(workspace_id, array['owner','partner']::public.member_role[])
    and exists (select 1 from public.bank_accounts a
                where a.id = bank_account_id and a.owner_user_id = (select auth.uid())
                  and a.workspace_id = transactions.workspace_id)
  );

-- ubah: hanya pemilik baris yang masih owner/partner, belum dihapus
create policy txn_update on public.transactions for update to authenticated
  using (user_id = (select auth.uid()) and deleted_at is null
         and public.has_role(workspace_id, array['owner','partner']::public.member_role[]))
  with check (user_id = (select auth.uid()));

-- delete: TIDAK ADA policy → ditolak. Soft delete lewat RPC.
```
- Tabel log & tabel keanggotaan: hanya policy `select`. Mutasi lewat trigger/RPC.
- Tabel pribadi (reminder_settings, push_subscriptions, notifications): `using (user_id = (select auth.uid()))`.

## Template RPC
```sql
create or replace function public.soft_delete_transaction(p_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := auth.uid();
begin
  if v_uid is null then raise exception 'not_authenticated' using errcode = '28000'; end if;
  update public.transactions
     set deleted_at = now(), deleted_by = v_uid
   where id = p_id and user_id = v_uid and deleted_at is null
     and public.has_role(workspace_id, array['owner','partner']::public.member_role[]);
  if not found then raise exception 'not_found_or_forbidden' using errcode = '42501'; end if;
end; $$;
revoke all on function public.soft_delete_transaction(uuid) from public, anon;
grant execute on function public.soft_delete_transaction(uuid) to authenticated;
```
Checklist RPC: `security definer` + `set search_path = ''` + nama lengkap `public.x` + cek `auth.uid()` + cek role + kode error konsisten (`not_authenticated`, `forbidden`, `not_found_or_forbidden`, `limit_reached`, `invalid_input`) + revoke/grant.

## View
```sql
create view public.v_group_progress with (security_invoker = true) as ...;
```
Tanpa `security_invoker = true`, view berjalan sebagai pemiliknya dan mem-bypass RLS.

## Storage policy
```sql
create policy proofs_read on storage.objects for select to authenticated
  using (bucket_id = 'proofs' and public.is_member(((storage.foldername(name))[1])::uuid));

create policy proofs_insert on storage.objects for insert to authenticated
  with check (
    bucket_id = 'proofs'
    and (storage.foldername(name))[2] = (select auth.uid())::text
    and public.has_role(((storage.foldername(name))[1])::uuid, array['owner','partner']::public.member_role[])
  );
```
Batas ukuran & MIME diatur di definisi bucket (`file_size_limit`, `allowed_mime_types`).

## Tes RLS (wajib per tabel)
Gunakan pgTAP (`supabase/tests/*.sql`, jalankan `supabase test db`) atau Vitest dengan 3 client login (ownerA, partnerA, userB). Kasus minimal:
1. userB select → 0 baris.
2. userB insert dengan workspace_id A → error.
3. partnerA update baris ownerA → 0 baris terpengaruh / error.
4. viewer insert → error.
5. Bypass kolom: insert dengan `user_id` orang lain → tertimpa trigger atau ditolak.

## Setelah migration
`supabase db reset` → `supabase test db` → `supabase db lint` → generate types → update `specs/database.md`.
