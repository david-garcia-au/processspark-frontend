import type { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { RelatedResourceLinks } from "@/components/resource-articles";
import { SiteLink } from "@/components/site-link";
import { NcrDemo } from "@/components/ncr-demo";
import { ncrDemo } from "@/lib/ncr-demo";
import { crmDemoUi } from "@/lib/crm-demo";
import { getDictionary, hasLocale, localePath, locales } from "@/lib/i18n";
import { pageMetadata } from "@/lib/page-metadata";
import { qualityCopy, qualityPath } from "@/lib/i18n/quality-management";
import { QualityStructuredData } from "@/components/structured-data";
import styles from "../../problems/[problem]/problem-page.module.css";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
export async function generateMetadata({ params }: PageProps<"/[lang]/solutions/quality-management">, parent: ResolvingMetadata): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return pageMetadata(parent, { lang, path: qualityPath, title: qualityCopy[lang].title, description: qualityCopy[lang].description });
}
export default async function QualityPage({ params }: PageProps<"/[lang]/solutions/quality-management">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const copy = qualityCopy[lang];
  const en = lang === "en";
  return <>
    <QualityStructuredData lang={lang} />
    <a className="skip-link" href="#main">{dict.common.skipLink}</a>
    <Header lang={lang} copy={dict.header} switcherCopy={dict.languageSwitcher} brandLabel={dict.common.brandLabel} mediaCopy={dict.media} page="solutions" path={qualityPath} />
    <main id="main" className={styles.page}>
      <section className={styles.hero} aria-labelledby="quality-title">
        <div className={styles.shell}>
          <nav className={styles.breadcrumb} aria-label={en ? "Breadcrumb" : "Ruta de navegación"}><SiteLink href={localePath(lang, "/solutions")}>{en ? "Solutions" : "Soluciones"}</SiteLink><span aria-hidden="true">/</span><span aria-current="page">{copy.title}</span></nav>
          <div className={styles.heroGrid}>
            <div><h1 id="quality-title">{copy.heading}</h1><p className={styles.heroLead}>{copy.intro}</p>
              <div className={styles.actions}><SiteLink className={styles.primary} href={`${localePath(lang)}#contact`}>{dict.contact.discoveryButton}<ArrowUpRight size={17} aria-hidden="true" /></SiteLink><a className={styles.secondary} href="#demo">{en ? "See it in action" : "Ver la demo"}</a></div>
            </div>
            <figure className={styles.evidence}><Image src="/images/homepage-redesign/non-conformance.jpg" alt={copy.exampleAlt} width={833} height={775} sizes="(max-width: 840px) 100vw, 50vw" priority /></figure>
          </div>
        </div>
      </section>
      <section className={styles.diagnostic} aria-labelledby="workflow-title"><div className={styles.shell}>
        <h2 id="workflow-title">{copy.diagnostic}</h2>
        <div className={styles.diagnosticGrid}>{copy.stages.map(([heading,text]) => <article className={styles.diagnosticCard} key={heading}><h3>{heading}</h3><p>{text}</p></article>)}</div>
      </div></section>
      <section className={styles.example} aria-labelledby="example-title"><div className={styles.shell}><div className={styles.exampleText}><h2 id="example-title">{copy.exampleHeading}</h2><p>{copy.example}</p></div></div></section>
      <section className="demo-section" id="demo" aria-labelledby="demo-title"><div className="shell"><div className="demo-head"><h2 id="demo-title">{copy.demoHeading}</h2></div><NcrDemo demo={ncrDemo[lang]} ui={crmDemoUi[lang]} /></div></section>
      <section className={styles.start} aria-labelledby="control-title"><div className={styles.shell}><h2 id="control-title">{copy.controlHeading}</h2><p>{copy.control}</p></div></section>
      <section className={styles.faq} aria-labelledby="faq-title"><div className={styles.shell}><h2 id="faq-title">{en ? "Frequently asked questions" : "Preguntas frecuentes"}</h2><div className={styles.faqList}>{copy.faq.map(({question,answer}) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
      <nav className={styles.related} aria-labelledby="related-title"><div className={styles.shell}><h2 id="related-title">{copy.linksHeading}</h2><ul>{["/industries/manufacturing","/problems/forms-not-filled","/solutions/digitise-paperwork"].map((path,i) => <li key={path}><SiteLink href={localePath(lang,path)}>{copy.links[i]}<ArrowUpRight size={16} aria-hidden="true" /></SiteLink></li>)}</ul></div></nav>
      <RelatedResourceLinks lang={lang} ids={["digitise-non-conformance-management","digital-production-traceability"]}/>
      <section className={styles.cta} aria-labelledby="contact-title"><div className={styles.shell}><h2 id="contact-title">{copy.cta}</h2><p>{copy.ctaText}</p><SiteLink className={styles.primary} href={`${localePath(lang)}#contact`}>{dict.contact.discoveryButton}<ArrowUpRight size={17} aria-hidden="true" /></SiteLink></div></section>
    </main>
    <Footer lang={lang} copy={dict.footer} switcherCopy={dict.languageSwitcher} brandLabel={dict.common.brandLabel} page="solutions" path={qualityPath} />
  </>;
}
