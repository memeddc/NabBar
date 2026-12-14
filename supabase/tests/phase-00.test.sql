begin;

create extension if not exists pgtap with schema extensions;

select plan(3);

select has_role('anon', 'local Supabase provisions the anonymous role');
select has_role('authenticated', 'local Supabase provisions the authenticated role');
select is_empty(
  $query$
    select relname
    from pg_class
    where relnamespace = 'public'::regnamespace
      and relkind in ('r', 'p')
      and not relrowsecurity
  $query$,
  'all public tables have row-level security enabled'
);

select * from finish();
rollback;
