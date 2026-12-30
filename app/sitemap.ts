import type { MetadataRoute } from "next";
import { indexedLocales, languageAlternates } from "@/lib/alternates";
import { localePath } from "@/lib/i18n";
import { seoPaths } from "@/lib/seo-pages";
import { absoluteUrl } from "@/lib/site";

// Evaluated at build time, so lastModified is the date of the latest deploy.
const lastModified = new Date();

/** Main pages first, then their sub-pages. Privacy is there, but last. */
const priority = (path: string) => path === "/" ? 1 : path === "/privacy" ? 0.3 : path.split("/").length === 2 ? 0.8 : 0.7;

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...seoPaths].flatMap((path) =>
    indexedLocales(path).map((locale) => ({
      url: absoluteUrl(localePath(locale, path)),
      lastModified,
      changeFrequency: path === "/privacy" ? ("yearly" as const) : ("monthly" as const),
      priority: priority(path),
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
