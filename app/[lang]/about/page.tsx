import { notFound } from "next/navigation";
import { AboutPage } from "@/components/design-system/site-pages/about";
import { PageStructuredData } from "@/components/structured-data";
import { hasLocale } from "@/lib/i18n";
import { localeParams, pageMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;
export const generateStaticParams = localeParams;
export const generateMetadata = async ({ params }: PageProps<"/[lang]/about">) => pageMetadata((await params).lang, "/about");

export default async function Page({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <><PageStructuredData lang={lang} path="/about" type="AboutPage" /><AboutPage lang={lang} /></>;
}
