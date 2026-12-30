import { hasLocale } from "@/lib/i18n";
import { renderPageImage } from "@/lib/og";
import { localeParams } from "@/lib/page-metadata";
import { isSeoPath, pageSeo, seoPaths } from "@/lib/seo-pages";
import { sectionName } from "@/lib/site-pages";

// One share card per page and language. The path after /social-image mirrors
// the page path, and the words come from the same table as its title.
export const dynamicParams = false;
export const generateStaticParams = () => localeParams().flatMap(({ lang }) => seoPaths.map((path) => ({ lang, slug: path.slice(1).split("/") })));

export async function GET(_request: Request, { params }: RouteContext<"/[lang]/social-image/[...slug]">) {
  const { lang, slug } = await params;
  const path = "/" + slug.join("/");
  if (!hasLocale(lang) || !isSeoPath(path)) return new Response("Not found", { status: 404 });
  const { title, description } = pageSeo(lang, path);
  return renderPageImage({ eyebrow: sectionName(lang, path), title, line: description });
}
