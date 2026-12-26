import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import {
  ArticleGrid,
  ResourceBreadcrumb,
  ResourceLayout,
} from "@/components/resource-articles";
import { hasLocale, locales } from "@/lib/i18n";
import { pageMetadata } from "@/lib/page-metadata";
import { resourceCopy } from "@/lib/resources/copy";

export const dynamicParams = false;
const path = "/resources/articles";
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
export async function generateMetadata(
  { params }: PageProps<"/[lang]/resources/articles">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const copy = resourceCopy[lang];
  return pageMetadata(parent, {
    lang,
    path,
    title: copy.articlesHeading,
    description: copy.articlesDescription,
  });
}
export default async function ArticlesPage({
  params,
}: PageProps<"/[lang]/resources/articles">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const copy = resourceCopy[lang];
  return (
    <ResourceLayout lang={lang} path={path}>
      <section className="resource-hero">
        <div className="shell">
          <ResourceBreadcrumb lang={lang} items={[{ label: copy.articles }]} />
          <div className="resource-hero-inner">
            <h1>{copy.articlesHeading}</h1>
            <p>{copy.articlesDescription}</p>
          </div>
        </div>
      </section>
      <ArticleGrid lang={lang} heading={copy.articles} />
    </ResourceLayout>
  );
}
