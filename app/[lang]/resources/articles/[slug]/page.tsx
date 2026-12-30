import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/design-system/site-pages/resources";
import { articleIds, isArticleId, publicationDate } from "@/lib/resources/articles";
import { PageStructuredData } from "@/components/structured-data";
import { hasLocale } from "@/lib/i18n";
import { localeParams, pageMetadata } from "@/lib/page-metadata";

type Props = PageProps<"/[lang]/resources/articles/[slug]">;

export const dynamicParams = false;
export const generateStaticParams = () => localeParams().flatMap(({ lang }) => articleIds.map((slug) => ({ lang, slug })));

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  if (!isArticleId(slug)) notFound();
  return pageMetadata(lang, `/resources/articles/${slug}`, publicationDate(slug));
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !isArticleId(slug)) notFound();
  return <><PageStructuredData lang={lang} path={`/resources/articles/${slug}`} /><ArticlePage lang={lang} id={slug} /></>;
}
