import { notFound } from "next/navigation";
import { ResourcesHub } from "@/components/design-system/site-pages/resources";
import { PageStructuredData } from "@/components/structured-data";
import { hasLocale } from "@/lib/i18n";
import { localeParams, pageMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;
export const generateStaticParams = localeParams;
export const generateMetadata = async ({ params }: PageProps<"/[lang]/resources">) => pageMetadata((await params).lang, "/resources");

export default async function Page({ params }: PageProps<"/[lang]/resources">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <><PageStructuredData lang={lang} path="/resources" type="CollectionPage" /><ResourcesHub lang={lang} /></>;
}
