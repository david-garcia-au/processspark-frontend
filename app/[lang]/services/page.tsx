import { notFound } from "next/navigation";
import { ServicesHub, servicesFaq } from "@/components/design-system/site-pages/services-hub";
import { PageStructuredData } from "@/components/structured-data";
import { hasLocale } from "@/lib/i18n";
import { localeParams, pageMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;
export const generateStaticParams = localeParams;
export const generateMetadata = async ({ params }: PageProps<"/[lang]/services">) => pageMetadata((await params).lang, "/services");

export default async function Page({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <><PageStructuredData lang={lang} path="/services" type="CollectionPage" faq={servicesFaq(lang)} /><ServicesHub lang={lang} /></>;
}
