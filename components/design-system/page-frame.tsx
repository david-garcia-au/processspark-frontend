import type { ReactNode } from "react";
import { ProcessBrief } from "@/components/process-brief";
import type { PageId } from "@/components/site-link";
import type { CategoryId } from "@/lib/content";
import { getDictionary, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { homepageContent } from "./homepage-content";
import { inStorybook } from "./link-mode";
import { SiteConsent, SiteFooter, SiteNavigation } from "./site-chrome";
import { ContactPreview, ContactSection, DesignTheme, type Theme, type Tone } from "./sections";

/** The real contact form on the site; Storybook sends nothing. */
export function ContactForm({ lang, category }: { lang: Locale; category?: CategoryId }) {
  if (inStorybook()) return <ContactPreview labels={homepageContent(lang).contact.labels} />;
  return <ProcessBrief lang={lang} copy={getDictionary(lang).contact.form} email={site.email} defaultCategory={category} />;
}

export function PageContact({ lang, tone = "tint", category }: { lang: Locale; tone?: Tone; category?: CategoryId }) {
  const { contact } = homepageContent(lang);
  return (
    <ContactSection title={contact.title} description={contact.description} tone={tone}>
      <ContactForm lang={lang} category={category} />
    </ContactSection>
  );
}

export function PageFrame({ lang, theme, page, path, contact = true, category, className, children }: {
  lang: Locale; theme?: Theme; page: PageId; path: string; contact?: boolean; category?: CategoryId; className?: string; children: ReactNode;
}) {
  const dict = getDictionary(lang);
  return (
    <>
      <SiteConsent lang={lang} />
      <a className="skip-link" href="#main">{dict.common.skipLink}</a>
      <SiteNavigation lang={lang} page={page} path={path} hasContact={contact} />
      <DesignTheme lang={lang} theme={theme}>
        <main id="main" className={className}>
          {children}
          {contact && <PageContact lang={lang} category={category} />}
        </main>
      </DesignTheme>
      <SiteFooter lang={lang} page={page} path={path} />
    </>
  );
}
