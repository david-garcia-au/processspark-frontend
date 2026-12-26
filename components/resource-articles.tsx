import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CirclePlay,
  FileDown,
} from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SiteLink } from "@/components/site-link";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { article, articles, type ArticleId } from "@/lib/resources/articles";
import { resourceCopy } from "@/lib/resources/copy";
import type { ReactNode } from "react";

type Article = ReturnType<typeof article>;

export function ResourceLayout({
  lang,
  path,
  children,
}: {
  lang: Locale;
  path: string;
  children: ReactNode;
}) {
  const dict = getDictionary(lang);
  return (
    <>
      <a className="skip-link" href="#main">
        {dict.common.skipLink}
      </a>
      <Header
        lang={lang}
        copy={dict.header}
        switcherCopy={dict.languageSwitcher}
        brandLabel={dict.common.brandLabel}
        mediaCopy={dict.media}
        page="resources"
        path={path}
      />
      <main id="main" className="resource-editorial">
        {children}
      </main>
      <Footer
        lang={lang}
        copy={dict.footer}
        switcherCopy={dict.languageSwitcher}
        brandLabel={dict.common.brandLabel}
        page="resources"
        path={path}
      />
    </>
  );
}

export function ResourceBreadcrumb({
  lang,
  items = [],
}: {
  lang: Locale;
  items?: { label: string; path?: string }[];
}) {
  return (
    <nav
      className="resource-breadcrumb"
      aria-label={lang === "en" ? "Breadcrumb" : "Ruta de navegación"}
    >
      <SiteLink href={localePath(lang, "/resources")}>
        {resourceCopy[lang].title}
      </SiteLink>
      {items.map(({ label, path }) => (
        <span key={label}>
          <span aria-hidden="true">/</span>
          {path ? (
            <SiteLink href={localePath(lang, path)}>{label}</SiteLink>
          ) : (
            <span aria-current="page">{label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function ArticleCard({ lang, item }: { lang: Locale; item: Article }) {
  const copy = resourceCopy[lang];
  return (
    <article className="resource-article-card">
      <SiteLink
        className="resource-article-card-link"
        href={localePath(lang, item.path)}
      >
        <div className="resource-card-image">
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            sizes="(max-width: 650px) 95vw, (max-width: 1000px) 45vw, 370px"
          />
        </div>
        <div className="resource-card-inner">
          <p className="resource-meta">
            <span>{item.category}</span>
            <span aria-hidden="true">·</span>
            {item.minutes} {copy.minutes}
          </p>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <span className="resource-read">
            {copy.readArticle}
            <ArrowRight size={17} aria-hidden="true" />
          </span>
        </div>
      </SiteLink>
    </article>
  );
}

export function ResourceCategories({ lang }: { lang: Locale }) {
  const copy = resourceCopy[lang];
  return (
    <section
      className="shell resource-categories"
      aria-label={copy.menuHeading}
    >
      {[
        {
          icon: BookOpen,
          title: copy.articles,
          text: copy.articlesDescription,
          path: "/resources/articles",
          link: copy.allArticles,
        },
        {
          icon: CirclePlay,
          title: copy.demos,
          text: copy.demosDescription,
          path: "/demos",
          link: copy.seeDemos,
        },
        {
          icon: FileDown,
          title: copy.downloads,
          text: copy.downloadsDescription,
          path: "/resources/downloads",
          link: copy.seeDownloads,
        },
      ].map(({ icon: Icon, title, text, path, link }) => (
        <SiteLink
          key={path}
          className="resource-category"
          href={localePath(lang, path)}
        >
          <span className="resource-icon">
            <Icon size={26} aria-hidden="true" />
          </span>
          <h2>{title}</h2>
          <p>{text}</p>
          <span className="resource-read">
            {link}
            <ArrowUpRight size={17} aria-hidden="true" />
          </span>
        </SiteLink>
      ))}
    </section>
  );
}

export function ArticleGrid({
  lang,
  items = articles(lang),
  heading,
}: {
  lang: Locale;
  items?: Article[];
  heading: string;
}) {
  return (
    <section className="shell resource-article-section" aria-label={heading}>
      <h2 className="resource-section-heading">{heading}</h2>
      <div className="resource-article-grid">
        {items.map((item) => (
          <ArticleCard key={item.id} lang={lang} item={item} />
        ))}
      </div>
    </section>
  );
}

/** Targeted links from commercial pages; no duplicate explanatory copy. */
export function RelatedResourceLinks({
  lang,
  ids,
}: {
  lang: Locale;
  ids: ArticleId[];
}) {
  if (!ids.length) return null;
  return (
    <section
      className="shell resource-related-links"
      aria-label={resourceCopy[lang].related}
    >
      <h2>{resourceCopy[lang].related}</h2>
      <ul>
        {ids.map((id) => {
          const item = article(lang, id);
          return (
            <li key={id}>
              <SiteLink href={localePath(lang, item.path)}>
                <BookOpen size={19} aria-hidden="true" />
                <span>{item.title}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </SiteLink>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function ResourceCta({ lang, text }: { lang: Locale; text: string }) {
  const dict = getDictionary(lang);
  return (
    <CtaBand
      heading={resourceCopy[lang].ctaHeading}
      text={text}
      button={dict.contact.discoveryButton}
      href={localePath(lang) + "#contact"}
    />
  );
}
