import { brazilMenus, link as brLink } from "./br-navigation";
import { HeaderBar } from "@/components/header-bar";
import { architectureMenus, localized, resourceEntries, siteRoute } from "./architecture";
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
      menus={lang === "pt-br" ? brazilMenus(here) : architectureMenus(lang, here)}
      cards={{}}
      contactHref={contactHref}
    />
  );
}

export function SiteFooter({ lang = "en", page = "home", path }: ChromeProps) {
  const dict = getDictionary(lang);
  const link = (name: [string, string], path: string) => ({ label: localized(lang, name), href: siteRoute(lang, path) });
  const explore = [
    link(["Platform", "Plataforma"], "/platform"),
    link(["Solutions", "Soluciones"], "/solutions"),
    link(["Services", "Servicios"], "/services"),
    link(["Pricing", "Precios"], "/pricing"),
  ];
  const resources = resourceEntries.map((entry) => link(entry.name, entry.path!));
  return (
    <Footer
      lang={lang}
      copy={dict.footer}
      navigation={lang === "pt-br" ? {
        explore: [brLink("/platform"), brLink("/solutions"), brLink("/services"), brLink("/pricing")],
        resources: [brLink("/resources/articles"), brLink("/demos"), brLink("/resources/downloads"), brLink("/resources/cybersecurity")],
      } : { explore, resources }}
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
