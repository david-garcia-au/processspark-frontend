import { notFound } from "next/navigation";
import { homepageContent } from "@/components/design-system/homepage-content";
import { HomepageTemplate } from "@/components/design-system/homepage-template";
import { HomeStructuredData } from "@/components/structured-data";
import { hasLocale } from "@/lib/i18n";
import { localeParams } from "@/lib/page-metadata";

export const dynamicParams = false;
export const generateStaticParams = localeParams;

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <><HomeStructuredData lang={lang} faq={homepageContent(lang).faq.items} /><HomepageTemplate lang={lang} /></>;
}
