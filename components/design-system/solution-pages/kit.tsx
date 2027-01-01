import { phrases } from "@/lib/i18n/br-phrases";
import { mxSolution } from "../mx-pages";
import { mx } from "@/lib/i18n/mx";
import { isSpanish } from "@/lib/i18n/config";
import { createElement, useId, type ComponentType, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { getDictionary, isUS, type Locale } from "@/lib/i18n";
import { toUS, us } from "@/lib/i18n/us";
import { siteRoute } from "../architecture";
import { StoryScene, type Story } from "../story-scene";
import type { ImageAsset, Tone } from "../sections";
import type { MarketingPageData } from "../marketing-page-template";
import { withUsCopy } from "./us-copy";
import "./solution-pages.css";

export { scene } from "../story-scene";

export type Translate = (en: string, es: string) => string;
export const translator = (lang: Locale): Translate => (en, es) => (lang === "pt-br" ? phrases[en] ?? en : lang === "es-mx" ? mx(es) : isSpanish(lang) ? es : isUS(lang) ? us(en) : en);

export type VisualProps = { lang: Locale };

/** Heading plus a page-specific exhibit. Each page brings its own drawing. */
export function Exhibit({ title, description, tone = "light", id = "capabilities", children }: {
  title: string; description: string; tone?: Tone; id?: string; children: ReactNode;
}) {
  const heading = useId();
  return (
    <section className="psds-section" data-tone={tone} id={id} aria-labelledby={heading}>
      <div className="psds-shell">
        <header className="psds-section-heading" data-split="true">
          <h2 id={heading}>{title}</h2>
          <div className="psds-section-intro"><p className="psds-subheading">{description}</p></div>
        </header>
        {children}
      </div>
    </section>
  );
}

export type SolutionPageSpec = {
  path: string;
  hero: { title: string; description: string; visual: ComponentType<VisualProps> };
  exhibit: ComponentType<VisualProps>;
  /** Omit when no existing demo shows this work. */
  demo?: { title: string; description: string };
  statement: { title: string; accent: string };
  tabs: { title: string; description: string; items: { label: string; title: string; description: string; illustration: Story }[] };
  start: { title: string; description: string; image?: ImageAsset; scene?: Story; items: { icon: LucideIcon; title: string; description: string }[] };
  fit: { title: string; description: string; bullets: string[]; image?: ImageAsset; scene?: Story };
  related: { title: string; description: string; items: { title: string; description: string; path: string }[] };
  faq: { question: string; answer: string }[];
};

const gradients = ["blue", "soft-navy", "blue-grey", "blue"] as const;

export function buildPage(lang: Locale, shared: SolutionPageSpec): MarketingPageData {
  const spec = lang === "es-mx" ? mxSolution(shared) : isUS(lang) ? withUsCopy(toUS(shared)) : shared;
  const t = translator(lang);
  const copy = getDictionary(lang).productPage;
  return {
    path: spec.path,
    hero: { title: spec.hero.title, description: spec.hero.description, visual: createElement(spec.hero.visual, { lang }) },
    beforeDemo: [{ kind: "custom", props: { id: "capabilities", node: createElement(spec.exhibit, { lang }) } }],
    demo: spec.demo,
    cta: { ...spec.statement, description: copy.contactText },
    sections: [
      { kind: "tabs", props: {
        title: spec.tabs.title, description: spec.tabs.description,
        variant: "pill", tone: "tint", visualBackground: "varied",
        tabs: spec.tabs.items.map(({ illustration, ...tab }, i) => ({ ...tab, visual: <StoryScene story={illustration} />, gradient: gradients[i % gradients.length] })),
      } },
      { kind: "feature", props: {
        id: "first-step", title: spec.start.title, description: spec.start.description,
        image: spec.start.image, visual: spec.start.scene && <StoryScene story={spec.start.scene} />,
        items: spec.start.items.map((item) => ({ ...item, icon: createElement(item.icon, { size: 22, "aria-hidden": true }) })),
      } },
      { kind: "feature", props: {
        id: "good-fit", title: spec.fit.title, description: spec.fit.description, bullets: spec.fit.bullets,
        image: spec.fit.image, visual: spec.fit.scene && <StoryScene story={spec.fit.scene} />, reverse: true, tone: "tint",
      } },
      { kind: "editorial", props: {
        id: "related", title: spec.related.title, description: spec.related.description, layout: "columns", columns: 3,
        items: spec.related.items.map((item) => ({
          title: item.title, description: item.description,
          link: { label: item.path.startsWith("/services/") ? t("Explore service", "Explorar servicio") : item.path.startsWith("/industries/") ? t("Explore industry", "Explorar sector") : t("Explore solution", "Explorar solución"), href: siteRoute(lang, item.path) },
        })),
      } },
    ],
    faq: { title: copy.faq.heading, items: spec.faq },
  };
}
