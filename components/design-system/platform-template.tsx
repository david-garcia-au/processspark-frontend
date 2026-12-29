import { DemoShowcase } from "./demo-showcase";
import { demoPlacements } from "./demo-placement";
import { getDictionary, type Locale } from "@/lib/i18n";
import { SiteNavigation, SiteFooter, SiteConsent } from "./site-chrome";
import { DesignTheme, Hero, ContentGrid, FAQSection, CTABanner, ContactSection, ContactPreview, type Theme } from "./sections";
import { localized, platformModules, previewRoute } from "./architecture";
import { homeOverview, marketingContent } from "./marketing-content";
import { homepageContent } from "./homepage-content";

export function PlatformTemplate({ lang = "en", theme = "processspark" }: { lang?: Locale; theme?: Theme }) {
  const es = lang === "es";
  const c = homepageContent(lang);
  const m = marketingContent(lang);
  const dict = getDictionary(lang);
  const modules = platformModules.map(module => ({
    id: "module-" + module.id,
    title: localized(lang, module.name),
    description: localized(lang, module.description!),
    link: module.path ? { href: previewRoute(lang, module.path), label: es ? "Explorar solución" : "Explore solution" } : undefined,
  }));
  return (
    <>
      <div id="top" />
      <SiteConsent lang={lang} />
      <a className="skip-link" href="#main">{dict.common.skipLink}</a>
      <SiteNavigation lang={lang} page="solutions" path="/platform" hasContact />
      <DesignTheme lang={lang} theme={theme}>
        <main id="main">
          <Hero title={es ? "Una plataforma para conectar el trabajo de tu empresa." : "One platform for connected business operations."}
            description={es ? "Configura flujos de trabajo, organiza los registros y utiliza la IA para simplificar las tareas de cada equipo." : "Configure workflows, organise business records and use AI to simplify everyday work across your teams."}
            overview={homeOverview(lang)} actions={[c.hero.actions[0], { ...c.hero.actions[1], href: "#interactive-demos" }]} />
          <ContentGrid id="modules" title={es ? "Explora los módulos de la plataforma." : "Explore the platform modules."}
            description={es ? "Empieza con los procesos que necesitas y amplía su alcance a tu ritmo." : "Start with the processes you need and expand at your own pace."}
            items={modules} columns={2} variant="compact" tone="light" />
          <DemoShowcase lang={lang} ids={demoPlacements.platform} libraryHref={`https://www.processspark.com/${lang}/demos`}
            title={es ? "De un equipo a otro, en una sola plataforma." : "From one team to the next, in one platform."}
            description={es ? "Explora cómo se conectan las tareas de compras, ventas, fabricación y formación." : "Explore connected procurement, sales, manufacturing and training workflows."} />
          <FAQSection title={es ? "Preguntas sobre la plataforma" : "Questions about the platform"}
            items={[
              { question: es ? "¿Tengo que utilizar todos los módulos?" : "Do we need to use every module?", answer: es ? "No. Puedes empezar con un proceso y ampliar el alcance según las necesidades de tu empresa." : "No. Start with one process and expand according to your business needs." },
              { question: es ? "¿Cómo se configura la plataforma?" : "How is the platform configured?", answer: es ? "Puedes configurarla con tu equipo, con nuestro apoyo o mediante una implantación gestionada." : "Choose self-service configuration, guided implementation or a managed implementation." },
              { question: es ? "¿Puede conectarse a nuestro software actual?" : "Can the platform connect to our existing software?", answer: es ? "Evaluamos tus sistemas y sus opciones de integración antes de definir el alcance." : "We assess your systems and available integration options before defining the scope." },
            ]} />
          <CTABanner {...m.statement} actions={[c.hero.actions[0], { ...c.hero.actions[1], href: "#interactive-demos" }]} variant="statement" tone="light" />
          <ContactSection title={c.contact.title} description={c.contact.description} tone="tint">
            <ContactPreview labels={c.contact.labels} />
          </ContactSection>
        </main>
      </DesignTheme>
      <SiteFooter lang={lang} page="solutions" path="/platform" />
    </>
  );
}
