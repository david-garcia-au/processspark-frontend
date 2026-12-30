import { notFound } from "next/navigation";
import { SolutionTemplate } from "@/components/design-system/marketing-page-template";
import { servicePage } from "@/components/design-system/solution-pages";
import { isServiceSlug, servicePageSlugs } from "@/components/design-system/solution-pages/paths";
import { PageStructuredData } from "@/components/structured-data";
import { hasLocale } from "@/lib/i18n";
import { localeParams, pageMetadata } from "@/lib/page-metadata";

type Props = PageProps<"/[lang]/services/[service]">;

export const dynamicParams = false;
export const generateStaticParams = () => localeParams().flatMap(({ lang }) => servicePageSlugs.map((service) => ({ lang, service })));

export async function generateMetadata({ params }: Props) {
  const { lang, service } = await params;
  return pageMetadata(lang, `/services/${service}`);
}

export default async function Page({ params }: Props) {
  const { lang, service } = await params;
  if (!hasLocale(lang) || !isServiceSlug(service)) notFound();
  const data = servicePage(service, lang);
  return <><PageStructuredData lang={lang} path={`/services/${service}`} faq={data.faq.items} /><SolutionTemplate page="services" lang={lang} data={data} /></>;
}
