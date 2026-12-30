import { notFound } from "next/navigation";
import { ProblemsHub } from "@/components/design-system/site-pages/problems-hub";
import { PageStructuredData } from "@/components/structured-data";
import { hasLocale } from "@/lib/i18n";
import { localeParams, pageMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;
export const generateStaticParams = localeParams;
export const generateMetadata = async ({ params }: PageProps<"/[lang]/problems">) => pageMetadata((await params).lang, "/problems");

export default async function Page({ params }: PageProps<"/[lang]/problems">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <><PageStructuredData lang={lang} path="/problems" type="CollectionPage" /><ProblemsHub lang={lang} /></>;
}
