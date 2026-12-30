import { HeaderBar } from "@/components/header-bar";
import { architectureMenus, siteRoute, solutionGroups } from "./architecture";
import { Footer } from "@/components/footer";
import { ConsentBanner } from "@/components/consent-banner";
import { getDictionary, type Locale } from "@/lib/i18n";
import { pagePath, type PageId } from "@/components/site-link";
import { inStorybook } from "./link-mode";

type ChromeProps = { lang?: Locale; page?: PageId; path?: string };

/** `hasContact`: the page has its own contact form, so buttons stay on it. */
export function SiteNavigation({ lang = "en", page = "home", path, hasContact }: ChromeProps & { hasContact?: boolean }) {
  const dict = getDictionary(lang);
  const here = path ?? pagePath(page);
  const contactHref = hasContact || page === "home" ? "#contact" : siteRoute(lang, "/#contact");
  return (
    <HeaderBar
      lang={lang}
      copy={dict.header}
      switcherCopy={dict.languageSwitcher}
      brandLabel={dict.common.brandLabel}
      page={page}
      path={here}
      menus={architectureMenus(lang, here)}
      cards={{}}
      contactHref={contactHref}
    />
  );
}

export function SiteFooter({ lang = "en", page = "home", path }: ChromeProps) {
  const dict = getDictionary(lang);
  const text = (pair: [string, string]) => pair[lang === "es" ? 1 : 0];
  const explore = (["/platform", "/services"] as const).map((href, i) => ({
    label: text(([["Platform", "Plataforma"], ["Services", "Servicios"]] as [string, string][])[i]), href: siteRoute(lang, href),
  }));
  const solutions = solutionGroups.slice(0, 5).flatMap((group) => group.entries)
    .map((entry) => ({ id: entry.id, label: text(entry.name), href: siteRoute(lang, entry.path!) }));
  return (
    <Footer
      lang={lang}
      copy={dict.footer}
      navigation={{ explore, solutions }}
      switcherCopy={dict.languageSwitcher}
      brandLabel={dict.common.brandLabel}
      page={page}
      path={path}
    />
  );
}

/** The site's layout already renders the cookie banner on every page. */
export function SiteConsent({ lang = "en" }: { lang?: Locale }) {
  if (!inStorybook()) return null;
  const dict = getDictionary(lang);
  return <ConsentBanner lang={lang} copy={dict.consent} brandLabel={dict.common.brandLabel} />;
}
