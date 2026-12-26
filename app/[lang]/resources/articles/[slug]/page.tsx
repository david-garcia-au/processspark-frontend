import type { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, CirclePlay } from "lucide-react";
import { ArticleDemo } from "@/components/article-demo";
import {
  ArticleGrid,
  ResourceBreadcrumb,
  ResourceCta,
  ResourceLayout,
} from "@/components/resource-articles";
import { SiteLink } from "@/components/site-link";
import { hasLocale, locales, localePath, hreflang } from "@/lib/i18n";
import {
  article,
  articleIds,
  isArticleId,
  publicationDate,
} from "@/lib/resources/articles";
import { resourceCopy } from "@/lib/resources/copy";
import { pageMetadata } from "@/lib/page-metadata";
import { absoluteUrl, site } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => articleIds.map((slug) => ({ lang, slug })));
}
export async function generateMetadata(
  { params }: PageProps<"/[lang]/resources/articles/[slug]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !isArticleId(slug)) notFound();
  const item = article(lang, slug);
  const base = await pageMetadata(parent, {
    lang,
    path: item.path,
    title: item.seoTitle,
    description: item.description,
  });
  return {
    ...base,
    authors: [{ name: site.name }],
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: publicationDate,
      modifiedTime: publicationDate,
      authors: [site.url],
      section: item.category,
    },
  };
}
export default async function ArticlePage({
  params,
}: PageProps<"/[lang]/resources/articles/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !isArticleId(slug)) notFound();
  const item = article(lang, slug);
  const copy = resourceCopy[lang];
  const url = absoluteUrl(localePath(lang, item.path));
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": url + "#article",
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        headline: item.title,
        description: item.description,
        image: [absoluteUrl(item.image)],
        author: { "@type": "Organization", name: site.name, url: site.url },
        publisher: { "@type": "Organization", name: site.name, url: site.url },
        inLanguage: hreflang[lang],
        datePublished: publicationDate,
        dateModified: publicationDate,
        articleSection: item.category,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: copy.title,
            item: absoluteUrl(localePath(lang, "/resources")),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: copy.articles,
            item: absoluteUrl(localePath(lang, "/resources/articles")),
          },
          { "@type": "ListItem", position: 3, name: item.title, item: url },
        ],
      },
    ],
  };
  return (
    <ResourceLayout lang={lang} path={item.path}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <article>
        <header className="resource-article-hero">
          <div className="shell">
            <ResourceBreadcrumb
              lang={lang}
              items={[
                { label: copy.articles, path: "/resources/articles" },
              ]}
            />
            <div className="resource-article-hero-grid">
              <div>
                <p className="resource-meta">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  {item.minutes} {copy.minutes}
                </p>
                <h1>{item.title}</h1>
                <p className="resource-byline">
                  {copy.byline} ·{" "}
                  <time dateTime={publicationDate}>
                    {lang === "en"
                      ? "26 December 2026"
                      : "26 de diciembre de 2026"}
                  </time>
                </p>
                <p className="resource-article-lead">{item.intro}</p>
              </div>
              <figure className="resource-article-evidence">
                <div>
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 800px) 95vw, 45vw"
                  />
                </div>
                <figcaption>{item.imageCaption}</figcaption>
              </figure>
            </div>
          </div>
        </header>
        <div className="shell resource-reading-layout">
          <aside className="resource-toc">
            <nav aria-label={copy.contents}>
              <h2>{copy.contents}</h2>
              <ol>
                {item.sections.map((s, i) => (
                  <li key={s.heading}>
                    <a href={`#section-${i + 1}`}>{s.heading}</a>
                  </li>
                ))}
                <li>
                  <a href="#checklist">{copy.checklist}</a>
                </li>
                <li>
                  <a href="#article-demo">{copy.next}</a>
                </li>
              </ol>
            </nav>
          </aside>
          <div className="resource-prose">
            <aside className="resource-takeaway">
              <strong>{copy.keyIdea}</strong>
              <p>{item.takeaway}</p>
            </aside>
            {item.sections.map((section, i) => (
              <section id={`section-${i + 1}`} key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {section.points?.length ? (
                  <ul>
                    {section.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
            <section className="resource-checklist" id="checklist">
              <h2>{copy.checklist}</h2>
              <ul>
                {item.checklist.map((point) => (
                  <li key={point}>
                    <Check size={20} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
            <nav className="resource-next" aria-label={copy.next}>
              <SiteLink href={localePath(lang, item.solution)}>
                {item.solutionLabel}
                <ArrowUpRight size={18} aria-hidden="true" />
              </SiteLink>
              <SiteLink href={localePath(lang, item.demo)}>
                <CirclePlay size={18} aria-hidden="true" />
                {item.demoLabel}
                <ArrowUpRight size={18} aria-hidden="true" />
              </SiteLink>
            </nav>
          </div>
        </div>
        <section
          className="resource-demo-section"
          id="article-demo"
          aria-labelledby="article-demo-title"
        >
          <div className="shell">
            <h2 id="article-demo-title" className="resource-section-heading">
              {copy.next}
            </h2>
            <p>{copy.demoNote}</p>
            <ArticleDemo id={slug} lang={lang} />
            <SiteLink
              className="resource-demo-link"
              href={localePath(lang, item.demo)}
            >
              {item.demoLabel}
              <ArrowUpRight size={18} aria-hidden="true" />
            </SiteLink>
          </div>
        </section>
      </article>
      <ArticleGrid
        lang={lang}
        items={item.related.map((id) => article(lang, id))}
        heading={copy.related}
      />
      <ResourceCta lang={lang} text={item.cta} />
    </ResourceLayout>
  );
}
