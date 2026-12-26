import { Routes } from '@angular/router';

/**
 * SEO por página: `title` (até 60 caracteres) e `data.description` (até 155), com o
 * serviço e a cidade. O SeoService aplica a descrição, o canonical e as tags de Open
 * Graph/Twitter a cada navegação. O título e a descrição da home precisam bater com o
 * index.html (é o que o Google e as redes leem antes do Angular rodar).
 */
export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'IONEXT — Agentes de IA para vendas e atendimento',
    data: {
      description:
        'Agência de IA em Brasília: agentes que respondem no WhatsApp em segundos, qualificam clientes e agendam reuniões 24/7. Peça um diagnóstico gratuito.',
    },
  },
  {
    path: 'servicos',
    loadComponent: () =>
      import('./pages/servicos/servicos.component').then((m) => m.ServicosPageComponent),
    title: 'Serviços de IA para vendas e atendimento — IONEXT',
    data: {
      description:
        'Agentes de IA no WhatsApp para atendimento, agendamento e follow-up, e sites e landing pages que vendem. IONEXT, Brasília.',
    },
  },
  {
    path: 'processo',
    loadComponent: () =>
      import('./pages/processo/processo.component').then((m) => m.ProcessoPageComponent),
    title: 'Como implantamos IA no seu funil — IONEXT',
    data: {
      description:
        'Diagnóstico, implementação e operação: como a IONEXT coloca agentes de IA no seu funil de vendas em três fases, com entregas claras. Brasília — DF.',
    },
  },
  {
    path: 'planos',
    loadComponent: () =>
      import('./pages/planos/planos.component').then((m) => m.PlanosPageComponent),
    title: 'Planos e preços de agentes de IA — IONEXT',
    data: {
      description:
        'Agente de IA no WhatsApp a partir de R$ 360 por mês. Planos mensal, semestral e anual, todos com o primeiro mês grátis. IONEXT, Brasília.',
    },
  },
  {
    path: 'portfolio',
    loadComponent: () =>
      import('./pages/portfolio/portfolio.component').then((m) => m.PortfolioPageComponent),
    title: 'Portfólio de sites para negócios locais — IONEXT',
    data: {
      description:
        'Modelos de sites para clínicas, barbearias, salões, restaurantes, celulares, assistência técnica, academias e agropecuárias, com 3D e WhatsApp em cada botão. Feitos pela IONEXT, Brasília.',
    },
  },
  {
    path: 'contato',
    loadComponent: () =>
      import('./pages/contato/contato.component').then((m) => m.ContatoPageComponent),
    title: 'Contato e diagnóstico gratuito do funil — IONEXT',
    data: {
      description:
        'Fale com a IONEXT pelo WhatsApp ou pelo formulário e receba em até 24h um diagnóstico gratuito do seu funil de vendas. Agência de IA em Brasília.',
    },
  },
  {
    // Endereço cadastrado no Google Auth Platform (app do Google Agenda): não mudar.
    path: 'privacidade',
    loadComponent: () =>
      import('./pages/privacidade/privacidade.component').then((m) => m.PrivacidadePageComponent),
    title: 'Política de privacidade — IONEXT',
    data: {
      description:
        'Como a IONEXT trata dados pessoais no site, no atendimento por IA no WhatsApp e no Google Agenda, e como pedir correção ou exclusão.',
    },
  },
  // O CRM (src/app/crm) está guardado para o futuro e fora do site desde 22/12/2026.
  // Para voltar: reverta o commit que tirou esta rota e reative o Supabase `ionext-crm`.
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
    title: 'Página não encontrada — IONEXT',
    data: {
      description: 'O endereço que você procurou não existe mais. Volte ao início da IONEXT ou fale com a gente pelo WhatsApp.',
      noindex: true,
    },
  },
];
