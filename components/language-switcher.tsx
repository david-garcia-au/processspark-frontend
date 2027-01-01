"use client";

import { availableMarkets, LocaleMark, markets } from "./locale-mark";

import {
  hreflang,
  localeCodes,
  localeNames,
  localePath,
  type Locale,
} from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";
import { rememberLanguageChoice } from "@/lib/i18n/language-choice";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  /** Locale of the page being rendered. */
  lang: Locale;
  copy: Dictionary["languageSwitcher"];
  /** Locale-less path of the current page. The site is a single page, so "/". */
  path?: string;
  className?: string;
  /** Two-letter codes, for bars with no room for names. */
  short?: boolean;
  /** Versions this page exists in. */
  versions?: readonly Locale[];
};

/**
 * Every version by name, for phones and the footer. The desktop header uses
 * LanguageMenu. Each link points at the same page in the other version.
 * Hook-free on purpose. Imports the locale config only, never the
 * dictionaries. Client component only so a click can save the choice in the
 * NEXT_LOCALE cookie, which proxy.ts reads before Accept-Language.
 */
export function LanguageSwitcher({
  lang,
  copy,
  path = "/",
  className,
  short = false,
  versions,
}: LanguageSwitcherProps) {
  return (
    <div
      role="group"
      aria-label={copy.label}
      className={cn("lang-switch", className)}
      data-short={short || undefined}
    >
      {availableMarkets(path, versions).map((locale) =>
        locale === lang ? (
          <span
            key={locale}
            className="lang-switch-item"
            lang={hreflang[locale]}
            aria-current="true"
            aria-label={`${markets[locale]} (${localeNames[locale]})`}
          >
            <LocaleMark locale={locale} />
            {short ? localeCodes[locale] : markets[locale]}
          </span>
        ) : (
          <a
            key={locale}
            className="lang-switch-item"
            href={localePath(locale, path)}
            lang={hreflang[locale]}
            hrefLang={hreflang[locale]}
            aria-label={`${markets[locale]} (${localeNames[locale]})`}
            onClick={() => rememberLanguageChoice(locale)}
          >
            <LocaleMark locale={locale} />
            {short ? localeCodes[locale] : markets[locale]}
          </a>
        ),
      )}
    </div>
  );
}
