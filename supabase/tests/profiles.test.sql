begin;
create extension if not exists pgtap with schema extensions;
set search_path = public, extensions;
select plan(16);

select has_table('public', 'profiles', 'profiles exists');
select ok((select relrowsecurity from pg_class where oid='public.profiles'::regclass), 'RLS enabled');

insert into auth.users (id, email, email_confirmed_at, raw_user_meta_data) values
('10000000-0000-0000-0000-000000000001', 'a@example.test', now(), '{"locale":"id","is_blocked":true}'),
('10000000-0000-0000-0000-000000000002', 'b@example.test', now(), '{"locale":"invalid"}'),
('10000000-0000-0000-0000-000000000003', 'unconfirmed@example.test', null, '{}');
select is((select count(*)::int from public.profiles), 3, 'one profile per signup');
select is((select locale from public.profiles where id='10000000-0000-0000-0000-000000000001'), 'id', 'validated id locale');
select is((select locale from public.profiles where id='10000000-0000-0000-0000-000000000002'), 'en', 'invalid metadata locale falls back');
select ok(not (select is_blocked from public.profiles where id='10000000-0000-0000-0000-000000000001'), 'sensitive metadata ignored');

delete from public.profiles where id='10000000-0000-0000-0000-000000000003';
insert into public.profiles (id, locale)
select id, case when raw_user_meta_data->>'locale'='id' then 'id' else 'en' end
from auth.users on conflict (id) do nothing;
insert into public.profiles (id, locale)
select id, case when raw_user_meta_data->>'locale'='id' then 'id' else 'en' end
from auth.users on conflict (id) do nothing;
select is((select count(*)::int from public.profiles), 3, 'backfill restores missing profiles without duplicates');

set local role authenticated;
set local request.jwt.claims = '{"sub":"10000000-0000-0000-0000-000000000001","role":"authenticated"}';
select is((select count(*)::int from public.profiles), 1, 'confirmed user reads own profile');
select is((select count(*)::int from public.profiles where id='10000000-0000-0000-0000-000000000002'), 0, 'other profile hidden');
select throws_ok($$update public.profiles set is_blocked=true$$, '42501', null, 'cannot mutate blocked flag');
select throws_ok($$insert into public.profiles(id) values ('10000000-0000-0000-0000-000000000001')$$, '42501', null, 'cannot insert forged profile');
select throws_ok($$delete from public.profiles$$, '42501', null, 'cannot delete profile');
select throws_ok($$select private.handle_new_user()$$, '42501', null, 'trigger not callable by user');

set local request.jwt.claims = '{"sub":"10000000-0000-0000-0000-000000000003","role":"authenticated"}';
select is((select count(*)::int from public.profiles), 0, 'unconfirmed user denied');
reset role;
update public.profiles set is_blocked=true where id='10000000-0000-0000-0000-000000000001';
set local role authenticated;
set local request.jwt.claims = '{"sub":"10000000-0000-0000-0000-000000000001","role":"authenticated"}';
select is((select count(*)::int from public.profiles), 0, 'blocked user denied');
set local role anon;
select throws_ok($$select * from public.profiles$$, '42501', null, 'anonymous user denied');
reset role;
select * from finish();
rollback;
