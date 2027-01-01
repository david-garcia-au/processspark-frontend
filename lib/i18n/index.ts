import { isUS, type Locale } from "./config";
import { en, type Dictionary } from "./en";
import { toMX } from "./mx";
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

const mexico = { ...toMX(es), privacyPage: es.privacyPage, consent: es.consent };
const description = "Automatiza cotizaciones, revisa facturas contra órdenes de compra y controla la producción de tu pyme en México con ProcessSpark.";
mexico.seo = { ...mexico.seo, title: "Automatización de procesos para pymes | ProcessSpark", description,
  socialTitle: "Cotizaciones, compras y producción en un solo lugar", socialDescription: description,
  keywords: ["automatización de procesos", "software para pymes en México", "sistema de cotizaciones", "control de producción", "matriz de habilidades", "gestión de proveedores"],
};
import { brazil } from "./br";
const dictionaries = { "pt-br": brazil, en, es, "es-mx": mexico };

/**
 * Server-side only. Client components must receive the slice they need as
 * props and use `import type { Dictionary }` so no copy is bundled for them.
 */
export function getDictionary(locale: Locale): Dictionary {
  return isUS(locale) ? usDictionary() : dictionaries[locale];
}
