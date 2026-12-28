import {
  Actions,
  DesignTheme,
  type Theme,
  ContentGrid,
  ContactPreview,
  ContactSection,
  CTABanner,
  FAQSection,
  FeatureShowcase,
  Hero,
  ProcessSteps,
  TabbedShowcase,
  TrustEvidence,
  VisualCards,
} from "./sections";
import { copy, visuals, type Lang } from "./examples";
import { homeOverview } from "./marketing-content";
import { illustration } from "./illustration-content";
import { SiteNavigation, SiteFooter, SiteConsent } from "./site-chrome";

/** Composition previews. Not registered as public routes or wired to lead APIs. */
export function HomepageTemplate({
  lang = "en",
  theme = "processspark",
}: {
  lang?: Lang;
  theme?: Theme;
}) {
  const c = copy(lang);
  return (
    <>
      <SiteConsent lang={lang} />
      <SiteNavigation lang={lang} />
      <DesignTheme theme={theme} lang={lang}>
        <main id="top">
          <Hero
            title={c.homeTitle}
            accent={c.homeAccent}
            description={c.homeDescription}
            actions={c.actions}
            overview={homeOverview(lang)}
            tone="light"
          />
          <ContentGrid
            id="solutions"
            title={c.useCaseTitle}
            items={c.useCases}
            columns={4}
          />
          <ContentGrid
            id="implementation"
            title={c.implementationTitle}
            items={c.implementation}
            tone="light"
          />
          <TabbedShowcase
            id="demo"
            title={c.tabsTitle}
            tabs={c.tabs}
            tone="tint"
          />
          <ContentGrid
            id="services"
            title={c.pillarsTitle}
            items={c.pillars}
            columns={3}
            tone="light"
          />
          <VisualCards
            id="industries"
            title={c.industryTitle}
            items={c.industries}
            columns={2}
          />
          <TrustEvidence title={c.trustTitle} items={c.trust} />
          <ContentGrid
            id="resources"
            title={
              lang === "es"
                ? "Recursos para tu empresa"
                : "Practical resources for your business"
            }
            items={[
              {
                title:
                  lang === "es" ? "Guías y artículos" : "Articles and guides",
                description:
                  lang === "es"
                    ? "Ideas para mejorar tus procesos."
                    : "Ideas to help you simplify everyday work.",
              },
              {
                title:
                  lang === "es" ? "Demostraciones" : "Product demonstrations",
                description:
                  lang === "es"
                    ? "Descubre ejemplos reales de automatización."
                    : "See practical automation workflows in action.",
                link: {
                  label:
                    lang === "es" ? "Ver demostraciones" : "See it in action",
                  href: "#demo",
                },
              },
              {
                title: lang === "es" ? "Recursos descargables" : "Downloads",
                description:
                  lang === "es"
                    ? "Información para explorar nuestras soluciones."
                    : "Explore more information about ProcessSpark solutions.",
              },
            ]}
            tone="light"
          />
          <CTABanner
            title={c.ctaTitle}
            accent={c.ctaAccent}
            description={c.ctaDescription}
            actions={c.actions}
          />
          <ContactSection
            title={c.contactTitle}
            description={c.contactDescription}
          >
            <ContactPreview labels={c.contactLabels} />
          </ContactSection>
        </main>
      </DesignTheme>
      <SiteFooter lang={lang} />
    </>
  );
}
export function SolutionTemplate({
  lang = "en",
  theme = "processspark",
}: {
  lang?: Lang;
  theme?: Theme;
}) {
  const c = copy(lang);
  return (
    <>
      <SiteConsent lang={lang} />
      <SiteNavigation
        lang={lang}
        page="solutions"
        path="/solutions/invoice-bookkeeping"
        hasContact
      />
      <DesignTheme theme={theme} lang={lang}>
        <main id="top">
          <Hero
            title={c.invoiceTitle}
            description={c.invoiceDescription}
            actions={c.actions}
            illustration={illustration("invoice", lang)}
            tone="light"
            variant="contained"
          />
          <ContentGrid
            title={
              lang === "es"
                ? "¿Qué podemos simplificar?"
                : "Stop checking every invoice by hand."
            }
            items={c.useCases.slice(1, 3)}
            columns={2}
          />
          <FeatureShowcase
            id="demo"
            title={
              lang === "es"
                ? "Revisa las incidencias, no cada número."
                : "Review the exceptions, not every number."
            }
            description={c.invoiceDescription}
            image={visuals.invoice}
            bullets={c.invoiceBullets}
            actions={[c.actions[0]]}
          />
          <ContentGrid
            id="solutions"
            title={
              lang === "es"
                ? "Controla cada factura"
                : "Everything you need to control invoice processing."
            }
            items={c.invoiceCapabilities}
          />
          <ProcessSteps title={c.stepsTitle} items={c.steps} />
          <ContentGrid
            id="implementation"
            title={c.implementationTitle}
            items={c.implementation}
            tone="tint"
          />
          <TrustEvidence title={c.trustTitle} items={c.trust} />
          <FAQSection title={c.faqTitle} items={c.faq} />
          <CTABanner
            title={c.ctaTitle}
            description={c.ctaDescription}
            actions={c.actions}
          />
          <ContactSection
            title={c.contactTitle}
            description={c.contactDescription}
          >
            <ContactPreview labels={c.contactLabels} />
          </ContactSection>
        </main>
      </DesignTheme>
      <SiteFooter
        lang={lang}
        page="solutions"
        path="/solutions/invoice-bookkeeping"
      />
    </>
  );
}
export function FoundationPreview({ lang = "en" }: { lang?: Lang }) {
  const c = copy(lang);
  const es = lang === "es";
  return (
    <div className="psds-section">
      <div className="psds-shell psds-type-specimens">
        <div className="psds-type-specimen">
          <p className="psds-small-label">H1 · 36–56 px · 650</p>
          <h1>{es ? "Título de página" : "Page heading"}</h1>
        </div>
        <div className="psds-type-specimen">
          <p className="psds-small-label">H2 · 28–40 px · 650</p>
          <h2>{es ? "Título de sección" : "Section heading"}</h2>
        </div>
        <div className="psds-type-specimen">
          <p className="psds-small-label">{es ? "Título destacado" : "Featured tab title"} · 24–32 px · 650</p>
          <h3 className="psds-feature-title">{es ? "Mejora tus procesos" : "Improve your processes"}</h3>
        </div>
        <div className="psds-type-specimen">
          <p className="psds-small-label">H3 · 20–22 px · 650</p>
          <h3>{es ? "Título de tarjeta" : "Card heading"}</h3>
        </div>
        <div className="psds-type-specimen">
          <p className="psds-small-label">{es ? "Subtítulo" : "Subheading"} · 16–18 px · 400</p>
          <p className="psds-subheading">{c.useCaseDescription}</p>
        </div>
        <div className="psds-type-specimen">
          <p className="psds-small-label">{es ? "Texto" : "Body"} · 16 px · 400</p>
          <p>{c.homeDescription}</p>
        </div>
        <div className="psds-type-specimen">
          <p className="psds-small-label">{es ? "Etiqueta pequeña" : "Small label"} · 14 px · 650</p>
          <p className="psds-small-label">{c.contactLabels.email}</p>
        </div>
        <div>
          <p className="psds-small-label">CTA · 15 px · 650</p>
          <Actions actions={c.actions} />
        </div>
        <div className="psds-type-dark" data-tone="dark">
          <h2>{c.ctaTitle}</h2>
          <p className="psds-subheading">{c.ctaDescription}</p>
          <Actions actions={c.actions} dark />
        </div>
      </div>
    </div>
  );
}
