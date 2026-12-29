import { HeaderBar } from "@/components/header-bar";
import { architectureMenus } from "./architecture";
import { localePath } from "@/lib/i18n";
import { Footer } from "@/components/footer";
import { ConsentBanner } from "@/components/consent-banner";
import { getDictionary, type Locale } from "@/lib/i18n";
import type { PageId } from "@/components/site-link";

type ChromeProps = { lang?: Locale; page?: PageId; path?: string };

export function SiteNavigation({
  lang = "en",
  page = "home",
  path,
  hasContact,
}: ChromeProps & { hasContact?: boolean }) {
  const dict = getDictionary(lang);
  const here = path ?? (page === "home" ? "/" : `/${page}`);
  const contactHref = hasContact || page === "home" ? "#contact" : `${localePath(lang)}#contact`;
  return (
    <HeaderBar
      lang={lang}
      copy={dict.header}
      switcherCopy={dict.languageSwitcher}
      brandLabel={dict.common.brandLabel}
      page={page}
      path={here}
      menus={architectureMenus(lang, here, contactHref)}
      cards={{}}
      contactHref={contactHref}
      architecturePreview
    />
  );
}

export function SiteFooter({ lang = "en", page = "home", path }: ChromeProps) {
  const dict = getDictionary(lang);
  const here = path ?? (page === "home" ? "/" : `/${page}`);
  const data = architectureMenus(lang, here, page === "home" || here === "/platform" ? "#contact" : `${localePath(lang)}#contact`);
  const previewLinks = {
    explore: data.filter(menu => menu.id === "platform" || menu.id === "services").map(({ label, href }) => ({ label, href })),
    solutions: data.find(menu => menu.id === "solutions")!.columns.slice(0, 5).flatMap(column => column.items).map(({ id, label, href }) => ({ id, label, href })),
  };
  return (
    <Footer
      lang={lang}
      copy={dict.footer}
      previewLinks={previewLinks}
      switcherCopy={dict.languageSwitcher}
      brandLabel={dict.common.brandLabel}
      page={page}
      path={path}
    />
  );
}

export function SiteConsent({ lang = "en" }: { lang?: Locale }) {
  const dict = getDictionary(lang);
  return (
    <ConsentBanner
      lang={lang}
      copy={dict.consent}
      brandLabel={dict.common.brandLabel}
    />
  );
}
