import { notFound } from "next/navigation";
import { PrivacyPage } from "@/components/design-system/site-pages/privacy";
import { PageStructuredData } from "@/components/structured-data";
import { hasLocale } from "@/lib/i18n";
import { localeParams, pageMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;
export const generateStaticParams = localeParams;
export const generateMetadata = async ({ params }: PageProps<"/[lang]/privacy">) => pageMetadata((await params).lang, "/privacy");

export default async function Page({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <><PageStructuredData lang={lang} path="/privacy" /><PrivacyPage lang={lang} /></>;
}
