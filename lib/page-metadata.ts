import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { languageAlternates } from "@/lib/alternates";
import { defaultLocale, hasLocale, isUS, localePath, locales, ogLocale } from "@/lib/i18n";
import { isSeoPath, isMxPage, isUsPage, pageSeo } from "@/lib/seo-pages";
import { absoluteUrl, site } from "@/lib/site";

export const localeParams = () => locales.filter(l => l !== "pt-br").map((lang) => ({ lang }));

/**
 * Metadata for every page except the home page: canonical and hreflang from
 * the locale-less path, title and description from lib/seo-pages.ts, and the
 * page's own share card. The layout adds " | ProcessSpark" to `title`.
 */
export function pageMetadata(lang: string, path: string, publishedTime?: string): Metadata {
  if (!hasLocale(lang) || !isSeoPath(path)) notFound();
  const { title, description } = pageSeo(lang, path);
  const url = localePath(lang, path);
  const locale = ogLocale[lang];
  const shareTitle = `${title} | ${site.name}`;
  const images = [{ url: absoluteUrl(localePath(lang, `/social-image${path}`)), width: 1200, height: 630, alt: shareTitle, type: "image/png" }];
  const share = { title: shareTitle, description, url, siteName: site.name, ...(locale ? { locale } : {}), images };
  return {
    title,
    description,
    // A US page that only differs in spelling names the English page as the
    // original, so the two never compete in search.
    alternates: lang === "es-mx" && !isMxPage(path)
      ? { canonical: localePath("es", path) }
      : isUS(lang) && !isUsPage(path)
      ? { canonical: localePath(defaultLocale, path) }
      : { canonical: url, languages: languageAlternates(path) },
    openGraph: publishedTime
      ? { ...share, type: "article", publishedTime, modifiedTime: publishedTime, authors: [site.url] }
      : { ...share, type: "website" },
    twitter: { card: "summary_large_image", title: shareTitle, description, images },
  };
}
