-- Auditoria de segurança (10/12/2026): isolamento entre ambientes e limites de tamanho.
-- Não muda o que o site faz hoje; só fecha caminhos que a API deixava abertos.

-- ---------------------------------------------------------------------------
-- 1) Referências cruzadas entre ambientes
--    As FKs só garantem que a etapa/contato existe, não que é do MESMO ambiente.
--    Sem isto, um cliente podia gravar um contato apontando para a etapa de outro
--    cliente (ou uma atividade apontando para o contato de outro cliente).
-- ---------------------------------------------------------------------------
create or replace function private.assert_same_tenant()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_table_name = 'contacts' then
    if new.stage_id is not null and not exists (
      select 1 from public.pipeline_stages s
       where s.id = new.stage_id and s.tenant_id = new.tenant_id
    ) then
      raise exception 'Etapa não pertence a este ambiente' using errcode = '42501';
    end if;
  elsif tg_table_name = 'activities' then
    if new.contact_id is not null and not exists (
      select 1 from public.contacts c
       where c.id = new.contact_id and c.tenant_id = new.tenant_id
    ) then
      raise exception 'Contato não pertence a este ambiente' using errcode = '42501';
    end if;
  end if;
  return new;
end $$;
revoke all on function private.assert_same_tenant() from public, anon, authenticated;

drop trigger if exists contacts_same_tenant on public.contacts;
create trigger contacts_same_tenant
  before insert or update of stage_id, tenant_id on public.contacts
  for each row execute function private.assert_same_tenant();

drop trigger if exists activities_same_tenant on public.activities;
create trigger activities_same_tenant
  before insert or update of contact_id, tenant_id on public.activities
  for each row execute function private.assert_same_tenant();

-- ---------------------------------------------------------------------------
-- 2) Autor da atividade não pode ser forjado
--    criado_por tinha default auth.uid(), mas o cliente podia mandar outro id.
-- ---------------------------------------------------------------------------
create or replace function private.force_activity_author()
returns trigger language plpgsql set search_path = '' as $$
begin
  -- chamadas de usuário logado: autor é sempre quem está logado.
  -- agente de IA (anon) e SQL Editor (sem auth.uid) mantêm o valor enviado.
  if (select auth.uid()) is not null then
    new.criado_por := (select auth.uid());
  end if;
  return new;
end $$;
revoke all on function private.force_activity_author() from public, anon, authenticated;

drop trigger if exists activities_author on public.activities;
create trigger activities_author
  before insert on public.activities
  for each row execute function private.force_activity_author();

-- No update, o cliente só mexe nas colunas que a tela usa (autor e ambiente ficam fixos)
revoke update on public.activities from authenticated;
grant update (contact_id, tipo, descricao, quando, concluida) on public.activities to authenticated;

-- ---------------------------------------------------------------------------
-- 3) Limites de tamanho (evita encher o banco com JSON/textos gigantes pela API)
--    NOT VALID: vale para gravações novas, sem travar por causa de linhas antigas.
-- ---------------------------------------------------------------------------
alter table public.contacts
  add constraint contacts_custom_size  check (octet_length(custom::text) <= 65536) not valid,
  add constraint contacts_fields_size  check (
    coalesce(char_length(telefone), 0) <= 40 and
    coalesce(char_length(email), 0)    <= 254 and
    coalesce(char_length(origem), 0)   <= 120
  ) not valid;

alter table public.records
  add constraint records_custom_size check (octet_length(custom::text) <= 65536) not valid;

alter table public.activities
  add constraint activities_text_size check (
    char_length(tipo) <= 80 and char_length(descricao) <= 5000
  ) not valid;

alter table public.tenants
  add constraint tenants_config_size check (octet_length(config::text) <= 262144) not valid;
