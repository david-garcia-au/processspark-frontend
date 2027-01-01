/**
 * Locale configuration. No dictionary imports here, so this file is safe to
 * use from the proxy, route handlers and client code.
 */
export const locales = ["en", "en-us", "es", "es-mx", "pt-br"] as const;
export type Locale = (typeof locales)[number];
/** Languages content is written in. The US version starts from English. */
export type ContentLocale = "en" | "es";
export const isSpanish = (locale: Locale) => locale === "es" || locale === "es-mx";
export const contentLocale = (locale: Locale): ContentLocale => (isSpanish(locale) ? "es" : "en");
export const isUS = (locale: Locale) => locale === "en-us";
/**
 * Fallback when the visitor's language is unknown or unsupported, and the
 * hreflang x-default. Every locale has its own URL prefix (/en, /es).
 */
export const defaultLocale: Locale = "en";
export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
/** Cookie that remembers an explicit language choice (read by proxy.ts). */
export const localeCookie = "NEXT_LOCALE";
/** Value of <html lang>. */
export const htmlLang: Record<Locale, string> = { en: "en", "en-us": "en-US", es: "es", "es-mx": "es-MX", "pt-br": "pt-BR" };
/** Value used for hreflang and JSON-LD inLanguage. */
export const hreflang: Record<Locale, string> = { en: "en", "en-us": "en-US", es: "es-ES", "es-mx": "es-MX", "pt-br": "pt-BR" };
/**
 * Value of og:locale. The default locale is left out on purpose: its tags
 * stay as they were before localisation.
 */
export const ogLocale: Record<Locale, string | undefined> = {
  en: undefined,
  "en-us": "en_US",
  es: "es_ES",
  "es-mx": "es_MX", "pt-br": "pt_BR",
};
/** Names in the version picker, each in its own language. No flags: a flag is a
 * country, not a language. */
export const localeNames: Record<Locale, string> = { en: "English", "en-us": "English (US)", es: "Español", "es-mx": "Español (México)", "pt-br": "Português (Brasil)" };
/** Short form, for the narrow bar of the advert pages. */
export const localeCodes: Record<Locale, string> = { en: "EN", "en-us": "US", es: "ES", "es-mx": "MX", "pt-br": "BR" };
/** Public path for a site-relative path in the given locale. */
export function localePath(locale: Locale, path = "/"): string {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}
/** Path of the Open Graph / Twitter image for a locale. */
export function socialImagePath(locale: Locale): string {
  return locale === defaultLocale
    ? "/opengraph-image"
    : localePath(locale, "/social-image");
}
