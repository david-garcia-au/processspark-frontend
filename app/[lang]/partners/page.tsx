import { notFound } from "next/navigation";
import { PartnersPage, partnersFaq } from "@/components/design-system/site-pages/partners";
import { PageStructuredData } from "@/components/structured-data";
import { hasLocale } from "@/lib/i18n";
import { localeParams, pageMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;
export const generateStaticParams = localeParams;
export const generateMetadata = async ({ params }: PageProps<"/[lang]/partners">) => pageMetadata((await params).lang, "/partners");

export default async function Page({ params }: PageProps<"/[lang]/partners">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <><PageStructuredData lang={lang} path="/partners" faq={partnersFaq(lang)} /><PartnersPage lang={lang} /></>;
}
