import { notFound } from "next/navigation";
import { DemosPage } from "@/components/design-system/site-pages/demos-page";
import { PageStructuredData } from "@/components/structured-data";
import { hasLocale } from "@/lib/i18n";
import { localeParams, pageMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;
export const generateStaticParams = localeParams;
export const generateMetadata = async ({ params }: PageProps<"/[lang]/demos">) => pageMetadata((await params).lang, "/demos");

export default async function Page({ params }: PageProps<"/[lang]/demos">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <><PageStructuredData lang={lang} path="/demos" /><DemosPage lang={lang} /></>;
}
