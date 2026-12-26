import {
  industries,
  industryIds,
  isIndustryId,
  isProblemPageId,
  isProductId,
  mainProblem,
  product as getProduct,
  productIds,
  problemPageIds,
} from "@/lib/catalogue";
import { getDictionary, hasLocale, locales, type Locale } from "@/lib/i18n";
import { qualityCopy } from "@/lib/i18n/quality-management";
import { problemGuides } from "@/lib/i18n/problem-guides";
import { renderPageImage, type PageImageCopy } from "@/lib/og";
import { article, articleIds, isArticleId } from "@/lib/resources/articles";
import { resourceCopy } from "@/lib/resources/copy";

// One share card per catalogue page, in each language. The path after
// /social-image mirrors the page path: /en/social-image/solutions/quotes-rfqs
// is the card for /en/solutions/quotes-rfqs. lib/page-metadata.ts points the
// pages here.
export const dynamicParams = false;

const indexPages = ["problems", "industries", "solutions", "resources"] as const;

export function generateStaticParams() {
  return locales.flatMap((lang) => [
    ...indexPages.map((page) => ({ lang, slug: [page] })),
    ...problemPageIds.map((id) => ({ lang, slug: ["problems", id] })),
    ...productIds.map((id) => ({ lang, slug: ["solutions", id] })),
    { lang, slug: ["solutions", "quality-management"] },
    ...industryIds.map((id) => ({ lang, slug: ["industries", id] })),
    { lang, slug: ["resources","articles"] },
    ...articleIds.map(id => ({lang,slug:["resources","articles",id]})),
  ]);
}
function copyFor(lang: Locale, slug: string[]): PageImageCopy | null {
  const dict = getDictionary(lang);
  const [section, id, articleId] = slug;
  if (section === "resources") {
    const copy = resourceCopy[lang];
    if (slug.length === 1) return {eyebrow: copy.title,title: copy.heading,line: copy.articles};
    if (slug.length === 2 && id === "articles") return {eyebrow: copy.title,title: copy.articlesHeading,line: copy.title};
    if (slug.length === 3 && id === "articles" && isArticleId(articleId)) {
      const item = article(lang,articleId);
      return {eyebrow: item.category,title: item.seoTitle,line: copy.articles};
    }
  }
  if (slug.length === 1) {
    if (section === "problems") {
      const { heading, seo } = dict.problemsPage;
      return { eyebrow: dict.header.links.problems, title: heading, line: seo.description };
    }
    if (section === "industries") {
      const { heading, seo } = dict.industriesPage;
      return { eyebrow: dict.header.links.problems, title: heading, line: seo.description };
    }
    if (section === "solutions") {
      const { heading, seo } = dict.solutionsPage;
      return { eyebrow: dict.header.solutions, title: heading, line: seo.description };
    }
  }
  if (slug.length === 2 && section === "problems" && isProblemPageId(id)) {
    const item = problemGuides[lang][id];
    return {
      eyebrow: dict.header.links.problems,
      title: item.heading,
      line: item.description,
    };
  }
  if (slug.length === 2 && section === "solutions" && id === "quality-management") {
    return { eyebrow: dict.header.solutions, title: qualityCopy[lang].heading, line: qualityCopy[lang].description };
  }
  if (slug.length === 2 && section === "solutions" && isProductId(id)) {
    const item = getProduct(lang, id);
    return {
      eyebrow: item.groupName,
      title: item.name,
      line: mainProblem(lang, id).statement,
    };
  }
  if (slug.length === 2 && section === "industries" && isIndustryId(id)) {
    const item = industries(lang).find((i) => i.id === id)!;
    return {
      eyebrow: dict.industriesPage.heading,
      title: item.copy.name,
      line: item.copy.whoFor,
    };
  }
  return null;
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/[lang]/social-image/[...slug]">,
) {
  const { lang, slug } = await params;
  const copy = hasLocale(lang) ? copyFor(lang, slug) : null;
  if (!copy) return new Response("Not found", { status: 404 });
  return renderPageImage(copy);
}
