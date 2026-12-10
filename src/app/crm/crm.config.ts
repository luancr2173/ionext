/**
 * Configuração pública do CRM. A chave publicável do Supabase é feita para ficar no
 * navegador: quem protege os dados é a RLS do banco, não o sigilo desta chave.
 * Nunca coloque aqui a service_role / secret key.
 */
export const CRM_CONFIG = {
  supabaseUrl: 'https://yndtgavctgulidnawlrq.supabase.co',
  supabaseKey: 'sb_publishable_oBtqWMkkVCYhSRmgXgOjGQ_OAEKlhXC',
  /**
   * Site key PÚBLICA do Cloudflare Turnstile (CAPTCHA do cadastro e do login).
   * Vazia = sem CAPTCHA (como antes). Ordem para ligar sem derrubar o login:
   * 1) preencha esta chave e publique o site; 2) só então ligue o CAPTCHA no Supabase
   * (Authentication > Attack Protection) com a SECRET key, que nunca vem para cá.
   */
  turnstileSiteKey: '',
} as const;
