-- Testes da migration 20261214120000_crm_grants_explicitos.sql (rodar com scripts/test-migrations.sh).
-- O shim liga o padrão antigo de privilégios do Supabase; estes testes provam que, mesmo assim,
-- a API só tem os privilégios que o site usa.
\set ON_ERROR_STOP on
set client_min_messages = warning;

-- 1) Catálogo: nenhum privilégio de tabela fora da lista permitida
do $$
declare extra text;
begin
  select string_agg(format('%s %s.%s', g.privilege_type, g.grantee, g.table_name), ', ' order by 1)
    into extra
  from information_schema.role_table_grants g
  where g.table_schema = 'public' and g.grantee in ('anon', 'authenticated')
    and (g.grantee, g.table_name, g.privilege_type) not in (
      ('anon','segments','SELECT'), ('authenticated','segments','SELECT'),
      ('anon','crm_plans','SELECT'), ('authenticated','crm_plans','SELECT'),
      ('authenticated','tenants','SELECT'), ('authenticated','tenant_members','SELECT'),
      ('authenticated','activities','SELECT'), ('authenticated','activities','INSERT'),
      ('authenticated','activities','DELETE'))
    and not (g.grantee = 'authenticated'
             and g.table_name in ('tenant_modules','pipeline_stages','field_definitions','contacts','records')
             and g.privilege_type in ('SELECT','INSERT','UPDATE','DELETE'));
  if extra is not null then
    raise exception 'FALHOU: privilégios a mais para a API: %', extra;
  end if;
end $$;

-- 2) Ataque: dono do ambiente tenta se dar cortesia, trocar o plano e esticar o teste pela API
insert into auth.users (id, email) values ('00000000-0000-0000-0000-0000000000d1', 'd1@teste.local');
insert into public.segments (slug, nome, config) values
  ('teste-grants', 'Teste', '{"modulos":[],"etapas":[{"nome":"Novo"}],"campos":[],"labels":{}}')
  on conflict do nothing;
create temp table g (v uuid);
grant all on g to authenticated;
set role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000d1', false) is not null as ok;
insert into g select public.create_tenant('Golpe', 'teste-grants', null);
do $$ begin
  update public.tenants set subscription_status = 'cortesia';
  raise exception 'FALHOU: cliente se deu cortesia pela API';
exception when insufficient_privilege then null; end $$;
do $$ begin
  update public.tenants set trial_ends_at = now() + interval '10 years';
  raise exception 'FALHOU: cliente esticou o teste grátis pela API';
exception when insufficient_privilege then null; end $$;
do $$ begin
  update public.tenants set plan_slug = 'enterprise';
  raise exception 'FALHOU: cliente trocou de plano sem pagar';
exception when insufficient_privilege then null; end $$;
-- 3) Membro não lê o hash da chave do agente
do $$ begin
  perform key_hash from public.tenant_agents limit 1;
  raise exception 'FALHOU: membro leu key_hash do agente';
exception when insufficient_privilege then null; end $$;
-- O que o site usa continua funcionando
update public.tenants set nome = 'Nome novo', config = '{}'::jsonb;
reset role;

do $$ begin
  if (select subscription_status from public.tenants where id = (select v from g)) <> 'aguardando_pagamento' then
    raise exception 'FALHOU: status da assinatura mudou';
  end if;
end $$;

\echo 'OK: todos os testes de privilégios passaram'
