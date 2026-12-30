import { notFound } from "next/navigation";
import { PlatformPage, platformFaq } from "@/components/design-system/site-pages/platform";
import { PageStructuredData } from "@/components/structured-data";
import { hasLocale } from "@/lib/i18n";
import { localeParams, pageMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;
export const generateStaticParams = localeParams;
export const generateMetadata = async ({ params }: PageProps<"/[lang]/platform">) => pageMetadata((await params).lang, "/platform");

export default async function Page({ params }: PageProps<"/[lang]/platform">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <><PageStructuredData lang={lang} path="/platform" faq={platformFaq(lang)} /><PlatformPage lang={lang} /></>;
}
