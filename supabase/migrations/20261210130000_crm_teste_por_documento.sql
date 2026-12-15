-- Teste grátis: um por documento (CPF ou CNPJ, inclusive CNPJ alfanumérico).
-- Antes, cada e-mail novo ganhava mais 7 dias. Agora o teste só é liberado para um
-- documento válido que ainda não tenha sido usado por outro ambiente. Sem documento
-- válido, ou com documento repetido, o ambiente nasce aguardando pagamento.
-- A coluna continua se chamando tenants.cnpj, mas guarda CPF ou CNPJ.

comment on column public.tenants.cnpj is 'CPF ou CNPJ do cliente, sem máscara e em maiúsculas';

create or replace function private.documento_normaliza(p text)
returns text language sql immutable set search_path = '' as $$
  select nullif(regexp_replace(upper(coalesce(p, '')), '[^0-9A-Z]', '', 'g'), '');
$$;

-- Dígito do CNPJ: pesos 2..9 da direita para a esquerda; valor = ascii - 48
create or replace function private.cnpj_digito(p_base text)
returns int language plpgsql immutable set search_path = '' as $$
declare
  v_sum int := 0;
  v_w   int := 2;
  i     int;
begin
  for i in reverse length(p_base)..1 loop
    v_sum := v_sum + (ascii(substr(p_base, i, 1)) - 48) * v_w;
    v_w := case when v_w = 9 then 2 else v_w + 1 end;
  end loop;
  return case when v_sum % 11 < 2 then 0 else 11 - v_sum % 11 end;
end $$;

-- Dígito do CPF: pesos (n+1)..2 da esquerda para a direita
create or replace function private.cpf_digito(p_base text)
returns int language plpgsql immutable set search_path = '' as $$
declare
  v_sum int := 0;
  n     int := length(p_base);
  i     int;
begin
  for i in 1..n loop
    v_sum := v_sum + substr(p_base, i, 1)::int * (n + 2 - i);
  end loop;
  return case when (v_sum * 10) % 11 = 10 then 0 else (v_sum * 10) % 11 end;
end $$;

-- Mesma regra de src/app/crm/core/documento.ts
create or replace function private.documento_valido(p text)
returns boolean language plpgsql immutable set search_path = '' as $$
declare
  c  text := private.documento_normaliza(p);
  d1 int;
begin
  if c is null then return false; end if;
  if c ~ '^[0-9]{11}$' then
    if c ~ '^(.)\1{10}$' then return false; end if;
    d1 := private.cpf_digito(left(c, 9));
    return right(c, 2) = d1::text || private.cpf_digito(left(c, 9) || d1::text)::text;
  end if;
  if c ~ '^[0-9A-Z]{12}[0-9]{2}$' then
    if c ~ '^(.)\1{13}$' then return false; end if;
    d1 := private.cnpj_digito(left(c, 12));
    return right(c, 2) = d1::text || private.cnpj_digito(left(c, 12) || d1::text)::text;
  end if;
  return false;
end $$;

revoke all on function private.documento_normaliza(text) from public, anon, authenticated;
revoke all on function private.cnpj_digito(text) from public, anon, authenticated;
revoke all on function private.cpf_digito(text) from public, anon, authenticated;
revoke all on function private.documento_valido(text) from public, anon, authenticated;

create index if not exists tenants_cnpj_idx on public.tenants(cnpj);

-- Cadastro: teste de 7 dias só para documento válido e inédito
create or replace function public.create_tenant(
  p_nome text, p_segment text, p_cnpj text default null, p_plan text default 'essencial'
) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  v_user   uuid := auth.uid();
  v_seg    public.segments%rowtype;
  v_plan   text;
  v_tenant uuid;
  v_doc    text;
  v_trial  boolean;
begin
  if v_user is null then
    raise exception 'É preciso estar autenticado para criar um ambiente' using errcode = '42501';
  end if;

  select m.tenant_id into v_tenant from public.tenant_members m where m.user_id = v_user limit 1;
  if v_tenant is not null then
    return v_tenant;
  end if;

  select * into v_seg from public.segments where slug = p_segment and ativo;
  if not found then
    raise exception 'Ramo de atuação desconhecido: %', p_segment using errcode = '22023';
  end if;

  select slug into v_plan from public.crm_plans where slug = coalesce(p_plan, 'essencial') and ativo;
  if v_plan is null then
    raise exception 'Plano desconhecido: %', p_plan using errcode = '22023';
  end if;

  -- documento inválido não é gravado (e não dá direito a teste)
  v_doc := case when private.documento_valido(p_cnpj) then private.documento_normaliza(p_cnpj) end;

  if v_doc is not null then
    -- dois cadastros simultâneos com o mesmo documento não ganham dois testes
    perform pg_advisory_xact_lock(hashtext('ionext-trial:' || v_doc));
    v_trial := not exists (select 1 from public.tenants t where t.cnpj = v_doc);
  else
    v_trial := false;
  end if;

  insert into public.tenants (nome, cnpj, segment_slug, template_versao, config, criado_por,
                              plan_slug, subscription_status, trial_ends_at)
  values (
    trim(p_nome),
    v_doc,
    v_seg.slug, v_seg.versao,
    jsonb_build_object(
      'labels',       coalesce(v_seg.config->'labels', '{}'::jsonb),
      'agenda_tipos', coalesce(v_seg.config->'agenda_tipos', '[]'::jsonb),
      'neo',          coalesce(v_seg.config->'neo', '{}'::jsonb)
    ),
    v_user, v_plan,
    case when v_trial then 'teste' else 'aguardando_pagamento' end,
    case when v_trial then now() + interval '7 days' end
  )
  returning id into v_tenant;

  insert into public.tenant_members (tenant_id, user_id, papel) values (v_tenant, v_user, 'dono');

  insert into public.tenant_modules (tenant_id, chave, tipo, rotulo, icone, entidade, ordem)
  select v_tenant, m->>'chave', m->>'tipo', m->>'rotulo', coalesce(m->>'icone','circle'), m->>'entidade', o::int
    from jsonb_array_elements(v_seg.config->'modulos') with ordinality as t(m, o);

  insert into public.pipeline_stages (tenant_id, nome, ordem, cor, tipo)
  select v_tenant, e->>'nome', o::int, coalesce(e->>'cor','#8a8f98'), coalesce(e->>'tipo','aberta')
    from jsonb_array_elements(v_seg.config->'etapas') with ordinality as t(e, o);

  insert into public.field_definitions (tenant_id, entidade, chave, rotulo, tipo, opcoes, obrigatorio, ordem)
  select v_tenant, coalesce(c->>'entidade','contato'), c->>'chave', c->>'rotulo', c->>'tipo',
         coalesce(c->'opcoes','[]'::jsonb), coalesce((c->>'obrigatorio')::boolean, false), o::int
    from jsonb_array_elements(v_seg.config->'campos') with ordinality as t(c, o);

  return v_tenant;
end $$;
revoke all on function public.create_tenant(text, text, text, text) from public, anon;
grant execute on function public.create_tenant(text, text, text, text) to authenticated;

-- O cliente não troca o documento depois do cadastro (senão "libera" o CPF/CNPJ para outro teste
-- ou ocupa o de outra empresa). Correções de documento: pela equipe IONEXT no SQL Editor.
revoke update on public.tenants from authenticated;
grant update (nome, config) on public.tenants to authenticated;
