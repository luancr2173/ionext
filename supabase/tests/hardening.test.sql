-- Testes da migration 20261210120000_crm_hardening.sql (rodar com scripts/test-migrations.sh).
-- Cada bloco levanta exceção se a proteção não funcionar.
\set ON_ERROR_STOP on
set client_min_messages = warning;

-- Dois clientes (A e B), cada um com seu ambiente
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'a@teste.local'),
  ('00000000-0000-0000-0000-00000000000b', 'b@teste.local');
insert into public.segments (slug, nome, config) values
  ('teste', 'Teste', '{"modulos":[],"etapas":[{"nome":"Novo"}],"campos":[],"labels":{}}');

create temp table ids (k text primary key, v uuid);
grant all on ids to authenticated;

set role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000a', false);
insert into ids select 'ta', public.create_tenant('Empresa A', 'teste', '11222333000181');
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000b', false);
insert into ids select 'tb', public.create_tenant('Empresa B', 'teste', '11444777000161');
reset role;

insert into ids select 'stage_b', id from public.pipeline_stages where tenant_id = (select v from ids where k = 'tb');
insert into ids select 'stage_a', id from public.pipeline_stages where tenant_id = (select v from ids where k = 'ta');
insert into public.contacts (tenant_id, nome) select v, 'Lead de B' from ids where k = 'tb';
insert into ids select 'contact_b', id from public.contacts where nome = 'Lead de B';

-- Como usuário A daqui em diante
set role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000a', false);

-- 1a) A não grava contato apontando para a etapa de B
do $$ begin
  insert into public.contacts (tenant_id, nome, stage_id)
  values ((select v from ids where k = 'ta'), 'x', (select v from ids where k = 'stage_b'));
  raise exception 'FALHOU: contato com etapa de outro ambiente foi aceito';
exception when insufficient_privilege then null; end $$;

-- 1b) A não cria atividade ligada ao contato de B
do $$ begin
  insert into public.activities (tenant_id, contact_id, tipo, quando)
  values ((select v from ids where k = 'ta'), (select v from ids where k = 'contact_b'), 'Visita', now());
  raise exception 'FALHOU: atividade com contato de outro ambiente foi aceita';
exception when insufficient_privilege then null; end $$;

-- 1c) Caminho normal continua funcionando
insert into public.contacts (tenant_id, nome, stage_id)
values ((select v from ids where k = 'ta'), 'Lead de A', (select v from ids where k = 'stage_a'));
insert into ids select 'contact_a', id from public.contacts where nome = 'Lead de A';
insert into public.activities (tenant_id, contact_id, tipo, quando, criado_por)
values ((select v from ids where k = 'ta'), (select v from ids where k = 'contact_a'), 'Visita', now(),
        '00000000-0000-0000-0000-00000000000b');  -- tenta forjar o autor

-- 2a) Autor forjado é trocado por quem está logado
do $$ begin
  if (select criado_por from public.activities limit 1) <> '00000000-0000-0000-0000-00000000000a' then
    raise exception 'FALHOU: autor da atividade foi forjado';
  end if;
end $$;

-- 2b) Atualizar o que a tela usa funciona; trocar autor ou ambiente não
update public.activities set concluida = true;
do $$ begin
  update public.activities set criado_por = '00000000-0000-0000-0000-00000000000b';
  raise exception 'FALHOU: update de criado_por foi aceito';
exception when insufficient_privilege then null; end $$;
do $$ begin
  update public.activities set tenant_id = (select v from ids where k = 'tb');
  raise exception 'FALHOU: update de tenant_id foi aceito';
exception when insufficient_privilege then null; end $$;

-- 1d) Mover o contato para a etapa de B por update também é barrado
do $$ begin
  update public.contacts set stage_id = (select v from ids where k = 'stage_b') where nome = 'Lead de A';
  raise exception 'FALHOU: update para etapa de outro ambiente foi aceito';
exception when insufficient_privilege then null; end $$;

-- 3) JSON gigante é recusado
do $$ begin
  update public.contacts set custom = jsonb_build_object('x', repeat('a', 70000)) where nome = 'Lead de A';
  raise exception 'FALHOU: custom com 70 KB foi aceito';
exception when check_violation then null; end $$;

-- A continua sem enxergar nada de B
do $$ begin
  if exists (select 1 from public.contacts where nome = 'Lead de B') then
    raise exception 'FALHOU: A enxerga contato de B';
  end if;
end $$;

reset role;

-- O agente de IA (papel anon + x-agent-key) continua criando lead e agendando
create temp table agent_key as select private.create_agent((select v from ids where k = 'ta')) as k;
grant select on agent_key to anon;
select set_config('request.headers', json_build_object('x-agent-key', (select k from agent_key))::text, false);
set role anon;
select public.agent_upsert_lead('(61) 99999-0000', 'Lead do agente') is not null as lead_ok;
select public.agent_schedule('(61) 99999-0000', 'Visita', now() + interval '1 day') is not null as agenda_ok;
reset role;

\echo 'OK: todos os testes de hardening passaram'
