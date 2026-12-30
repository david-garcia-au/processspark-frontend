import { createElement, Fragment, useId, type ComponentType, type ReactNode } from "react";
import { FileText, Layers3, Mail, Workflow, type LucideIcon } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { previewRoute } from "../architecture";
import { Portrait, type PortraitName } from "../portrait";
import type { IllustrationIcon, IllustrationRowTone, IllustrationStatus } from "../product-illustration";
import type { ImageAsset, Tone } from "../sections";
import type { MarketingPageData } from "../marketing-page-template";
import "./solution-pages.css";

export type Translate = (en: string, es: string) => string;
export const translator = (lang: Locale): Translate => (en, es) => (lang === "es" ? es : en);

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

type Row = [label: string, value: string, tone?: IllustrationRowTone];
export type Story = {
  source: { label: string; value: string; icon: IllustrationIcon };
  title: string;
  rows: Row[];
  outcome: { title: string; description: string; status: IllustrationStatus };
  /** What someone said or wrote. Wrap the words that matter in *asterisks*. */
  say: string;
  who: PortraitName;
};

export function scene(
  source: [label: string, value: string, icon: IllustrationIcon],
  panel: [title: string, ...rows: Row[]],
  outcome: [title: string, description: string, status: IllustrationStatus],
  who: PortraitName,
  say: string,
): Story {
  const [title, ...rows] = panel;
  return {
    source: { label: source[0], value: source[1], icon: source[2] },
    title, rows, say, who,
    outcome: { title: outcome[0], description: outcome[1], status: outcome[2] },
  };
}

const icons: Record<IllustrationIcon, LucideIcon> = { mail: Mail, document: FileText, workflow: Workflow, layers: Layers3 };

/** Someone's words behind, what the system made of them in front, and the
 * person who takes it from there. */
export function StoryScene({ story }: { story: Story }) {
  const Icon = icons[story.source.icon];
  return (
    <div className="sv-story">
      <div className="sv-story-said">
        <p className="sv-story-from"><Icon size={18} aria-hidden="true" /><span><strong>{story.source.label}</strong>, {story.source.value}</span></p>
        <p>{story.say.split(/\*(.+?)\*/).map((part, i) => i % 2 ? <mark key={i}>{part}</mark> : <Fragment key={i}>{part}</Fragment>)}</p>
      </div>
      <div className="sv-story-made">
        <p className="sv-story-title">{story.title}</p>
        <dl>{story.rows.map(([label, value, tone]) => <div key={label}><dt>{label}</dt><dd data-alert={tone === "attention"}>{value}</dd></div>)}</dl>
        <div className="sv-story-end"><Portrait name={story.who} /><p><strong>{story.outcome.title}</strong>{story.outcome.description}</p></div>
      </div>
    </div>
  );
}

export type SolutionPageSpec = {
  path: string;
  /** For the live-site catalogue when the page is migrated. */
  seo: { title: string; description: string };
  hero: { title: string; description: string; visual: ComponentType<VisualProps> };
  exhibit: ComponentType<VisualProps>;
  demo: { title: string; description: string };
  statement: { title: string; accent: string };
  tabs: { title: string; description: string; items: { label: string; title: string; description: string; illustration: Story }[] };
  start: { title: string; description: string; image?: ImageAsset; scene?: Story; items: { icon: LucideIcon; title: string; description: string }[] };
  fit: { title: string; description: string; bullets: string[]; image?: ImageAsset; scene?: Story };
  related: { title: string; description: string; items: { title: string; description: string; path: string }[] };
  faq: { question: string; answer: string }[];
};

const gradients = ["blue", "soft-navy", "blue-grey", "blue"] as const;

export function buildPage(lang: Locale, spec: SolutionPageSpec): MarketingPageData {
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
          link: { label: t("Explore solution", "Explorar solución"), href: previewRoute(lang, item.path) },
        })),
      } },
    ],
    faq: { title: copy.faq.heading, items: spec.faq },
  };
}
