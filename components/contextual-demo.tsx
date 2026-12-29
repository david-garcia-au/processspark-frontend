import { DesignTheme } from "@/components/design-system/sections";
import { DemoShowcase } from "@/components/design-system/demo-showcase";
import { demosFor } from "@/components/design-system/demo-placement";
import type { Locale } from "@/lib/i18n";

/** The same review-approved showcase on an incumbent marketing page.
 * No wrapper or heading is emitted if this page has no relevant demo. */
export function ContextualDemo({ lang, path, id = "demo", title, description }: {
  lang: Locale; path: string; id?: string; title?: string; description?: string;
}) {
  const ids = demosFor(path);
  if (!ids.length) return null;
  return (
    <DesignTheme lang={lang}>
      <DemoShowcase lang={lang} ids={ids} id={id} title={title} description={description} />
    </DesignTheme>
  );
}
