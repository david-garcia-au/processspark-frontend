import { notFound } from "next/navigation";
import { SolutionTemplate } from "@/components/design-system/marketing-page-template";
import { industryPage } from "@/components/design-system/solution-pages";
import { industryPageSlugs, isIndustrySlug } from "@/components/design-system/solution-pages/paths";
import { PageStructuredData } from "@/components/structured-data";
import { hasLocale } from "@/lib/i18n";
import { localeParams, pageMetadata } from "@/lib/page-metadata";

type Props = PageProps<"/[lang]/industries/[industry]">;

export const dynamicParams = false;
export const generateStaticParams = () => localeParams().flatMap(({ lang }) => industryPageSlugs.map((industry) => ({ lang, industry })));

export async function generateMetadata({ params }: Props) {
  const { lang, industry } = await params;
  return pageMetadata(lang, `/industries/${industry}`);
}

export default async function Page({ params }: Props) {
  const { lang, industry } = await params;
  if (!hasLocale(lang) || !isIndustrySlug(industry)) notFound();
  const data = industryPage(industry, lang);
  return <><PageStructuredData lang={lang} path={`/industries/${industry}`} faq={data.faq.items} /><SolutionTemplate page="industries" lang={lang} data={data} /></>;
}
