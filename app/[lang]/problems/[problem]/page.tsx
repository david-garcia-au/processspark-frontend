import type { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { AccentHeading } from "@/components/accent-heading";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Media } from "@/components/media";
import { SiteLink, sectionHref } from "@/components/site-link";
import { industries, isProblemPageId, problem, problemPageIds, product } from "@/lib/catalogue";
import { getDictionary, hasLocale, localePath, locales } from "@/lib/i18n";
import { problemPageCopy, problemPageUi } from "@/lib/i18n/problem-pages";
import { problemGuides } from "@/lib/i18n/problem-guides";
import { ProblemStructuredData } from "@/components/structured-data";
import { pageMetadata } from "@/lib/page-metadata";
import styles from "./problem-page.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => problemPageIds.map((problem) => ({ lang, problem })));
}

export async function generateMetadata(
  { params }: PageProps<"/[lang]/problems/[problem]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { lang, problem: id } = await params;
  if (!hasLocale(lang) || !isProblemPageId(id)) notFound();
  const guide = problemGuides[lang][id];
  return pageMetadata(parent, {
    lang,
    path: `/problems/${id}`,
    title: guide.seoTitle,
    description: guide.description,
  });
}

export default async function ProblemPage({
  params,
}: PageProps<"/[lang]/problems/[problem]">) {
  const { lang, problem: id } = await params;
  if (!hasLocale(lang) || !isProblemPageId(id)) notFound();
  const dict = getDictionary(lang);
  const copy = problemPageCopy[lang][id];
  const ui = problemPageUi[lang];
  const guide = problemGuides[lang][id];
  const english = lang === "en";
  const relevantIndustries = industries(lang).filter((item) => problem(lang, id).industries.includes(item.id));
  const demoHref = ["forms-not-filled", "invoice-mismatch", "slow-quotes", "spreadsheet-few-people", "know-how-in-heads"].includes(id);
  const solution = product(lang, problem(lang, id).products[0]);
  const path = `/problems/${id}`;
  const contactHref = sectionHref(lang, "problems", "#contact");

  return (
    <>
      <ProblemStructuredData lang={lang} id={id} />
      <a className="skip-link" href="#main">{dict.common.skipLink}</a>
      <Header
        lang={lang}
        copy={dict.header}
        switcherCopy={dict.languageSwitcher}
        brandLabel={dict.common.brandLabel}
        mediaCopy={dict.media}
        page="problems"
        path={path}
      />
      <main id="main" className={styles.page}>
        <section className={styles.hero} aria-labelledby="problem-title">
          <div className={styles.shell}>
            <nav className={styles.breadcrumb} aria-label={ui.breadcrumb}>
              <SiteLink href={localePath(lang, "/problems")}>{ui.breadcrumb}</SiteLink>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{guide.seoTitle}</span>
            </nav>
            <div className={styles.heroGrid}>
              <div>
                <h1 id="problem-title">{guide.heading}</h1>
                <p className={styles.heroLead}>{copy.introduction}</p>
                <div className={styles.actions}>
                  <SiteLink className={styles.primary} href={contactHref}>
                    {ui.contact}<ArrowUpRight size={17} aria-hidden="true" />
                  </SiteLink>
                  <a className={styles.secondary} href="#approach">
                    {ui.how}<ArrowDown size={17} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <Media
                slot={solution.media}
                text={dict.media[solution.media]}
                className={styles.heroMedia}
                sizes="(max-width: 840px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>

        <section className={styles.diagnostic} aria-labelledby="diagnostic-title">
          <div className={styles.shell}>
            <h2 id="diagnostic-title">{guide.diagnosticHeading}</h2>
            <div className={styles.diagnosticGrid}>
              {guide.diagnostic.map(([label, explanation, consequence]) => (
                <article key={label} className={styles.diagnosticCard}>
                  <h3>{label}</h3>
                  <p>{explanation}</p>
                  <p className={styles.consequence}>{consequence}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.story} id="approach" aria-labelledby="approach-title">
          <div className={`${styles.shell} ${styles.storyGrid}`}>
            <div>
              <h2 id="approach-title">
                <AccentHeading text={copy.outcome} accent={copy.outcomeAccent} />
              </h2>
              <p>{copy.description}</p>
              <SiteLink className={styles.inlineLink} href={solution.href}>
                {ui.solution}: {solution.shortName}<ArrowUpRight size={17} aria-hidden="true" />
              </SiteLink>
            </div>
            <div>
              <h3>{ui.how}</h3>
              <ol className={styles.steps}>
                {copy.steps.map((step) => (
                  <li key={step}><Check size={19} aria-hidden="true" />{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className={styles.example} aria-labelledby="example-title">
          <div className={styles.shell}>
            <div className={guide.visual ? styles.storyGrid : styles.exampleText}>
              <div>
                <h2 id="example-title">{guide.exampleHeading}</h2>
                <p>{guide.example}</p>
                {demoHref ? (
                  <SiteLink className={styles.inlineLink} href={`${solution.href}#demo`}>
                    {id === "forms-not-filled" ? (english ? "Try the non-conformance demo" : "Prueba la demo de no conformidades") : (english ? "Try the interactive demo" : "Prueba la demo interactiva")}<ArrowUpRight size={17} aria-hidden="true" />
                  </SiteLink>
                ) : (
                  <SiteLink className={styles.inlineLink} href={solution.href}>
                    {ui.solution}: {solution.shortName}<ArrowUpRight size={17} aria-hidden="true" />
                  </SiteLink>
                )}
              </div>
              {guide.visual ? (
                <figure className={styles.evidence}>
                  <Image src={`/images/homepage-redesign/${guide.visual.file}`} alt={guide.visual.alt} width={guide.visual.file === "invoice-check.jpg" ? 795 : guide.visual.file === "supplier-documents.jpg" ? 998 : 1228} height={guide.visual.file === "invoice-check.jpg" ? 172 : guide.visual.file === "supplier-documents.jpg" ? 414 : 277} sizes="(max-width: 840px) 100vw, 50vw" />
                  <figcaption>{guide.evidence}</figcaption>
                </figure>
              ) : <p className={styles.evidenceNote}>{guide.evidence}</p>}
            </div>
          </div>
        </section>

        <section className={styles.start} aria-labelledby="start-title">
          <div className={`${styles.shell} ${styles.startGrid}`}>
            <div>
              <h2 id="start-title">{ui.start}</h2>
              <p>{copy.startingPoint}</p>
              <h3 className={styles.measureHeading}>{english ? "How to measure the improvement" : "Cómo medir la mejora"}</h3>
              <p>{guide.measure}</p>
            </div>
            <div>
              <h3>{ui.control}</h3>
              <p>{solution.controlText}</p>
            </div>
          </div>
        </section>

        <section className={styles.faq} aria-labelledby="faq-title">
          <div className={styles.shell}>
            <h2 id="faq-title">{english ? "Frequently asked questions" : "Preguntas frecuentes"}</h2>
            <div className={styles.faqList}>
              {guide.questions.map(({ question, answer }) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <nav className={styles.related} aria-labelledby="related-title">
          <div className={styles.shell}>
            <h2 id="related-title">{english ? "Where this problem comes up" : "Dónde aparece este problema"}</h2>
            <ul>
              {relevantIndustries.map((item) => (
                <li key={item.id}><SiteLink href={item.href}>{item.copy.name}<ArrowUpRight size={16} aria-hidden="true" /></SiteLink></li>
              ))}
              {id === "forms-not-filled" ? <li><SiteLink href={localePath(lang, "/solutions/quality-management")}>{english ? "Quality and non-conformance management" : "Gestión de calidad y no conformidades"}<ArrowUpRight size={16} aria-hidden="true" /></SiteLink></li> : null}
            </ul>
          </div>
        </nav>

        <section className={styles.cta} aria-labelledby="contact-title">
          <div className={styles.shell}>
            <h2 id="contact-title">{ui.contactTitle}</h2>
            <p>{ui.contactText}</p>
            <div className={styles.actions}>
              <SiteLink className={styles.primary} href={contactHref}>
                {ui.contact}<ArrowUpRight size={17} aria-hidden="true" />
              </SiteLink>
              <SiteLink className={styles.secondary} href={localePath(lang, "/problems")}>
                {ui.allProblems}<ArrowUpRight size={17} aria-hidden="true" />
              </SiteLink>
            </div>
          </div>
        </section>
      </main>
      <Footer
        lang={lang}
        copy={dict.footer}
        switcherCopy={dict.languageSwitcher}
        brandLabel={dict.common.brandLabel}
        page="problems"
        path={path}
      />
    </>
  );
}
