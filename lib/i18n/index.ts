import { isUS, type Locale } from "./config";
import { en, type Dictionary } from "./en";
import { es } from "./es";
import { usDictionary } from "./us-dictionary";

export {
  contentLocale,
  defaultLocale,
  hasLocale,
  htmlLang,
  isUS,
  hreflang,
  localeCodes,
  localePath,
  locales,
  ogLocale,
  socialImagePath,
} from "./config";
export type { ContentLocale, Locale } from "./config";
export type { Dictionary } from "./en";

const dictionaries = { en, es };

/**
 * Server-side only. Client components must receive the slice they need as
 * props and use `import type { Dictionary }` so no copy is bundled for them.
 */
export function getDictionary(locale: Locale): Dictionary {
  return isUS(locale) ? usDictionary() : dictionaries[locale === "es" ? "es" : "en"];
}
