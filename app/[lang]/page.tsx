import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { HomeScrollMotion } from "@/components/home-scroll-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { TrustPanel } from "@/components/trust-panel";
import { ApproachJourney } from "@/components/approach-journey";
import { ProcessBrief } from "@/components/process-brief";
import { StructuredData } from "@/components/structured-data";
import {
  RedesignedHero,
  RedesignedProblems,
  RedesignedTeams,
  CustomerOrderStory,
  RedesignedIndustries,
} from "@/components/home-redesign";
import { getDictionary, hasLocale, localePath, locales } from "@/lib/i18n";
import { demoPath } from "@/lib/catalogue/structure";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { hero, contact, homePage } = dict;
  const english = lang === "en";
  const copy = homePage.redesign;
  return (
    <>
      <StructuredData lang={lang} dict={dict} />
      <a className="skip-link" href="#main">
        {dict.common.skipLink}
      </a>
      <Header
        lang={lang}
        copy={dict.header}
        switcherCopy={dict.languageSwitcher}
        brandLabel={dict.common.brandLabel}
        mediaCopy={dict.media}
      />
      <main id="main" className="home home-redesign">
        <HomeScrollMotion />
        <RedesignedHero lang={lang} hero={hero} copy={copy} />
        <RedesignedProblems
          lang={lang}
          heading={homePage.selector.heading}
          copy={copy}
        />
        <section
          className="home-statement shell"
          aria-labelledby="statement-title"
        >
          <h2 id="statement-title">
            <span className="statement-line">
              {homePage.statement.title.line1}
            </span>{" "}
            <span className="statement-line spark-text">
              {homePage.statement.title.line2}
            </span>
          </h2>
          <p>{homePage.statement.text}</p>
          <div className="home-statement-actions">
            <a className="pill button-primary" href="#contact">
              {homePage.statement.cta}{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="pill pill-outline" href={localePath(lang, demoPath)}>
              {hero.ctaSecondary}
            </a>
          </div>
        </section>
        <RedesignedTeams
          lang={lang}
          heading={homePage.teamsHeading}
          copy={copy}
        />
        <CustomerOrderStory lang={lang} copy={copy} />
        <div className="home-assure">
          <section className="about-cta" aria-labelledby="assure-cta-title">
            <div className="shell about-cta-inner">
              <div className="about-cta-text">
                <h2 id="assure-cta-title">{homePage.assureCta.heading}</h2>
                <p>{homePage.assureCta.text}</p>
              </div>
              <div className="about-cta-actions">
                <a className="pill pill-light" href="#contact">
                  {contact.discoveryButton}{" "}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
                <a
                  className="pill pill-ghost"
                  href={localePath(lang, demoPath)}
                >
                  {hero.ctaSecondary}
                </a>
              </div>
            </div>
          </section>
          <TrustPanel lang={lang} />
        </div>
        <RedesignedIndustries lang={lang} copy={copy} />
        <ApproachJourney copy={homePage.how} />
        <section
          id="contact"
          className="home-contact"
          aria-labelledby="contact-title"
        >
          <div className="shell home-contact-panel">
            <div className="home-contact-copy">
              <h2 id="contact-title">{dict.header.cta}.</h2>
              <p>
                {english
                  ? "Where is repeated work costing you time, margin or opportunities? Bring us one example. We’ll explore what could improve and how to measure the difference."
                  : "¿Dónde te está costando tiempo, margen u oportunidades el trabajo repetido? Tráenos un ejemplo. Veremos qué se podría mejorar y cómo medir la diferencia."}
              </p>
            </div>
            <ProcessBrief lang={lang} copy={contact.form} email={site.email} />
          </div>
        </section>
      </main>
      <Footer
        lang={lang}
        copy={dict.footer}
        switcherCopy={dict.languageSwitcher}
        brandLabel={dict.common.brandLabel}
      />
    </>
  );
}
