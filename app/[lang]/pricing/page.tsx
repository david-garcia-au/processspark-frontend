import { notFound } from "next/navigation";
import { PricingPage, pricingFaq } from "@/components/design-system/site-pages/pricing";
import { PageStructuredData } from "@/components/structured-data";
import { hasLocale } from "@/lib/i18n";
import { localeParams, pageMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;
export const generateStaticParams = localeParams;
export const generateMetadata = async ({ params }: PageProps<"/[lang]/pricing">) => pageMetadata((await params).lang, "/pricing");

export default async function Page({ params }: PageProps<"/[lang]/pricing">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <><PageStructuredData lang={lang} path="/pricing" faq={pricingFaq(lang)} /><PricingPage lang={lang} /></>;
}
