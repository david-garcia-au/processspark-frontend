import type { Locale } from "@/lib/i18n/config";

/**
 * Minimum monthly subscription per market (3 operational users and one
 * module), as set by David on 2 January 2027. Excludes taxes, implementation
 * and additional AI usage.
 */
const startingPrice: Record<Locale, string> = {
  "en-us": "US$175",
  en: "A$235",
  es: "110 €",
  "es-mx": "MX$1,290",
  "pt-br": "R$ 335",
};

export const pricing = (lang: Locale) => ({ base: startingPrice[lang] });
