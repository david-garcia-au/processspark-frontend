import type { Dictionary } from "./en";

// Translation of the published website policy. Keep retention and regions in sync with en.ts.
export const privacyBR: Dictionary["privacyPage"] = {
  title: "Política de privacidade", heading: "Política de privacidade",
  updatedLabel: "Última atualização", updated: "30 de dezembro de 2026",
  intro: "Esta política explica quais dados pessoais a ProcessSpark coleta neste site, para que os utiliza e como entrar em contato conosco.",
  sections: [
    { id: "who", heading: "Quem somos", paragraphs: [
      "A ProcessSpark é a controladora dos dados pessoais deste site. Para esclarecer dúvidas sobre esta política, escreva para o endereço abaixo.",
    ] },
    { id: "collect", heading: "Quais dados coletamos", paragraphs: [
      "Formulário de contato. Quando você envia uma mensagem, recebemos seu nome, e-mail, empresa, categoria selecionada, texto da mensagem e página de origem. O formulário nos envia esses dados por e-mail pelo AWS SES.",
      "Análise de uso, somente com seu consentimento. Se você aceitar todos os cookies, usamos o AWS CloudWatch RUM, hospedado na região ap-southeast-2, para medir o tráfego. O serviço registra identificadores anônimos de sessão e de visitante, páginas acessadas e dados de desempenho e erros. Seu endereço IP chega à AWS em cada solicitação. Se você recusar os cookies opcionais, o script não será carregado e nenhum dado será enviado à AWS para análise de uso.",
    ] },
    { id: "cookies", heading: "Cookies", paragraphs: [
      "Os cookies necessários ficam sempre ativos. Os opcionais só são ativados quando você os aceita. Para mudar sua escolha a qualquer momento, use o botão abaixo ou a opção Configurar cookies no rodapé.",
    ] },
    { id: "why", heading: "Para que usamos os dados", paragraphs: [
      "Usamos os dados de contato para responder à sua solicitação. Com sua autorização, analisamos como o site é usado e identificamos erros.",
    ] },
    { id: "recipients", heading: "Quem recebe os dados", paragraphs: [
      "A Amazon Web Services recebe os dados descritos acima como nossa fornecedora de serviços de envio de e-mails (AWS SES) e, com seu consentimento, de análise de uso (AWS CloudWatch RUM).",
    ] },
    { id: "where", heading: "Onde os dados são processados", paragraphs: [
      "O AWS SES envia as mensagens de contato na região ap-southeast-2. Os dados de análise também são enviados para ap-southeast-2. O navegador baixa o script de análise da região us-east-1 da AWS.",
    ] },
    { id: "keep", heading: "Por quanto tempo guardamos os dados", paragraphs: [
      "Registramos as solicitações de contato em nosso sistema de gestão de relacionamento com clientes (CRM), sem prazo fixo para exclusão. A tabela acima informa a duração dos cookies.",
    ] },
    { id: "rights", heading: "Seus direitos", paragraphs: [
      "Para solicitar acesso, correção ou exclusão dos seus dados, escreva para info@ProcessSpark.com.",
      "Austrália. Tratamos as informações pessoais de acordo com a Lei de Privacidade de 1988 (Cth) e os Princípios Australianos de Privacidade. Esses princípios permitem solicitar acesso aos seus dados (APP 12) e a correção deles (APP 13). Você pode apresentar uma reclamação ao Escritório do Comissário Australiano de Informação (OAIC) em oaic.gov.au.",
      "Espanha e União Europeia. Se você estiver no Espaço Econômico Europeu, aplicam-se o Regulamento Geral sobre a Proteção de Dados (Regulamento UE 2016/679, RGPD) e a Lei Orgânica espanhola 3/2018 sobre proteção de dados pessoais e direitos digitais. Você tem direito de acesso, retificação, exclusão, limitação, portabilidade e oposição (artigos 15 a 21 do RGPD) e pode retirar o consentimento a qualquer momento em Configurar cookies. Usamos seus dados de contato para responder à sua solicitação com base em nossos interesses legítimos (artigo 6º, 1, f, do RGPD) ou em medidas pré-contratuais a seu pedido (artigo 6º, 1, b). Usamos cookies de análise somente com seu consentimento (artigo 6º, 1, a, do RGPD e artigo 22.2 da Lei 34/2002 sobre serviços da sociedade da informação). Você pode apresentar uma reclamação à Agência Espanhola de Proteção de Dados (AEPD) em aepd.es.",
    ] },
    { id: "demo", heading: "Ambiente de demonstração", paragraphs: [
      "Esta política abrange apenas www.processspark.com. A demonstração em demo.processspark.com é um serviço separado.",
    ] },
    { id: "changes", heading: "Alterações nesta política", paragraphs: [
      "Podemos atualizar esta política. A data no início da página indica a última alteração. Se uma mudança afetar os cookies, pediremos que você escolha novamente.",
    ] },
  ],
  contactLabel: "Contato",
  cookieTable: {
    label: "Cookies usados neste site", columns: { name: "Nome", purpose: "Finalidade", type: "Tipo", duration: "Duração" },
    necessary: "Necessário", optional: "Opcional",
    rows: [
      { name: "NEXT_LOCALE", purpose: "Guarda o idioma selecionado. Só é definido quando você usa o seletor de idioma.", optional: false, duration: "1 ano" },
      { name: "ps_consent", purpose: "Guarda sua escolha de cookies.", optional: false, duration: "12 meses" },
      { name: "cwr_s", purpose: "Identificador anônimo de sessão do AWS CloudWatch RUM que agrupa as páginas vistas em uma visita.", optional: true, duration: "Sessão" },
      { name: "cwr_u", purpose: "Identificador anônimo de visitante do AWS CloudWatch RUM para reconhecer novas visitas da mesma pessoa.", optional: true, duration: "30 dias por padrão" },
    ],
  },
};
