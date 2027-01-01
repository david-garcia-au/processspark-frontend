import { commercial as pages } from "@/lib/i18n/br-commercial";
import type { BrPath } from "@/lib/i18n/br-paths";
import type { HomepageContent } from "./homepage-content";
import { scene, StoryScene } from "./story-scene";

const workflows: BrPath[] = [
  "/solutions/quotes-rfqs", "/solutions/invoice-bookkeeping", "/solutions/digitise-paperwork",
  "/solutions/quality-management", "/solutions/talk-to-your-documents", "/solutions/production-tracking",
  "/solutions/supplier-portal", "/solutions/email-automation", "/solutions/training-skills",
];
const tabNames = ["Vendas", "Compras", "Qualidade", "Produção", "Formulários", "E-mails", "Treinamentos"];
const sectors: BrPath[] = ["/industries/manufacturing", "/industries/equipment-maintenance", "/industries/accounting-firms"];

export function brHome(base: HomepageContent): HomepageContent {
  const home = pages["/"];
  const setup = pages["/services/implementation"];
  const contact = { label: "Agendar uma conversa gratuita", href: "#contact" };
  const demo = { label: "Ver em ação", href: "#interactive-demos" };
  return {
    hero: { ...base.hero, title: "Automatize orçamentos, conferências de notas e formulários com IA.",
      description: home.description, actions: [contact, demo] },
    exceptions: { title: "Chegaram 38 notas fiscais. Uma precisa da sua atenção.",
      description: "A ProcessSpark compara os itens com o pedido de compra e encaminha as divergências para quem pode resolvê-las.", action: demo },
    showcase: { title: "Os processos da sua empresa em um só lugar.",
      description: "Conecte vendas, compras, produção e treinamentos. Veja como cada equipe usa a plataforma.",
      tabs: base.showcase.tabs.map((tab,i) => {
        const path = workflows[[0,1,3,5,2,7,8][i]];
        const p = pages[path];
        return { ...tab, label: tabNames[i], title: p.heading, description: p.description,
          visual: <StoryScene story={scene(["Equipe", "agora", "workflow"], [p.label, ...p.rows],
            [p.stages[2], p.steps[2], "neutral"], (["matt","marta","sarah","zoe","john","marta","zoe"] as const)[i], p.message)} />,
          actions: [{ label: "Conhecer a solução", href: "/pt-br" + path }] };
      }) },
    statement: { title: "Você construiu a empresa.", accent: "Vamos simplificar o trabalho do dia a dia.",
      description: pages["/about"].description, actions: [contact] },
    solutions: { title: "Qual tarefa você gostaria de automatizar primeiro?", description: home.heading,
      groups: [[0,7],[1,6],[2,5],[3,4]].map((ids,i) => ({
        title: ["Vendas e atendimento","Financeiro e compras","Fábrica e campo","Qualidade e conhecimento"][i],
        items: ids.map(j => {
          const path = workflows[j];
          return { title: pages[path].label, description: pages[path].description, href: "/pt-br" + path };
        }),
      })) },
    industries: { title: "Mantenha a produção em dia, as inspeções em ordem e as contas sob controle.",
      description: "Da fábrica ao escritório, registre o trabalho uma vez e compartilhe as informações com a próxima equipe.",
      items: base.industries.items.map((item,i) => {
        const p = pages[sectors[i]];
        return { title: p.label, description: p.description, image: item.image && { ...item.image,
          alt: ["Adrian na produção","Olivia na manutenção","Anna na contabilidade"][i] },
          link: { label: "Ver aplicações", href: "/pt-br" + sectors[i] } };
      }) },
    implementation: { title: "Escolha como começar", description: setup.description,
      items: setup.stages.map((title,i) => ({ title, description: setup.steps[i],
        scope: ["Sua equipe conduz a implantação.", "As duas equipes trabalham juntas.", "A ProcessSpark conduz a implantação."][i] })) },
    faq: { title: "Perguntas frequentes", description: "O que você precisa saber antes de começar.",
      items: [
        { question: "O que é automação de processos de negócio?", answer: "É o uso de software para reduzir o trabalho manual em tarefas repetitivas, como coletar dados, preparar documentos, encaminhar solicitações e gerenciar aprovações." },
        { question: "Qual é a diferença entre automação com IA e fluxos de trabalho tradicionais?", answer: "Os fluxos tradicionais seguem regras definidas. A IA pode interpretar e-mails e documentos, classificar solicitações ou preparar rascunhos. As duas abordagens podem funcionar juntas, mantendo as decisões importantes sob revisão humana." },
        { question: "A ProcessSpark é para pequenas e médias empresas (PMEs)?", answer: "Sim. Ela foi pensada para empresas que querem automatizar tarefas sem mudar todos os processos de uma vez. Comece com um processo e amplie quando precisar." },
        { question: "Podemos começar com apenas um processo?", answer: "Sim. Recomendamos começar com um problema recorrente e combinar como medir a melhoria." },
        { question: "Precisamos substituir os sistemas que já usamos?", answer: "Avaliamos os sistemas que você usa e as opções de integração disponíveis antes de recomendar uma solução." },
        { question: "Vocês podem configurar a solução para nós?", answer: "Oferecemos opções de autoatendimento, implantação guiada e implantação gerenciada." },
        { question: "Nossa equipe continua controlando as aprovações?", answer: "Podemos configurar fluxos que encaminham decisões e exceções às pessoas responsáveis, em vez de automatizar todas as decisões." },
        { question: "Como decidimos o que automatizar primeiro?", answer: "Revisamos as tarefas repetitivas, o volume de trabalho e os problemas recorrentes. Assim identificamos onde faz mais sentido começar e quais resultados medir." },
      ] },
    start: { title: "Comece por um processo. Melhore os demais no seu ritmo.",
      description: "Trabalhamos na Austrália e na Espanha. Conte onde sua equipe perde tempo e vamos avaliar o que automatizar." },
    contact: { title: "Vamos conversar sobre a sua empresa?", description: "Descreva a tarefa que você quer melhorar.",
      labels: { name: "Nome", email: "E-mail", company: "Empresa", challenge: "Desafio", submit: "Enviar", confirmation: "Mensagem enviada", preview: "Prévia" } },
  };
}
