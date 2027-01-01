import { isSpanish } from "@/lib/i18n/config";
import { ArrowRight, Check, Download } from "lucide-react";
import { getDictionary, isUS } from "@/lib/i18n";
import { article, articles, publicationDate, type ArticleId } from "@/lib/resources/articles";
import { pageSeo } from "@/lib/seo-pages";
import { translator } from "../solution-pages/kit";
import { localized, resourceEntries, siteRoute } from "../architecture";
import { DemoShowcase } from "../demo-showcase";
import { demosFor } from "../demo-placement";
import { PageFrame } from "../page-frame";
import { Hero } from "../sections";
import { scene, StoryScene } from "../story-scene";
import { articleOpening } from "./article-copy";
import { heroActions, PageSection, Statement, type PageProps } from "./shared";
import type { Locale } from "@/lib/i18n";

function GuideList({ lang, ids }: { lang: Locale; ids: readonly ArticleId[] }) {
  const t = translator(lang);
  return (
    <ul className="pg-guides">
      {ids.map((id) => {
        const item = article(lang, id);
        const seo = pageSeo(lang, `/resources/articles/${id}`);
        return (
          <li key={id}>
            <a href={siteRoute(lang, item.path)}>
              <h3>{seo.title}</h3>
              <p>{seo.description}</p>
              <span>{item.minutes} {t("min read", "min de lectura")}<ArrowRight size={18} aria-hidden="true" /></span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

const close = (lang: Locale) => {
  const t = translator(lang);
  return <Statement lang={lang} title={t("Read enough?", "¿Ya has leído bastante?")} accent={t("Show us the real thing.", "Enséñanos el caso real.")} />;
};

export function ResourcesHub({ lang = "en", theme }: PageProps) {
  const t = translator(lang);
  return (
    <PageFrame lang={lang} theme={theme} page="resources" path="/resources">
      <Hero variant="wide" tone="dark"
        title={t("Work it out before you spend anything.", "Acláralo antes de gastar nada.")}
        description={t("Free process automation guides, worked examples and demos you can try yourself. No forms to fill in and nobody will call you.", "Guías gratuitas de automatización de procesos, ejemplos y demos que puedes probar. Sin formularios y sin que nadie te llame.")}
        actions={heroActions(lang, { label: t("Choose where to start", "Elige por dónde empezar"), href: "#library" })}
        visual={<StoryScene large story={scene(
          [t("You", "Tú"), t("Sunday evening", "domingo por la noche"), "document"],
          [t("Twenty minutes later", "Veinte minutos después"),
            [t("One demo", "Una demo"), t("Tried", "Probada"), "success"],
            [t("One guide", "Una guía"), t("Read", "Leída"), "success"],
            [t("Sales calls", "Llamadas comerciales"), "0", "success"]],
          [t("You know what to ask on Monday", "Sabes qué preguntar el lunes"), t("Even if you never ask us.", "Aunque no nos lo preguntes a nosotros."), "success"],
          "matt", t("*Could we* do that *ourselves*?", "*¿Podríamos* hacerlo *nosotros*?"))} />} />
      <PageSection id="library" title={t("Four places to look.", "Cuatro sitios donde mirar.")}>
        <ul className="pg-library">
          {resourceEntries.map((entry) => (
            <li key={entry.id}><a href={siteRoute(lang, entry.path!)}><strong>{localized(lang, entry.name)}</strong><span>{localized(lang, entry.description!)}</span><ArrowRight size={24} aria-hidden="true" /></a></li>
          ))}
        </ul>
      </PageSection>
      <PageSection tone="tint" title={t("Three good ones to begin with.", "Tres buenas para empezar.")}>
        <GuideList lang={lang} ids={["ai-business-process-automation-guide", "automate-rfqs", "iso-9001-2026-changes"]} />
      </PageSection>
      {close(lang)}
    </PageFrame>
  );
}

export function ArticlesPage({ lang = "en", theme }: PageProps) {
  const t = translator(lang);
  return (
    <PageFrame lang={lang} theme={theme} page="resources" path="/resources/articles">
      <Hero variant="compact" tone="dark" title={t("How to stop doing it by hand.", "Cómo dejar de hacerlo a mano.")} description={pageSeo(lang, "/resources/articles").description} />
      <PageSection title={t("Eight guides. Read the one you need.", "Ocho guías. Lee la que necesites.")}>
        <GuideList lang={lang} ids={articles(lang).map((item) => item.id)} />
      </PageSection>
      {close(lang)}
    </PageFrame>
  );
}

export function ArticlePage({ lang = "en", theme, id }: PageProps & { id: ArticleId }) {
  const t = translator(lang);
  const item = article(lang, id);
  const path = `/resources/articles/${id}` as const;
  const { lead, story } = articleOpening(lang)[id];
  const published = publicationDate(id);
  const date = new Date(published + "T00:00:00Z").toLocaleDateString(lang === "pt-br" ? "pt-BR" : isSpanish(lang) ? "es-ES" : isUS(lang) ? "en-US" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <PageFrame lang={lang} theme={theme} page="resources" path={path}>
      <Hero variant="wide" tone="dark" title={pageSeo(lang, path).title} description={lead} visual={<StoryScene large story={story} />} />
      <article className="psds-section" data-tone="light">
        <div className="psds-shell pg-article">
          <aside>
            <nav aria-label={t("In this guide", "En esta guía")}>
              <h2>{t("In this guide", "En esta guía")}</h2>
              <ol>
                {item.sections.map((section, i) => <li key={section.heading}><a href={`#section-${i + 1}`}>{section.heading.replace(/^\d+\. /, "")}</a></li>)}
                <li><a href="#checklist">{t("Checklist", "Lista de comprobación")}</a></li>
              </ol>
            </nav>
            <p>{t("ProcessSpark team", "Equipo de ProcessSpark")}<br /><time dateTime={published}>{date}</time>, {item.minutes} {t("min read", "min de lectura")}</p>
          </aside>
          <div className="pg-prose">
            <p>{item.intro}</p>
            <p className="pg-takeaway"><strong>{t("The short version", "En pocas palabras")}</strong>{item.takeaway}</p>
            {item.sections.map((section, i) => (
              <section id={`section-${i + 1}`} key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((text) => <p key={text}>{text}</p>)}
                {!!section.points?.length && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}
              </section>
            ))}
            <section id="checklist" className="pg-checklist">
              <h2>{t("Before you start", "Antes de empezar")}</h2>
              <ul>{item.checklist.map((point) => <li key={point}><Check size={20} aria-hidden="true" /><span>{point}</span></li>)}</ul>
            </section>
            {!!item.sources?.length && (
              <section id="sources">
                <h2>{t("Sources", "Fuentes")}</h2>
                <ul>{item.sources.map((source) => <li key={source.url}><a href={source.url}>{source.label}</a></li>)}</ul>
              </section>
            )}
            <p><a className="psds-text-link" href={siteRoute(lang, item.solution)}>{item.solutionLabel}<ArrowRight size={16} aria-hidden="true" /></a></p>
          </div>
        </div>
      </article>
      <DemoShowcase lang={lang} ids={demosFor(path)} id="demo" libraryHref={siteRoute(lang, "/demos")} title={t("Now try it.", "Ahora pruébalo.")} description={t("A scripted example with a made-up company. Press run and follow it to the end.", "Un ejemplo guiado con una empresa inventada. Pulsa y síguelo hasta el final.")} />
      <PageSection title={t("Read next.", "Sigue leyendo.")}><GuideList lang={lang} ids={item.related} /></PageSection>
      <Statement lang={lang} title={t("Got one of these on your desk?", "¿Tienes uno de estos en la mesa?")} accent={t("Bring it to the call.", "Tráelo a la llamada.")} />
    </PageFrame>
  );
}

export function DownloadsPage({ lang = "en", theme }: PageProps) {
  const t = translator(lang);
  const { guides } = getDictionary(lang).resourcesPage;
  return (
    <PageFrame lang={lang} theme={theme} page="resources" path="/resources/downloads">
      <Hero variant="compact" tone="dark" title={t("Two pages each. Print them if you like.", "Dos páginas cada una. Imprímelas si quieres.")} description={pageSeo(lang, "/resources/downloads").description} />
      <PageSection title={t("Five short guides.", "Cinco guías breves.")}>
        <ul className="pg-downloads">
          {guides.map((guide) => (
            <li key={guide.file}>
              <h3>{guide.overviewTitle}</h3>
              <div>
                <p>{guide.description}</p>
                <details><summary>{t("What’s inside", "Qué contiene")}</summary><p>{guide.overview}</p></details>
              </div>
              <a className="psds-button" href={`/guides/${guide.file}`} download={guide.file.split("/").pop()} aria-label={`${t("Download", "Descargar")}: ${guide.title} (PDF)`}>{t("Download PDF", "Descargar PDF")}<Download size={17} aria-hidden="true" /></a>
            </li>
          ))}
        </ul>
      </PageSection>
      {close(lang)}
    </PageFrame>
  );
}
