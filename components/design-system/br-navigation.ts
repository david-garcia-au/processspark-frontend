import { architectureMenus } from "./architecture";
import type { Menu } from "@/lib/catalogue";
import { isBrPage, type BrPath } from "@/lib/i18n/br-paths";
import { commercial } from "@/lib/i18n/br-commercial";
export const link = (path: BrPath) => ({ label: commercial[path].label, href: "/pt-br" + (path === "/" ? "" : path) });
const headings: Record<string, string> = {
  "Sales & Customer Service": "Vendas e atendimento", "Finance & Procurement": "Financeiro e compras",
  "Manufacturing & Operations": "Produção e operações", "People & Safety": "Pessoas e segurança",
  "Data & Business Knowledge": "Dados e conhecimento", "By Industry": "Por setor",
  "Plan and start": "Planejar e começar", "Connect and build": "Conectar e desenvolver",
  "Learn and explore": "Conteúdos", "Work with us": "Trabalhe conosco",
};

/** Short menu descriptions, translated from the English menu hints in architecture.ts. */
const menuHints: Record<string, string> = {
  "/services/ai-consulting": "Descubra onde a IA ajuda e onde uma regra simples basta.",
  "/services/implementation": "Comece com uma equipe e traga seus dados.",
  "/services/integration": "Pare de digitar o mesmo pedido em todos os sistemas.",
  "/services/custom-software": "Substitua a planilha da qual sua empresa depende.",
  "/resources/articles": "Artigos passo a passo com exemplos práticos.",
  "/demos": "Teste tarefas reais do início ao fim.",
  "/resources/downloads": "Guias em PDF de duas páginas. Sem formulário para preencher.",
  "/resources/cybersecurity": "Veja como protegemos e recuperamos seus dados.",
  "/partners": "Para quem orienta empresas. Mantenha seus honorários e ganhe com o software.",
};
export function brazilMenus(path: string): Menu[] {
  function local(url: string) {
    const target = url.replace(/^\/en/, "");
    if (!isBrPage(target)) throw Error("Missing Portuguese navigation target " + url);
    return { ...link(target), hint: commercial[target].description };
  }
  return architectureMenus("en", path).map(menu => ({
    ...menu, ...local(menu.href), toggleLabel: "Ver " + local(menu.href).label,
    links: menu.links.map(item => local(item.href)),
    columns: menu.columns.map(col => ({
      heading: headings[col.heading],
      items: col.items.map(item => ({ ...item, ...local(item.href),
        hint: item.hint ? menuHints[item.href.replace(/^\/en/, "")] : undefined })),
    })),
  }));
}

