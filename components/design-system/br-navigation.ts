import { architectureMenus } from "./architecture";
import type { Menu } from "@/lib/catalogue";
import { isBrPage, type BrPath } from "@/lib/i18n/br-paths";
import { commercial } from "@/lib/i18n/br-commercial";
export const link = (path: BrPath) => ({ label: commercial[path].label, href: "/pt-br" + (path === "/" ? "" : path) });
const headings: Record<string, string> = {
  "Sales & Customer Service": "Vendas e atendimento", "Finance & Procurement": "Financeiro e compras",
  "Manufacturing & Operations": "Produção e operações", "People & Safety": "Pessoas e segurança",
  "Data & Business Knowledge": "Dados e conhecimento", "By Industry": "Por setor",
  "Plan and start": "Planejamento", "Connect and build": "Desenvolvimento",
  "Learn and explore": "Conteúdos", "Work with us": "Trabalhe conosco",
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
        hint: item.hint ? local(item.href).hint : undefined })),
    })),
  }));
}

