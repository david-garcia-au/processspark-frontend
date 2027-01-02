const brazil: Record<string,string> = {
  Platform: "Plataforma", Pricing: "Preços", Solutions: "Soluções", Services: "Serviços", Industries: "Setores",
  "Problems we solve": "Problemas que resolvemos", Resources: "Recursos", Guides: "Guias",
  Demos: "Demonstrações", About: "Sobre nós", "Partner programme": "Programa de parceiros", Privacy: "Privacidade",
};
import { isSpanish } from "@/lib/i18n/config";
import { us } from "@/lib/i18n/us";
import type { Locale } from "@/lib/i18n";
import { pageSeo, seoPaths, type SeoPath } from "@/lib/seo-pages";

/** Name of the section a page belongs to, for breadcrumbs and share cards. */
const section = (lang: Locale, labels: [string, string]) => lang === "pt-br" ? brazil[labels[0]] : isSpanish(lang) ? labels[1] : lang === "en-us" ? us(labels[0]) : labels[0];
const sections: Record<string, [en: string, es: string]> = {
  "/platform": ["Platform", "Plataforma"],
  "/pricing": ["Pricing", "Precios"],
  "/solutions": ["Solutions", "Soluciones"],
  "/services": ["Services", "Servicios"],
  "/industries": ["Industries", "Sectores"],
  "/problems": ["Problems we solve", "Problemas que resolvemos"],
  "/resources": ["Resources", "Recursos"],
  "/resources/articles": ["Guides", "Guías"],
  "/demos": ["Demos", "Demos"],
  "/about": ["About", "Quiénes somos"],
  "/partners": ["Partner programme", "Programa de partners"],
  "/privacy": ["Privacy", "Privacidad"],
};

export const sectionName = (lang: Locale, path: string) => section(lang, sections["/" + path.split("/")[1]]);

/** Home, section, sub-section and page, as links for the breadcrumb data. */
export function breadcrumbTrail(lang: Locale, path: SeoPath) {
  const parts = path.split("/").slice(1);
  const parents = parts.slice(0, -1).map((_, i) => "/" + parts.slice(0, i + 1).join("/"));
  return [
    { name: lang === "pt-br" ? "Início" : isSpanish(lang) ? "Inicio" : "Home", path: "/" },
    ...parents.map((parent) => ({ name: section(lang, sections[parent]), path: parent })),
    { name: sections[path] ? section(lang, sections[path]) : pageSeo(lang, path).title, path },
  ];
}

/** Pages directly below a section, for lists such as llms.txt. */
export const pagesUnder = (root: string) => seoPaths.filter((path) => path.startsWith(root + "/") && !path.slice(root.length + 1).includes("/"));
