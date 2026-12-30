import { problem, problemIds } from "@/lib/catalogue";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { pageSeo, type SeoPath } from "@/lib/seo-pages";
import { pagesUnder } from "@/lib/site-pages";
import { absoluteUrl, readyPhones, site, socialLinks } from "@/lib/site";

/**
 * Plain-text summary for AI assistants and answer engines (llms.txt
 * convention). Titles and descriptions come from lib/seo-pages.ts, so every
 * URL in it is also in the sitemap.
 */
export function buildLlmsTxt(locale: Locale): string {
  const { seo } = getDictionary(locale);
  const url = (path: string) => absoluteUrl(localePath(locale, path));
  const link = (path: SeoPath) => {
    const { title, description } = pageSeo(locale, path);
    return `- [${title}](${url(path)}): ${description}`;
  };
  const section = (heading: string, lines: string[]) => [`## ${heading}`, "", ...lines, ""];
  const es = locale === "es";
  return [
    `# ${site.name}`, "", `> ${seo.description}`, "", seo.llms.intro, "",
    ...section(seo.llms.whoFor, pagesUnder("/industries").map(link)),
    ...section(seo.llms.solutions, ["/platform" as const, ...pagesUnder("/solutions")].map(link)),
    ...section(es ? "Servicios" : "Services", pagesUnder("/services").map(link)),
    ...section(seo.llms.problems, [...problemIds.map((id) => `- ${problem(locale, id).statement} ${problem(locale, id).change}`), ...pagesUnder("/problems").map(link)]),
    ...section(es ? "Guías" : "Guides", pagesUnder("/resources/articles").map(link)),
    ...section(seo.llms.how, [seo.llms.howText]),
    ...section(seo.llms.links, [
      `- [${seo.llms.home}](${url("/")}): ${seo.llms.homeDescription}`,
      ...(["/solutions", "/services", "/industries", "/problems", "/demos", "/resources", "/resources/articles", "/resources/downloads", "/resources/cybersecurity", "/about", "/privacy"] as const).map(link),
      `- [${seo.llms.contactLink}](${url("/")}#contact): ${seo.llms.contactDescription}`,
      `- [${seo.llms.sitemap}](${absoluteUrl("/sitemap.xml")})`,
    ]),
    ...section(seo.llms.contact, [
      `- ${seo.llms.email}: ${site.email}`,
      ...readyPhones().map((phone) => `- ${seo.llms.phone} (${phone.label[locale]}): ${phone.display}`),
      ...socialLinks.map((entry) => `- ${entry.label}: ${entry.url}`),
    ]),
  ].join("\n");
}
