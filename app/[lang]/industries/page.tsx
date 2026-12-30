import { notFound } from "next/navigation";
import { IndustriesHub, industriesFaq } from "@/components/design-system/site-pages/industries-hub";
import { PageStructuredData } from "@/components/structured-data";
import { hasLocale } from "@/lib/i18n";
import { localeParams, pageMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;
export const generateStaticParams = localeParams;
export const generateMetadata = async ({ params }: PageProps<"/[lang]/industries">) => pageMetadata((await params).lang, "/industries");

export default async function Page({ params }: PageProps<"/[lang]/industries">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <><PageStructuredData lang={lang} path="/industries" type="CollectionPage" faq={industriesFaq(lang)} /><IndustriesHub lang={lang} /></>;
}
