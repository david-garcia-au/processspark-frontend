import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import {
  ArticleGrid,
  ResourceCategories,
  ResourceCta,
  ResourceLayout,
} from "@/components/resource-articles";
import { hasLocale, locales } from "@/lib/i18n";
import { pageMetadata } from "@/lib/page-metadata";
import { articles } from "@/lib/resources/articles";
import { resourceCopy } from "@/lib/resources/copy";

export const dynamicParams = false;
const path = "/resources";
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
export async function generateMetadata(
  { params }: PageProps<"/[lang]/resources">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const copy = resourceCopy[lang];
  return pageMetadata(parent, {
    lang,
    path,
    title: copy.title,
    description: copy.description,
  });
}
export default async function ResourcesPage({
  params,
}: PageProps<"/[lang]/resources">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const copy = resourceCopy[lang];
  return (
    <ResourceLayout lang={lang} path={path}>
      <section className="resource-hero">
        <div className="shell resource-hero-inner">
          <div>
            <p className="resource-kicker">{copy.title}</p>
            <h1>{copy.heading}</h1>
          </div>
          <p>{copy.intro}</p>
        </div>
      </section>
      <ResourceCategories lang={lang} />
      <ArticleGrid
        lang={lang}
        items={articles(lang)}
        heading={copy.articlesHeading}
      />
      <ResourceCta
        lang={lang}
        text={
          lang === "en"
            ? "Tell us where repeated work is taking time away from your team. We will explore a practical improvement."
            : "Cuéntanos qué trabajo repetitivo resta tiempo a tu equipo. Evaluaremos una mejora práctica."
        }
      />
    </ResourceLayout>
  );
}
