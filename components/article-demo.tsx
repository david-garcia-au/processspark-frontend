import { ContextualDemo } from "@/components/contextual-demo";
import { resourceCopy } from "@/lib/resources/copy";
import type { Locale } from "@/lib/i18n/config";
import type { ArticleId } from "@/lib/resources/articles";

/** Contextual demos share the same player and mapping as solution pages. */
export function ArticleDemo({ lang, id }: { lang: Locale; id: ArticleId }) {
  return <ContextualDemo lang={lang} path={`/resources/articles/${id}`} id="article-demo" title={resourceCopy[lang].next} description={resourceCopy[lang].demoNote} />;
}
