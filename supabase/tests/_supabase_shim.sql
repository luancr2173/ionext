-- Imitação mínima do ambiente Supabase para testar as migrations num Postgres local.
-- NÃO rodar no projeto real.
do $$ begin
  if not exists (select 1 from pg_roles where rolname = 'anon') then create role anon nologin; end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then create role authenticated nologin; end if;
end $$;
create schema auth;
create schema extensions;
create extension pgcrypto with schema extensions;
create table auth.users (id uuid primary key default gen_random_uuid(), email text);
create function auth.uid() returns uuid language sql stable as $$
  select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
$$;
grant usage on schema auth to anon, authenticated;
grant execute on function auth.uid() to anon, authenticated;
-- o projeto revoga os privilégios padrão de anon/authenticated (ver migration inicial)
revoke all on schema public from public;

-- Pior caso: o padrão antigo do Supabase, que dá select/insert/update/delete a anon e
-- authenticated em toda tabela nova de public. As migrations precisam ficar seguras mesmo assim.
alter default privileges in schema public grant select, insert, update, delete on tables to anon, authenticated;
alter default privileges in schema public grant usage, select on sequences to anon, authenticated;
