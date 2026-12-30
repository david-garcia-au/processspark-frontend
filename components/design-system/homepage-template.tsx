import { getDictionary } from "@/lib/i18n";
import {
  DesignTheme,
  Hero,
  TabbedShowcase,
  VisualCards,
  FAQSection,
  CTABanner,
  ContactSection,
  type Theme,
} from "./sections";
import { siteRoute } from "./architecture";
import { ContactForm } from "./page-frame";
import { SiteNavigation, SiteFooter, SiteConsent } from "./site-chrome";
import { homepageContent } from "./homepage-content";
import { ExceptionField, LeadScale, SolutionIndex } from "./homepage-visuals";
import { DemoShowcase } from "./demo-showcase";
import { demoPlacements } from "./demo-placement";
import type { Lang } from "./examples";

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
      <SiteConsent lang={lang} />
      <a className="skip-link" href="#main">
        {dict.common.skipLink}
      </a>
      <SiteNavigation lang={lang} hasContact />
      <DesignTheme theme={theme} lang={lang}>
        <main id="main" className="psds-homepage">
          <Hero {...c.hero} variant="wide" tone="dark" />
          <ExceptionField {...c.exceptions} lang={lang} />
          <TabbedShowcase
            {...c.showcase}
            id="teams"
            variant="pill"
            visualBackground="varied"
            tone="tint"
          />
          <CTABanner {...c.statement} variant="statement" tone="light" />
          <DemoShowcase lang={lang} ids={demoPlacements.homepage} libraryHref={siteRoute(lang, "/demos")} />
          <SolutionIndex {...c.solutions} id="problems" />
          <VisualCards
            {...c.industries}
            id="industries"
            columns={3}
            variant="image-first"
            tone="tint"
          />
          <LeadScale {...c.implementation} id="approach" />
          <FAQSection {...c.faq} id="faq" layout="centered" tone="tint" />
          <ContactSection {...c.start} tone="dark">
            <ContactForm lang={lang} />
          </ContactSection>
        </main>
      </DesignTheme>
      <SiteFooter lang={lang} />
    </>
  );
}
