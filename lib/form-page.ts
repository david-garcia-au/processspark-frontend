import { resourceEntries, serviceEntries, solutionGroups } from "@/components/design-system/architecture";
import { hasLocale } from "@/lib/i18n/config";
import { isSeoPath, pageSeo } from "@/lib/seo-pages";
import { absoluteUrl } from "@/lib/site";

const names = new Map([...solutionGroups.flatMap((group) => group.entries), ...serviceEntries, ...resourceEntries].map((entry) => [entry.path!, entry.name[0]]));
const main: Record<string, string> = {
  "/": "Homepage", "/platform": "Platform", "/pricing": "Pricing", "/solutions": "All solutions", "/services": "All services", "/industries": "All industries",
  "/problems": "Problems we solve", "/resources": "Resources", "/about": "About", "/partners": "Partner program", "/privacy": "Privacy",
};
const languages = { en: "", "en-us": "US site", es: "Spanish", "es-mx": "Spanish (Mexico)", "pt-br": "Portuguese (Brazil)" };

/** The page a contact form was sent from, as shown in the notification email.
 * The browser supplies the path, so only addresses that exist are accepted. */
export function formPage(pathname: unknown): { name: string; url: string } | undefined {
  if (typeof pathname !== "string" || pathname.length > 200) return undefined;
  const [, lang, ...rest] = pathname.replace(/\/$/, "").split("/");
  if (!lang || !hasLocale(lang)) return undefined;
  const path = "/" + rest.join("/");
  const advert = path.startsWith("/lp/");
  const known = advert ? path.replace("/lp/", "/solutions/") : path;
  if (known !== "/" && !isSeoPath(known)) return undefined;
  const page = main[known] ?? names.get(known) ?? (isSeoPath(known) ? pageSeo("en", known).title : known);
  const notes = [advert && "advert page", languages[lang]].filter(Boolean).join(", ");
  return { name: notes ? `${page}, ${notes}` : page, url: absoluteUrl(`/${lang}${path === "/" ? "" : path}`) };
}
