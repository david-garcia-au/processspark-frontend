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
import { DemoShowcase } from "./demo-showcase";
import { demoPlacements } from "./demo-placement";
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
        <main id="main" className="psds-homepage">
          <Hero {...c.hero} variant="wide" tone="dark" />
          <ContentGrid
            {...c.solutions}
            id="problems"
            columns={4}
            variant="compact"
            tone="light"
          />
          <CTABanner {...c.statement} variant="statement" tone="light" />
          <TabbedShowcase
            {...c.showcase}
            id="teams"
            variant="pill"
            visualBackground="varied"
            tone="light"
          />
          <DemoShowcase lang={lang} ids={demoPlacements.homepage} libraryHref={`https://www.processspark.com/${lang}/demos`} />
          <VisualCards
            {...c.industries}
            id="industries"
            columns={3}
            variant="image-first"
          />
          <VisualCards
            {...c.implementation}
            id="approach"
            variant="service-options"
            tone="tint"
          />
          <FAQSection {...c.faq} id="faq" layout="centered" tone="light" />
          <CTABanner {...c.cta} variant="background" backgroundPreset="brand" tone="light" />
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
