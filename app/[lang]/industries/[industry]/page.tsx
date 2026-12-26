import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ManufacturingPage } from "@/components/manufacturing-page";
import { RelatedResourceLinks } from "@/components/resource-articles";
import { Media } from "@/components/media";
import { ProblemCard } from "@/components/problem-card";
import { SiteLink } from "@/components/site-link";
import { IndustryStructuredData } from "@/components/structured-data";
import { Button } from "@/components/ui/button";
import {
  industry as getIndustry,
  industryIds,
  isIndustryId,
  product as getProduct,
  problemsForIndustry,
  productsForIndustry,
} from "@/lib/catalogue";
import { getDictionary, hasLocale, localePath, locales } from "@/lib/i18n";
import { pageMetadata } from "@/lib/page-metadata";
import { demoPath } from "@/lib/catalogue/structure";

export const dynamicParams = false;

function isManufacturingIndustry(id: string): boolean {
  return id === "manufacturing";
}

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    industryIds.map((industry) => ({ lang, industry })),
  );
}

export async function generateMetadata(
  { params }: PageProps<"/[lang]/industries/[industry]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { lang, industry } = await params;
  if (!hasLocale(lang) || !isIndustryId(industry)) notFound();
  const { seo } = getIndustry(lang, industry).copy;
  return pageMetadata(parent, {
    lang,
    path: `/industries/${industry}`,
    ...seo,
  });
}

