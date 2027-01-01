import { privacyBR } from "./br-privacy";
import { en, type Dictionary } from "./en";

// The Brazilian routes use their own commercial content. Only shared UI reads this dictionary.
export const brazil: Dictionary = {
  ...en, privacyPage: privacyBR,
  common: { ...en.common, brandLabel: "ProcessSpark – Início", skipLink: "Ir para o conteúdo" },
  languageSwitcher: { label: "Idioma" },
  seo: { ...en.seo, socialImage: {
    alt: "ProcessSpark – Automação de processos com IA para pequenas e médias empresas",
    line1: "Menos retrabalho.", line2: "Mais tempo para produzir.",
    sub: "Automação de processos com IA.", tagline: "INDÚSTRIA E MANUTENÇÃO.",
  } },
  header: { ...en.header, mainNavLabel: "Navegação principal", mobileNavLabel: "Menu",
    openNav: "Abrir menu", closeNav: "Fechar menu", demo: "Agendar conversa",
    links: { ...en.header.links, about: "Sobre nós" } },
  footer: { ...en.footer, navLabel: "Rodapé", slogan: "Conecte as equipes da sua empresa.",
    sloganKicker: "Do orçamento à entrega, acompanhe cada etapa.", exploreHeading: "Conheça",
    industriesHeading: "Setores", resourcesHeading: "Recursos", talkHeading: "Fale conosco",
    followLabel: "Siga a ProcessSpark", backToTop: "Voltar ao topo", cookieSettings: "Configurar cookies",
    links: { ...en.footer.links, privacy: "Política de privacidade" } },
  consent: {
    regionLabel: "Preferências de privacidade", heading: "Sua privacidade",
    textBefore: "Usamos cookies necessários para o funcionamento do site. Com sua autorização, usamos também cookies opcionais para entender o uso do site. Você pode mudar sua escolha a qualquer momento. Consulte a ",
    policyLinkLabel: "política de privacidade", textAfter: ".",
    moreInfo: "Saiba mais", moreInfoClose: "Ocultar detalhes",
    detailsNecessaryHeading: "Necessários", detailsNecessary: "NEXT_LOCALE guarda seu idioma e ps_consent registra sua escolha de cookies. Ambos ficam sempre ativos.",
    detailsOptionalHeading: "Opcionais", detailsOptional: "Se você aceitar todos os cookies, o AWS CloudWatch RUM usará cwr_s e cwr_u para medir o desempenho e identificar erros.",
    currentAccepted: "Você aceitou todos os cookies.", currentRejected: "Você recusou os cookies opcionais.",
    accept: "Aceitar todos", reject: "Recusar opcionais",
  },
  contact: { ...en.contact, form: {
    eyebrow: "CONTE O QUE VOCÊ QUER MELHORAR",
    name: { label: "Nome", placeholder: "Ana Silva" },
    company: { label: "Empresa", placeholder: "Nome da empresa" },
    email: { label: "E-mail profissional", placeholder: "ana@empresa.com.br" },
    category: { label: "O que você quer melhorar?", options: {
      paperwork: "Formulários e digitação", "data-questions": "Análise de dados",
      "document-answers": "Consulta a documentos", "staff-questions": "Dúvidas da equipe",
      portals: "Portais de clientes e fornecedores", invoices: "Conferência de notas fiscais",
      quotes: "Orçamentos", monitoring: "Monitoramento de equipamentos", other: "Outro assunto",
    } },
    process: { label: "Como funciona hoje?", placeholder: "Exemplo: conferimos cada nota fiscal com o pedido de compra em uma planilha." },
    honeypotLabel: "Deixe este campo em branco", submit: "Solicitar uma conversa", sending: "Enviando…",
    pdf: "Baixar apresentação (PDF)", statusSending: "Enviando sua mensagem…",
    statusSent: "Recebemos sua mensagem. Nossa equipe entrará em contato.",
    statusError: { before: "Não foi possível enviar. Escreva para", after: " e entraremos em contato." },
  } },
};
