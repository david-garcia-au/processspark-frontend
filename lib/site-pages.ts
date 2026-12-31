import type { Locale } from "@/lib/i18n";
import { pageSeo, seoPaths, type SeoPath } from "@/lib/seo-pages";

/** Name of the section a page belongs to, for breadcrumbs and share cards. */
const sections: Record<string, [en: string, es: string]> = {
  "/platform": ["Platform", "Plataforma"],
  "/solutions": ["Solutions", "Soluciones"],
  "/services": ["Services", "Servicios"],
  "/industries": ["Industries", "Sectores"],
  "/problems": ["Problems we solve", "Problemas que resolvemos"],
  "/resources": ["Resources", "Recursos"],
  "/resources/articles": ["Guides", "Guías"],
  "/demos": ["Demos", "Demos"],
  "/about": ["About", "Quiénes somos"],
  "/partners": ["Partner program", "Programa de partners"],
  "/privacy": ["Privacy", "Privacidad"],
};

export const sectionName = (lang: Locale, path: string) => sections["/" + path.split("/")[1]][lang === "es" ? 1 : 0];

/** Home, section, sub-section and page, as links for the breadcrumb data. */
export function breadcrumbTrail(lang: Locale, path: SeoPath) {
  const parts = path.split("/").slice(1);
  const parents = parts.slice(0, -1).map((_, i) => "/" + parts.slice(0, i + 1).join("/"));
  return [
    { name: lang === "es" ? "Inicio" : "Home", path: "/" },
    ...parents.map((parent) => ({ name: sections[parent][lang === "es" ? 1 : 0], path: parent })),
    { name: sections[path]?.[lang === "es" ? 1 : 0] ?? pageSeo(lang, path).title, path },
  ];
}

/** Pages directly below a section, for lists such as llms.txt. */
export const pagesUnder = (root: string) => seoPaths.filter((path) => path.startsWith(root + "/") && !path.slice(root.length + 1).includes("/"));