export default async function IndustryPage({
  params,
}: PageProps<"/[lang]/industries/[industry]">) {
  const { lang, industry: id } = await params;
  if (!hasLocale(lang) || !isIndustryId(id)) notFound();
  const dict = getDictionary(lang);
  const copy = dict.industryPage;
  const industry = getIndustry(lang, id);
  const { featured, more } = problemsForIndustry(lang, id);
  const offered = productsForIndustry(lang, id);
  const name = industry.copy.shortName;
  const solutionsHeading =
    industry.copy.solutionsHeading ??
    copy.productsHeading.replace("{industry}", name);
  const spotlight = getProduct(lang, industry.spotlight);
  return (
    <>
      <IndustryStructuredData lang={lang} dict={dict} id={id} />
      <a className="skip-link" href="#main">
        {dict.common.skipLink}
      </a>
      <Header
        lang={lang}
        copy={dict.header}
        switcherCopy={dict.languageSwitcher}
        brandLabel={dict.common.brandLabel}
        mediaCopy={dict.media}
        page="industries"
        path={`/industries/${id}`}
        hasContact
      />
      {isManufacturingIndustry(id) ? (
        <ManufacturingPage lang={lang} />
      ) : (
      <main id="main" className="sol-page industry-page">
        <section
          className={`home-hero about-hero team-hero${isManufacturingIndustry(id) ? " manufacturing-hero" : ""}`}
          aria-labelledby="industry-title"
        >
          <div className="home-hero-glow" aria-hidden="true" />
          <div className="shell home-hero-inner">
            <nav className="hero-breadcrumb" aria-label={copy.breadcrumbLabel}>
              <SiteLink href={`/${lang}/industries`}>
                {copy.breadcrumbRoot}
              </SiteLink>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{name}</span>
            </nav>
            {isManufacturingIndustry(id) ? (
              <div className="manufacturing-hero-layout">
                <div className="manufacturing-hero-copy">
                  {featured[0]?.statement ? (
                    <p className="hero-lead-problem">
                      {featured[0].statement}
                    </p>
                  ) : null}
                  <h1 id="industry-title">{industry.copy.heroTitle}</h1>
                  <div className="home-hero-side">
                    <p>{industry.copy.heroLead}</p>
                  </div>
                  <div className="home-hero-actions industry-hero-actions">
                    <Button asChild className="pill pill-light">
                      <a href="#contact">
                        {dict.hero.ctaPrimary}{" "}
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </a>
                    </Button>
                    <a
                      className="pill pill-ghost"
                      href={localePath(lang, demoPath)}
                    >
                      {dict.hero.ctaSecondary}
                    </a>
                  </div>
                </div>
                <div className="manufacturing-hero-visual">
                  <Media
                    slot={industry.media}
                    text={dict.media[industry.media]}
                    sizes="(max-width: 850px) 100vw, 50vw"
                    className="manufacturing-hero-media"
                  />
                </div>
              </div>
            ) : (
              <>
                {featured[0]?.statement ? (
                  <p className="hero-lead-problem">
                    {featured[0].statement}
                  </p>
                ) : null}
                <h1 id="industry-title">{industry.copy.heroTitle}</h1>
                <div className="home-hero-side">
                  <p>{industry.copy.heroLead}</p>
                </div>
              </>
            )}
          </div>
        </section>

        {isManufacturingIndustry(id) ? (
          <nav
            className="manufacturing-nav"
            aria-label={dict.industryPage.manufacturingNav.label}
          >
            <div className="shell manufacturing-nav-inner">
              <span className="manufacturing-nav-label">
                {dict.industryPage.manufacturingNav.label}
              </span>
              <a href="#manufacturing-challenges">
                <span aria-hidden="true">01</span>
                {dict.industryPage.manufacturingNav.challenge}
              </a>
              <a href="#manufacturing-workflow">
                <span aria-hidden="true">02</span>
                {dict.industryPage.manufacturingNav.workflow}
              </a>
              <a href="#manufacturing-solutions">
                <span aria-hidden="true">03</span>
                {dict.industryPage.manufacturingNav.solutions}
              </a>
              <a href="#manufacturing-example">
                <span aria-hidden="true">04</span>
                {dict.industryPage.manufacturingNav.example}
              </a>
            </div>
          </nav>
        ) : null}

        <section
          id={isManufacturingIndustry(id) ? "manufacturing-challenges" : undefined}
          className="shell cat-section industry-familiar-section"
          aria-labelledby="familiar-title"
        >
          <div
            className={`cat-split${isManufacturingIndustry(id) ? " manufacturing-intro" : ""}`}
          >
            <div>
              <h2 id="familiar-title" className="cat-heading">
                {copy.familiarHeading}
              </h2>
              {industry.copy.familiarIntro?.length ? (
                <div className="industry-familiar-copy">
                  {industry.copy.familiarIntro.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              ) : null}
            </div>
            {!isManufacturingIndustry(id) ? (
              <Media
                slot={industry.media}
                text={dict.media[industry.media]}
                sizes="(max-width: 850px) 100vw, 420px"
                className="cat-media"
              />
            ) : null}
          </div>
          <div
            className={`problem-grid${isManufacturingIndustry(id) ? " manufacturing-problem-list" : ""}`}
          >
            {featured.map((item) => (
              <div className="problem-slot" key={item.id}>
                <ProblemCard
                  lang={lang}
                  problem={item}
                  copy={dict.problemCard}
                />
              </div>
            ))}
          </div>
        </section>

        {isManufacturingIndustry(id) ? (
          <section className="about-cta manufacturing-cta" aria-labelledby="manufacturing-cta-title">
            <div className="shell manufacturing-cta-inner">
              <div className="about-cta-text">
                <h2 id="manufacturing-cta-title">{copy.startHeading}</h2>
                <p>{copy.startText}</p>
              </div>
              <div className="manufacturing-cta-actions">
                <Button asChild className="pill pill-light">
                  <a href="#contact">
                    {dict.contact.discoveryButton}{" "}
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                </Button>
                <a
                  className="pill pill-ghost"
                  href={localePath(lang, demoPath)}
                >
                  {dict.hero.ctaSecondary}
                </a>
              </div>
            </div>
          </section>
        ) : null}

        <section
          id={isManufacturingIndustry(id) ? "manufacturing-workflow" : undefined}
          className={`shell cat-section${isManufacturingIndustry(id) ? " manufacturing-workflow" : ""}`}
          aria-labelledby="story-title"
        >
          <h2 id="story-title" className="cat-heading">
            {industry.copy.story.heading}
          </h2>
          <ol className="cat-steps">
            {industry.story.map((productId, index) => {
              const step = industry.copy.story.steps[productId]!;
              const item = getProduct(lang, productId);
              return (
                <li key={productId}>
                  <span className="cat-step-number" aria-hidden="true">
                    {index + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <SiteLink className="text-link" href={item.href}>
                    {item.shortName}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </SiteLink>
                </li>
              );
            })}
          </ol>
        </section>

        <section
          id={isManufacturingIndustry(id) ? "manufacturing-solutions" : undefined}
          className="shell cat-section manufacturing-solutions-section"
          aria-labelledby="products-title"
        >
          <h2 id="products-title" className="cat-heading">
            {solutionsHeading}
          </h2>
          <p className="cat-intro">{copy.productsIntro}</p>
          {isManufacturingIndustry(id) ? (
            <ol className="manufacturing-solution-list">
              {offered.map(({ product, example }, index) => (
                <li
                  className={`manufacturing-solution-row${index === 0 ? " is-featured" : ""}`}
                  key={product.id}
                >
                  <span className="manufacturing-solution-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>
                    <SiteLink href={product.href}>{product.shortName}</SiteLink>
                  </h3>
                  <p>{example}</p>
                  <SiteLink className="text-link" href={product.href}>
                    {copy.seeSolution}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </SiteLink>
                </li>
              ))}
            </ol>
          ) : (
            <ul className="cat-rows">
              {offered.map(({ product, example }) => (
                <li key={product.id}>
                  <h3>
                    <SiteLink href={product.href}>{product.shortName}</SiteLink>
                  </h3>
                  <p>{example}</p>
                  <SiteLink className="text-link" href={product.href}>
                    {copy.seeSolution}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </SiteLink>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section
          id={isManufacturingIndustry(id) ? "manufacturing-example" : undefined}
          className={`shell cat-section cat-spotlight${isManufacturingIndustry(id) ? " manufacturing-example" : ""}`}
          aria-labelledby="spotlight-title"
        >
          <h2 id="spotlight-title" className="cat-heading">
            {industry.copy.spotlight.heading}
          </h2>
          <div className="cat-spotlight-body">
            {industry.copy.spotlight.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <SiteLink className="text-link" href={spotlight.href}>
              {spotlight.shortName}
              <ArrowUpRight size={16} aria-hidden="true" />
            </SiteLink>
          </div>
        </section>

        {more.length > 0 ? (
          <section className="shell cat-section" aria-labelledby="more-title">
            <h2 id="more-title" className="cat-heading">
              {copy.moreHeading.replace("{industry}", name)}
            </h2>
            <ul className="cat-more">
              {more.map((item) => (
                <li key={item.id}>
                  <SiteLink href={getProduct(lang, item.products[0]).href}>
                    <span>{item.statement}</span>
                    <small>{getProduct(lang, item.products[0]).shortName}</small>
                  </SiteLink>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {!isManufacturingIndustry(id) ? (
          <section className="shell cat-section" aria-labelledby="start-title">
            <h2 id="start-title" className="cat-heading">
              {copy.startHeading}
            </h2>
            <p className="cat-intro">{copy.startText}</p>
          </section>
        ) : null}

        {id === "equipment-maintenance" ? <RelatedResourceLinks lang={lang} ids={["digital-maintenance-inspections"]}/> : null}
        <ContactSection
          lang={lang}
          contact={dict.contact}
          heading={copy.contactHeading}
          text={copy.contactText}
        />
      </main>
      )}
      <Footer
        lang={lang}
        copy={dict.footer}
        switcherCopy={dict.languageSwitcher}
        brandLabel={dict.common.brandLabel}
        page="industries"
        path={`/industries/${id}`}
      />
    </>
  );
}
