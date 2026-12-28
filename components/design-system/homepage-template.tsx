import { getDictionary } from "@/lib/i18n";
import {
  DesignTheme,
  Hero,
  ContentGrid,
  TabbedShowcase,
  VisualCards,
  FAQSection,
  CTABanner,
  ContactSection,
  ContactPreview,
  type Theme,
} from "./sections";
import { SiteNavigation, SiteFooter, SiteConsent } from "./site-chrome";
import { homepageContent } from "./homepage-content";
import type { Lang } from "./examples";

/** Phase 3 candidate only. No production page imports this composition. */
export function HomepageTemplate({
  lang = "en",
  theme = "processspark",
}: {
  lang?: Lang;
  theme?: Theme;
}) {
  const c = homepageContent(lang);
  const dict = getDictionary(lang);
  return (
    <>
      <div id="top" />
      <SiteConsent lang={lang} />
      <a className="skip-link" href="#main">
        {dict.common.skipLink}
      </a>
      <SiteNavigation lang={lang} hasContact />
      <DesignTheme theme={theme} lang={lang}>
        <main id="main">
          <Hero {...c.hero} variant="gradient" tone="dark" />
          <ContentGrid
            {...c.solutions}
            id="problems"
            columns={4}
            variant="compact"
            tone="wash"
          />
          <CTABanner {...c.statement} variant="statement" tone="light" />
          <TabbedShowcase
            {...c.showcase}
            id="teams"
            variant="pill"
            visualBackground="vivid"
            tone="light"
          />
          <VisualCards
            {...c.industries}
            id="industries"
            columns={3}
            variant="image-first"
          />
          <VisualCards
            {...c.implementation}
            id="approach"
            variant="copy-first"
            tone="dark"
          />
          <FAQSection {...c.faq} id="faq" layout="centered" tone="light" />
          <CTABanner {...c.cta} variant="background" backgroundPreset="warm" tone="light" />
          <ContactSection
            title={c.contact.title}
            description={c.contact.description}
            tone="tint"
          >
            <ContactPreview labels={c.contact.labels} />
          </ContactSection>
        </main>
      </DesignTheme>
      <SiteFooter lang={lang} />
    </>
  );
}
