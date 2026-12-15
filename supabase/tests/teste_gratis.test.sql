-- Testes da migration 20261210130000_crm_teste_por_documento.sql (rodar com scripts/test-migrations.sh).
\set ON_ERROR_STOP on
set client_min_messages = warning;

-- Validação igual à do site (src/app/crm/core/documento.spec.ts)
do $$ begin
  if not (private.documento_valido('529.982.247-25') and private.documento_valido('11.222.333/0001-81')
          and private.documento_valido('12.abc.345/01de-35')) then
    raise exception 'FALHOU: documento válido recusado';
  end if;
  if private.documento_valido('529.982.247-26') or private.documento_valido('111.111.111-11')
     or private.documento_valido('12.ABC.345/01DE-36') or private.documento_valido('00000000000000')
     or private.documento_valido('5299822472A') or private.documento_valido('') or private.documento_valido(null) then
    raise exception 'FALHOU: documento inválido aceito';
  end if;
end $$;

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-0000000000c1', 'c1@teste.local'),
  ('00000000-0000-0000-0000-0000000000c2', 'c2@teste.local'),
  ('00000000-0000-0000-0000-0000000000c3', 'c3@teste.local'),
  ('00000000-0000-0000-0000-0000000000c4', 'c4@teste.local'),
  ('00000000-0000-0000-0000-0000000000c5', 'c5@teste.local');
insert into public.segments (slug, nome, config) values
  ('teste-doc', 'Teste', '{"modulos":[],"etapas":[{"nome":"Novo"}],"campos":[],"labels":{}}')
  on conflict do nothing;

create temp table r (k text primary key, v uuid);
grant all on r to authenticated;
set role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000c1', false) is not null as ok;
insert into r select 'cpf1', public.create_tenant('Primeiro', 'teste-doc', '529.982.247-25');
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000c2', false) is not null as ok;
insert into r select 'cpf_repetido', public.create_tenant('Repetido', 'teste-doc', '52998224725');
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000c3', false) is not null as ok;
insert into r select 'invalido', public.create_tenant('Inválido', 'teste-doc', '123.456.789-00');
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000c4', false) is not null as ok;
insert into r select 'cnpj_alfa', public.create_tenant('Alfa', 'teste-doc', '12.abc.345/01de-35');
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000c5', false) is not null as ok;
insert into r select 'sem_doc', public.create_tenant('Sem documento', 'teste-doc', null);
reset role;

do $$
declare t record;
begin
  for t in select r.k, x.subscription_status s, x.trial_ends_at e, x.cnpj d
             from r join public.tenants x on x.id = r.v loop
    if t.k in ('cpf1', 'cnpj_alfa') and not (t.s = 'teste' and t.e > now()) then
      raise exception 'FALHOU: % devia ganhar o teste (status %)', t.k, t.s;
    end if;
    if t.k in ('cpf_repetido', 'invalido', 'sem_doc') and not (t.s = 'aguardando_pagamento' and t.e is null) then
      raise exception 'FALHOU: % não devia ganhar teste (status %)', t.k, t.s;
    end if;
    if t.k = 'invalido' and t.d is not null then raise exception 'FALHOU: documento inválido foi gravado'; end if;
    if t.k = 'cnpj_alfa' and t.d <> '12ABC34501DE35' then raise exception 'FALHOU: CNPJ alfanumérico mal normalizado: %', t.d; end if;
  end loop;
  if (select count(*) from r) <> 5 then raise exception 'FALHOU: faltou ambiente'; end if;
end $$;

-- Dono não troca o documento depois do cadastro
set role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000c5', false) is not null as ok;
do $$ begin
  update public.tenants set cnpj = '11222333000181';
  raise exception 'FALHOU: cliente conseguiu trocar o documento';
exception when insufficient_privilege then null; end $$;
update public.tenants set nome = 'Nome novo';  -- nome continua editável
reset role;

\echo 'OK: todos os testes do teste grátis passaram'
