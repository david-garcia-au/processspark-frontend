import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { AccentHeading } from "@/components/accent-heading";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Media } from "@/components/media";
import { SiteLink, sectionHref } from "@/components/site-link";
import { isProblemPageId, problem, problemPageIds, product } from "@/lib/catalogue";
import { getDictionary, hasLocale, localePath, locales } from "@/lib/i18n";
import { problemPageCopy, problemPageUi } from "@/lib/i18n/problem-pages";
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
  const copy = problemPageCopy[lang][id];
  return pageMetadata(parent, {
    lang,
    path: `/problems/${id}`,
    title: copy.title,
    description: copy.description,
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
  const solution = product(lang, problem(lang, id).products[0]);
  const path = `/problems/${id}`;
  const contactHref = sectionHref(lang, "problems", "#contact");

  return (
    <>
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
              <span aria-current="page">{copy.title}</span>
            </nav>
            <div className={styles.heroGrid}>
              <div>
                <h1 id="problem-title">{copy.title}</h1>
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

        <section className={styles.start} aria-labelledby="start-title">
          <div className={`${styles.shell} ${styles.startGrid}`}>
            <div>
              <h2 id="start-title">{ui.start}</h2>
              <p>{copy.startingPoint}</p>
            </div>
            <div>
              <h3>{ui.control}</h3>
              <p>{solution.controlText}</p>
            </div>
          </div>
        </section>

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
