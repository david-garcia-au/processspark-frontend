import { Header } from "@/components/header";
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
  return (
    <Header
      lang={lang}
      copy={dict.header}
      switcherCopy={dict.languageSwitcher}
      brandLabel={dict.common.brandLabel}
      mediaCopy={dict.media}
      page={page}
      path={path}
      hasContact={hasContact}
    />
  );
}

export function SiteFooter({ lang = "en", page = "home", path }: ChromeProps) {
  const dict = getDictionary(lang);
  return (
    <Footer
      lang={lang}
      copy={dict.footer}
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
