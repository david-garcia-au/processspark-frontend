import { notFound } from "next/navigation";
import { SolutionsHub, solutionsFaq } from "@/components/design-system/site-pages/solutions-hub";
import { PageStructuredData } from "@/components/structured-data";
import { hasLocale } from "@/lib/i18n";
import { localeParams, pageMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;
export const generateStaticParams = localeParams;
export const generateMetadata = async ({ params }: PageProps<"/[lang]/solutions">) => pageMetadata((await params).lang, "/solutions");

export default async function Page({ params }: PageProps<"/[lang]/solutions">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <><PageStructuredData lang={lang} path="/solutions" type="CollectionPage" faq={solutionsFaq(lang)} /><SolutionsHub lang={lang} /></>;
}
