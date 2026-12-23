create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  locale text not null default 'en' check (locale in ('en', 'id')),
  is_blocked boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
revoke all on table public.profiles from anon, authenticated;
grant select on table public.profiles to authenticated;

create function private.is_confirmed_user()
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from auth.users u
    where u.id = (select auth.uid())
      and u.email_confirmed_at is not null
      and not coalesce(u.is_anonymous, false)
  );
$$;
revoke all on function private.is_confirmed_user() from public, anon;
grant execute on function private.is_confirmed_user() to authenticated;

create policy profiles_select_own on public.profiles
for select to authenticated
using (id = (select auth.uid()) and not is_blocked and (select private.is_confirmed_user()));

create function private.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, locale)
  values (new.id, case when new.raw_user_meta_data ->> 'locale' = 'id' then 'id' else 'en' end)
  on conflict (id) do nothing;
  return new;
end;
$$;
revoke all on function private.handle_new_user() from public, anon, authenticated;
create trigger on_auth_user_created after insert on auth.users
for each row execute function private.handle_new_user();

create function private.touch_profile()
returns trigger language plpgsql set search_path = ''
as $$
begin
  if new.id is distinct from old.id then
    raise exception 'Profile identity is immutable' using errcode = '23514';
  end if;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function private.touch_profile() from public, anon, authenticated;
create trigger profiles_before_update before update on public.profiles
for each row execute function private.touch_profile();

insert into public.profiles (id, locale)
select id, case when raw_user_meta_data ->> 'locale' = 'id' then 'id' else 'en' end
from auth.users on conflict (id) do nothing;
