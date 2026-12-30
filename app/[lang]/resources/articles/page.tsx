import { notFound } from "next/navigation";
import { ArticlesPage } from "@/components/design-system/site-pages/resources";
import { PageStructuredData } from "@/components/structured-data";
import { hasLocale } from "@/lib/i18n";
import { localeParams, pageMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;
export const generateStaticParams = localeParams;
export const generateMetadata = async ({ params }: PageProps<"/[lang]/resources/articles">) => pageMetadata((await params).lang, "/resources/articles");

export default async function Page({ params }: PageProps<"/[lang]/resources/articles">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <><PageStructuredData lang={lang} path="/resources/articles" type="CollectionPage" /><ArticlesPage lang={lang} /></>;
}
