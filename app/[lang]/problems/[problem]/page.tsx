import { notFound } from "next/navigation";
import { ProblemPage } from "@/components/design-system/site-pages/problem-page";
import { isProblemPageId, problemPageIds } from "@/lib/catalogue";
import { problemGuides } from "@/lib/i18n/problem-guides";
import { PageStructuredData } from "@/components/structured-data";
import { hasLocale } from "@/lib/i18n";
import { localeParams, pageMetadata } from "@/lib/page-metadata";

type Props = PageProps<"/[lang]/problems/[problem]">;

export const dynamicParams = false;
export const generateStaticParams = () => localeParams().flatMap(({ lang }) => problemPageIds.map((problem) => ({ lang, problem })));

export async function generateMetadata({ params }: Props) {
  const { lang, problem } = await params;
  return pageMetadata(lang, `/problems/${problem}`);
}

export default async function Page({ params }: Props) {
  const { lang, problem } = await params;
  if (!hasLocale(lang) || !isProblemPageId(problem)) notFound();
  return <><PageStructuredData lang={lang} path={`/problems/${problem}`} faq={problemGuides[lang][problem].questions} /><ProblemPage lang={lang} id={problem} /></>;
}
