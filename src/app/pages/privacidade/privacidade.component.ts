import { Component, ChangeDetectionStrategy } from '@angular/core';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { SITE_CONFIG } from '../../core/config/site.config';

/**
 * Política de privacidade. O endereço /privacidade está cadastrado no Google Auth
 * Platform (app que conecta o Google Agenda): não mude a URL sem trocar lá também.
 */
@Component({
  selector: 'app-privacidade-page',
  standalone: true,
  imports: [PageHeroComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-hero
      [index]="page.index"
      [label]="page.label"
      [lead]="page.lead"
      [em]="page.em"
      [subtitle]="page.subtitle"
    />

    <section class="policy section-bg-main" aria-label="Texto da política de privacidade">
      <div class="container policy-container">
        <p class="policy-updated">Última atualização: 26 de dezembro de 2026</p>

        <h2>Quem somos</h2>
        <p>
          A IONEXT (CNPJ 36.765.378/0001-23) é uma empresa de Brasília/DF que cria agentes de inteligência artificial para WhatsApp,
          sites e landing pages. Esta política explica como tratamos dados pessoais no site
          ionext.com.br, no nosso atendimento pelo WhatsApp e no aplicativo que conecta a nossa agenda do
          Google, seguindo a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, LGPD).
        </p>
        <p>
          A IONEXT é a responsável (controladora) por esses dados. Para qualquer assunto de privacidade,
          escreva para
          <a [href]="'mailto:' + email">{{ email }}</a>.
        </p>

        <h2>Quais dados recebemos</h2>
        <ul>
          <li>
            <strong>Contato:</strong> nome, empresa, e-mail, telefone e o que você escrever ao falar com a
            gente. O formulário do site não guarda nada: ele monta a mensagem e abre o seu WhatsApp, e só
            recebemos os dados se você enviar.
          </li>
          <li>
            <strong>Conversas no WhatsApp:</strong> mensagens, áudios, imagens e documentos que você manda
            para o nosso número, e o nome do seu perfil.
          </li>
          <li>
            <strong>Reuniões:</strong> data, horário, seu nome, sua empresa e um resumo do assunto.
          </li>
          <li>
            <strong>Contratação:</strong> dados da empresa e de quem assina (como CNPJ ou CPF, endereço e
            cargo) e a forma de pagamento escolhida.
          </li>
          <li>
            <strong>Dados comerciais públicos:</strong> para apresentar nossos serviços, podemos usar
            informações de empresas disponíveis publicamente, como nome, ramo, bairro e telefone comercial.
          </li>
        </ul>

        <h2>Para que usamos</h2>
        <ul>
          <li>responder você e entender o que a sua empresa precisa;</li>
          <li>marcar, confirmar, remarcar e cancelar reuniões;</li>
          <li>preparar orçamentos e contratos, prestar o serviço e fazer a cobrança;</li>
          <li>apresentar nossos serviços a empresas;</li>
          <li>cumprir obrigações legais.</li>
        </ul>
        <p>
          Tratamos esses dados para atender ao seu pedido, para preparar e cumprir contratos, por obrigação
          legal e pelo interesse legítimo de oferecer nossos serviços a empresas. Não vendemos dados pessoais.
        </p>

        <h2>Atendimento com inteligência artificial</h2>
        <p>
          Nosso WhatsApp é atendido pela Julia, uma assistente de inteligência artificial, com
          acompanhamento da nossa equipe. Para ela responder, o conteúdo da conversa, inclusive áudios e
          imagens, é processado por fornecedores de modelos de IA. Você pode pedir para falar com uma pessoa
          a qualquer momento. Evite enviar senhas, dados de cartão e informações de saúde.
        </p>

        <h2>Uso de dados do Google Agenda</h2>
        <p>
          O aplicativo da IONEXT que se conecta ao Google acessa apenas a agenda da conta que o autorizou,
          que é a da própria IONEXT. Não pedimos acesso à agenda dos nossos clientes. Ele usa esse acesso para:
        </p>
        <ul>
          <li>consultar horários livres e ocupados antes de oferecer uma reunião;</li>
          <li>criar, consultar e apagar os eventos das reuniões;</li>
          <li>lembrar o cliente da reunião marcada.</li>
        </ul>
        <p>
          Os dados da agenda são processados pelos sistemas que fazem a Julia funcionar, inclusive o
          fornecedor do modelo de IA, só para essas funções. Não vendemos esses dados, não os usamos para
          publicidade e não os usamos para treinar modelos de IA. Os eventos ficam no Google Agenda, e o
          acesso pode ser retirado a qualquer momento em
          <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">myaccount.google.com/permissions</a>.
        </p>
        <p>
          O uso e a transferência, para qualquer outro aplicativo, de informações recebidas das APIs do
          Google seguem a
          <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">Política de Dados do Usuário dos Serviços de API do Google</a>,
          incluindo os requisitos de Uso Limitado.
        </p>

        <h2>Com quem compartilhamos</h2>
        <p>Só com os fornecedores necessários para o serviço funcionar:</p>
        <ul>
          <li>WhatsApp (Meta), para as conversas;</li>
          <li>Google, para agenda e videochamadas;</li>
          <li>fornecedores de modelos de IA, para gerar as respostas;</li>
          <li>hospedagem, automação e banco de dados, para manter os sistemas no ar;</li>
          <li>meios de pagamento, para a cobrança de clientes.</li>
        </ul>
        <p>
          Alguns deles processam dados fora do Brasil. Também podemos compartilhar dados quando a lei ou uma
          ordem judicial exigir.
        </p>

        <h2>Agentes que operamos para clientes</h2>
        <p>
          Quando você conversa com o agente de uma empresa que contratou a IONEXT, quem decide sobre os seus
          dados é essa empresa. A IONEXT trata as informações em nome dela, para o agente funcionar. Pedidos
          sobre esses dados podem ser feitos direto à empresa; se chegarem até nós, encaminhamos a ela.
        </p>

        <h2>Por quanto tempo guardamos</h2>
        <p>
          Guardamos os dados enquanto forem necessários para o atendimento, para o contrato ou para cumprir
          obrigações legais. Depois disso, ou quando você pedir a exclusão, eles são apagados, exceto o que a
          lei mandar manter.
        </p>

        <h2>Como protegemos</h2>
        <p>
          Limitamos o acesso aos sistemas a quem precisa deles e usamos conexões criptografadas. Nenhum
          sistema é totalmente livre de falhas; se houver um incidente com risco relevante para você,
          avisaremos conforme a LGPD.
        </p>

        <h2>Cookies e navegação</h2>
        <p>
          O site não usa cookies de publicidade nem ferramentas de rastreamento. Guardamos no seu navegador
          apenas preferências de uso, como o tema claro ou escuro e as animações.
        </p>

        <h2>Seus direitos</h2>
        <p>
          Você pode pedir a confirmação do tratamento, o acesso, a correção, a portabilidade ou a exclusão
          dos seus dados, saber com quem foram compartilhados e se opor ao uso. Para isso, escreva para
          <a [href]="'mailto:' + email">{{ email }}</a>. Para não receber mais mensagens nossas, basta
          responder "parar" no WhatsApp. Você também pode reclamar à Autoridade Nacional de Proteção de
          Dados (ANPD).
        </p>

        <h2>Mudanças nesta política</h2>
        <p>
          Se algo mudar, atualizamos esta página e a data no início do texto.
        </p>
      </div>
    </section>
  `,
  styleUrl: './privacidade.component.scss',
})
export class PrivacidadePageComponent {
  protected readonly page = SITE_CONFIG.pages.privacidade;
  protected readonly email = SITE_CONFIG.contact.email;
}
