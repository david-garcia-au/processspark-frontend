import { notFound } from "next/navigation";
import { quotationContent } from "@/components/design-system/marketing-page-content";
import { SolutionTemplate } from "@/components/design-system/marketing-page-template";
import { solutionPage } from "@/components/design-system/solution-pages";
import { isSolutionSlug, solutionPageSlugs } from "@/components/design-system/solution-pages/paths";
import { PageStructuredData } from "@/components/structured-data";
import { hasLocale } from "@/lib/i18n";
import { localeParams, pageMetadata } from "@/lib/page-metadata";

type Props = PageProps<"/[lang]/solutions/[product]">;

export const dynamicParams = false;
export const generateStaticParams = () => localeParams().flatMap(({ lang }) => ["quotes-rfqs" as const, ...solutionPageSlugs].map((product) => ({ lang, product })));

export async function generateMetadata({ params }: Props) {
  const { lang, product } = await params;
  return pageMetadata(lang, `/solutions/${product}`);
}

export default async function Page({ params }: Props) {
  const { lang, product } = await params;
  if (!hasLocale(lang) || (product !== "quotes-rfqs" && !isSolutionSlug(product))) notFound();
  const data = product === "quotes-rfqs" ? quotationContent(lang) : solutionPage(product, lang);
  return <><PageStructuredData lang={lang} path={`/solutions/${product}`} faq={data.faq.items} /><SolutionTemplate lang={lang} data={data} /></>;
}
