import { CrmPlan } from './crm.models';

/**
 * Planos do CRM IONEXT, fixos no código.
 *
 * Antes vinham da tabela `crm_plans` do Supabase; quando o banco ficava fora do ar,
 * a página de planos não carregava. Agora aparecem sempre.
 *
 * Para mudar preço ou texto: edite aqui e publique o site. Se mudar o `slug` ou
 * criar um plano novo, atualize também a tabela `crm_plans` no Supabase, porque o
 * cadastro e a troca de plano ainda validam o slug lá.
 */
export const CRM_PLANS: readonly CrmPlan[] = [
  {
    slug: 'essencial',
    nome: 'Essencial',
    descricao: 'Para começar a organizar clientes e vendas no seu ramo.',
    preco_mensal: 69,
    preco_primeiro_mes: 10,
    preco_a_partir: false,
    taxa_implantacao: false,
    max_usuarios: 2,
    inclui_agente: false,
    destaque: true,
    recursos: [
      'CRM pronto para o seu ramo de atuação',
      'Funil de vendas, agenda e cadastros do nicho',
      'Campos personalizados do seu negócio',
      'Até 2 usuários',
    ],
    ordem: 1,
  },
  {
    slug: 'profissional',
    nome: 'Profissional',
    descricao: 'Para equipes que atendem e vendem todos os dias.',
    preco_mensal: 149,
    preco_primeiro_mes: null,
    preco_a_partir: false,
    taxa_implantacao: false,
    max_usuarios: 5,
    inclui_agente: false,
    destaque: false,
    recursos: ['Tudo do Essencial', 'Até 5 usuários', 'Painel com indicadores do funil', 'Suporte pelo WhatsApp'],
    ordem: 2,
  },
  {
    slug: 'enterprise',
    nome: 'Enterprise',
    descricao: 'CRM com agente de IA atendendo e qualificando no WhatsApp.',
    preco_mensal: 397,
    preco_primeiro_mes: null,
    preco_a_partir: true,
    taxa_implantacao: true,
    max_usuarios: null,
    inclui_agente: true,
    destaque: false,
    recursos: [
      'Tudo do Profissional',
      'Agente de IA no WhatsApp ligado ao CRM',
      'Leads entram e são qualificados sozinhos',
      'Usuários ilimitados',
      'Implantação feita pela IONEXT',
    ],
    ordem: 3,
  },
];
