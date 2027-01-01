import { isBrPage } from "./i18n/br-paths";
import { defaultLocale, hreflang, isUS, localePath, locales } from "@/lib/i18n";
import { isMxPage, isUsPage } from "@/lib/seo-pages";
import { absoluteUrl } from "@/lib/site";

/** Languages in which a page is offered to search engines. */
export const indexedLocales = (path: string) => locales.filter((locale) => locale === "pt-br" ? isBrPage(path) : locale === "es-mx" ? isMxPage(path) : !isUS(locale) || isUsPage(path));

/**
 * hreflang alternates for a page, given its locale-less path ("/" or "/about").
 * Lists every indexed version, the page itself included, with absolute URLs.
 * "en" serves Australia and every English reader outside the US.
 */
export function languageAlternates(path = "/"): Record<string, string> {
  return {
    ...Object.fromEntries(indexedLocales(path).map((locale) => [hreflang[locale], absoluteUrl(localePath(locale, path))])),
    "x-default": absoluteUrl(localePath(defaultLocale, path)),
  };
}
