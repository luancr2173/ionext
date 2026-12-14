-- Privilégios explícitos para anon/authenticated nas tabelas do CRM.
--
-- As migrations anteriores assumem que o projeto Supabase NÃO dá privilégios padrão
-- (select/insert/update/delete) a anon e authenticated em tabelas novas de public.
-- Projetos antigos, branches e restaurações podem ter esse padrão ligado. Nesse caso o
-- dono de um ambiente conseguiria, pela API, gravar subscription_status = 'cortesia'
-- (a policy tenants_update deixa o admin do ambiente atualizar a linha) e os membros
-- leriam key_hash dos agentes. Esta migration zera tudo e concede só o que o site usa,
-- seja qual for o padrão do projeto. Rodar de novo é seguro.

-- Tabelas futuras criadas pelo dono das migrations nascem sem privilégios para a API
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke all on sequences from anon, authenticated;

revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;

grant usage on schema public to anon, authenticated;

-- Catálogos públicos (cadastro e página de planos funcionam antes do login)
grant select on public.segments, public.crm_plans to anon, authenticated;

-- Ambiente: leitura pelos membros; o dono só edita nome e config.
-- Documento, plano, status da assinatura e fim do teste mudam só por funções do servidor.
grant select on public.tenants to authenticated;
grant update (nome, config) on public.tenants to authenticated;
grant select on public.tenant_members to authenticated;

-- Configuração e dados do ambiente (a RLS limita ao próprio ambiente)
grant select, insert, update, delete on
  public.tenant_modules, public.pipeline_stages, public.field_definitions,
  public.contacts, public.records
to authenticated;

-- Atividades: autor e ambiente ficam fixos depois de criados
grant select, insert, delete on public.activities to authenticated;
grant update (contact_id, tipo, descricao, quando, concluida) on public.activities to authenticated;

-- Agentes: o hash da chave nunca sai do banco
grant select (id, tenant_id, nome, evolution_instance, whatsapp_numero, key_prefix, ativo, criado_em, ultimo_uso)
  on public.tenant_agents to authenticated;

-- platform_admins: nenhum acesso direto (o painel usa funções security definer)
