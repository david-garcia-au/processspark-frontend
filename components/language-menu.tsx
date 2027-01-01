"use client";

import { isBrAd, isBrPage } from "@/lib/i18n/br-paths";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { hreflang, localeNames, localePath, locales, type Locale } from "@/lib/i18n/config";
import { rememberLanguageChoice } from "@/lib/i18n/language-choice";

/**
 * Version picker for the desktop header: one button with the current version,
 * and a short list of full names. The links are always in the page, so search
 * engines can follow them. Phones and the footer use LanguageSwitcher.
 */
export function LanguageMenu({ lang, label, path = "/" }: { lang: Locale; label: string; path?: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (root.current?.contains(document.activeElement)) button.current?.focus();
      setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div
      className="lang-menu"
      ref={root}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        ref={button}
        aria-label={`${label}: ${localeNames[lang]}`}
        aria-expanded={open}
        aria-controls={list}
        onClick={() => setOpen(!open)}
      >
        <Globe size={17} aria-hidden="true" />
        <span>{lang === "es-mx" ? "ES-MX" : lang === "pt-br" ? "PT-BR" : localeNames[lang]}</span>
        <ChevronDown size={15} aria-hidden="true" />
      </button>
      <ul id={list} hidden={!open}>
        {locales.filter(l => isBrAd(path) ? ["en", "es", "pt-br"].includes(l) : l !== "pt-br" || isBrPage(path)).map((locale) => (
          <li key={locale}>
            <a
              href={localePath(locale, path)}
              lang={hreflang[locale]}
              hrefLang={hreflang[locale]}
              aria-current={locale === lang ? "true" : undefined}
              onClick={() => rememberLanguageChoice(locale)}
            >
              {localeNames[locale]}
              {locale === lang && <Check size={17} aria-hidden="true" />}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
