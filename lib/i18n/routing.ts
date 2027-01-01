import { isBrAd, isBrPage } from "./br-paths";
import { defaultLocale, hasLocale, type Locale } from "./config";

export type RoutingDecision =
  | { action: "next" }
  | { action: "redirect"; pathname: string; permanent: boolean };

/**
 * Locale from an Accept-Language header: the highest-q entry whose primary
 * subtag is a supported locale. Returns undefined when none matches or the
 * header is missing (crawlers usually send none, so they get the default).
 */
export function negotiateLocale(header: string | null): Locale | undefined {
  if (!header) return undefined;
  const entries = header
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const weight = q ? Number.parseFloat(q.slice(2)) : 1;
      return {
        primary: /^pt(?:-br)?$/i.test(tag.trim()) ? "pt-br" : tag.trim().toLowerCase().split("-")[0],
        weight: Number.isNaN(weight) ? 0 : weight,
        index,
      };
    })
    .filter((e) => e.weight > 0)
    .sort((a, b) => b.weight - a.weight || a.index - b.index);
  return entries.map((e) => e.primary).find(hasLocale);
}

/**
 * Locale for a visitor on an unprefixed URL. A saved choice (cookie) beats the
 * browser preference, which beats the default. English readers get the US
 * version only when they are in the US: many computers in Australia are set to
 * US English, so the browser alone cannot tell. Visitors in Brazil get the
 * Portuguese version whatever their browser language.
 */
export function preferredLocale(
  cookieValue: string | undefined,
  acceptLanguage: string | null,
  country: string | null = null,
): Locale {
  if (cookieValue && hasLocale(cookieValue)) return cookieValue;
  // Brazilian visitors get Portuguese whatever their browser language.
  if (country?.toUpperCase() === "BR") return "pt-br";
  const preferred = negotiateLocale(acceptLanguage);
  if (preferred === "es" && country?.toUpperCase() === "MX") return "es-mx";
  if (preferred === "en" && country?.toUpperCase() === "US") return "en-us";
  return preferred ?? defaultLocale;
}

/**
 * Pure routing rules used by proxy.ts (no Next imports).
 *
 * - /en/..., /en-us/..., /es/...  -> pass through. Each URL is one version and
 *   never redirects, so search engines can read all of them.
 * - Any other path -> redirect to the visitor's version (/about -> /es/about).
 *   The bare address is temporary (307): the answer depends on the visitor.
 *   Old addresses without a language (/about) are permanent (308) when they
 *   lead to the default, so what they earned in search carries over.
 */
export function resolveRequest(
  pathname: string,
  preferred: Locale,
): RoutingDecision {
  const first = pathname.split("/")[1] ?? "";
  if (hasLocale(first)) return { action: "next" };
  // /en-US/about, typed the way browsers write it.
  if (hasLocale(first.toLowerCase())) {
    return { action: "redirect", pathname: pathname.replace(first, first.toLowerCase()), permanent: true };
  }
  if (preferred === "pt-br" && !isBrPage(pathname) && !isBrAd(pathname)) {
    return { action: "redirect", pathname: "/en" + pathname, permanent: false };
  }
  return {
    action: "redirect",
    pathname: `/${preferred}${pathname === "/" ? "" : pathname}`,
    permanent: pathname !== "/" && preferred === defaultLocale,
  };
}
