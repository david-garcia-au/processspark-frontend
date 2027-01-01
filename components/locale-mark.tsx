import { Globe } from "lucide-react";
import { isBrAd, isBrPage } from "@/lib/i18n/br-paths";
import { locales, type Locale } from "@/lib/i18n/config";

export const markets: Record<Locale, string> = {
  en: "Global", "en-us": "United States", es: "España", "es-mx": "México", "pt-br": "Brasil",
};

export function availableMarkets(path: string, versions?: readonly Locale[]) {
  const supported = versions ?? locales.filter(l => isBrAd(path)
    ? ["en", "es", "pt-br"].includes(l)
    : l !== "pt-br" || isBrPage(path));
  return [...supported.filter(l => l !== "en"), ...supported.filter(l => l === "en")];
}

// Local 4:3 flag-icons assets, licensed in public/flags/LICENSE.
export function LocaleMark({ locale }: { locale: Locale }) {
  return locale === "en"
    ? <Globe className="locale-globe" size={19} aria-hidden="true" />
    : <span className="locale-flag" data-market={locale} aria-hidden="true" />;
}
