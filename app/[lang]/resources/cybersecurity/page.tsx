import { notFound } from "next/navigation";
import { SecurityPage, securityFaq } from "@/components/design-system/site-pages/security";
import { PageStructuredData } from "@/components/structured-data";
import { hasLocale } from "@/lib/i18n";
import { localeParams, pageMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;
export const generateStaticParams = localeParams;
export const generateMetadata = async ({ params }: PageProps<"/[lang]/resources/cybersecurity">) => pageMetadata((await params).lang, "/resources/cybersecurity");

export default async function Page({ params }: PageProps<"/[lang]/resources/cybersecurity">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <><PageStructuredData lang={lang} path="/resources/cybersecurity" faq={securityFaq(lang)} /><SecurityPage lang={lang} /></>;
}
