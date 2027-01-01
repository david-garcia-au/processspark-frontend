import { isSpanish } from "@/lib/i18n/config";
import { Fragment, type ComponentProps, type ReactNode } from "react";
import type { PageId } from "@/components/site-link";
import type { CategoryId } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { siteRoute } from "./architecture";
import { PageFrame } from "./page-frame";
import { Hero, FeatureShowcase, VisualCards, EditorialList, TabbedShowcase, ProcessSteps, FAQSection, CTABanner, type Theme } from "./sections";
import { homepageContent } from "./homepage-content";
import { ImpactSplit } from "./ImpactSplit";
import { QuoteTrace } from "./quote-visuals";
import { DemoShowcase } from "./demo-showcase";
import { demosFor } from "./demo-placement";

type Section =
  | { kind: "custom"; props: { id: string; node: ReactNode } }
  | { kind: "trace"; props: ComponentProps<typeof QuoteTrace> }
  | { kind: "impact"; props: ComponentProps<typeof ImpactSplit> & { id?: string } }
  | { kind: "feature"; props: ComponentProps<typeof FeatureShowcase> }
  | { kind: "visual"; props: ComponentProps<typeof VisualCards> }
  | { kind: "editorial"; props: ComponentProps<typeof EditorialList> }
  | { kind: "tabs"; props: ComponentProps<typeof TabbedShowcase> }
  | { kind: "steps"; props: ComponentProps<typeof ProcessSteps> };
export type MarketingPageData = {
  path: string;
  /** Preselects the topic in the contact form. */
  category?: CategoryId;
  hero: ComponentProps<typeof Hero>;
  beforeDemo?: Section[];
  sections: Section[];
  faq: ComponentProps<typeof FAQSection>;
  /** Copy for the inline demo; the shared default is used when omitted. */
  demo?: { title: string; description: string };
  /** An accent line selects the statement layout instead of the illustrated one. */
  cta: { title: string; description: string; accent?: string };
};
type TemplateProps = { lang: Locale; theme?: Theme; data: MarketingPageData };

function PageBody({ lang, theme, data, page, children }: TemplateProps & { page: PageId; children: ReactNode }) {
  const c = homepageContent(lang);
  const hasDemo = demosFor(data.path).length > 0;
  const actions = [c.hero.actions[0], hasDemo
    ? { ...c.hero.actions[1], href: "#demo" }
    : { label: lang === "pt-br" ? "Ver exemplo" : isSpanish(lang) ? "Mira un ejemplo" : "See an example", href: "#capabilities" }];
  return <PageFrame lang={lang} theme={theme} page={page} path={data.path} category={data.category}>
    <Hero {...data.hero} actions={actions} variant="wide" tone="dark" />
    {children}
    <FAQSection {...data.faq} id="faq" layout="centered" tone="light" />
  </PageFrame>;
}

function Sections({ sections }: { sections: Section[] }) {
  return <>{sections.map((section, i) => {
    const key = section.props.id ?? i;
    switch (section.kind) {
      case "custom": return <Fragment key={key}>{section.props.node}</Fragment>;
      case "trace": return <QuoteTrace key={key} {...section.props} />;
      case "impact": return <ImpactSplit key={key} {...section.props} />;
      case "feature": return <FeatureShowcase key={key} {...section.props} />;
      case "visual": return <VisualCards key={key} {...section.props} />;
      case "editorial": return <EditorialList key={key} {...section.props} />;
      case "tabs": return <TabbedShowcase key={key} {...section.props} />;
      case "steps": return <ProcessSteps key={key} {...section.props} />;
    }
  })}</>;
}

function ContextDemo({ lang, data }: TemplateProps) {
  return <DemoShowcase lang={lang} {...data.demo} ids={demosFor(data.path)} id="demo" libraryHref={siteRoute(lang, "/demos")} />;
}

function EarlyCTA({ lang, data }: TemplateProps) {
  const c = homepageContent(lang);
  const actions = [c.hero.actions[0], { ...c.hero.actions[1], href: "#demo" }];
  if (data.cta.accent) return <CTABanner {...data.cta} id="discovery" actions={[c.hero.actions[0]]} variant="statement" tone="light" />;
  return <CTABanner {...data.cta} id="discovery" actions={actions} variant="background" backgroundPreset="brand" tone="light" illustration={data.hero.illustration} />;
}

/** One page structure for solutions, services and industries. */
export function SolutionTemplate({ page = "solutions", ...props }: TemplateProps & { page?: PageId }) {
  return <PageBody {...props} page={page}>
    <Sections sections={props.data.beforeDemo ?? []} />
    <ContextDemo {...props} />
    <EarlyCTA {...props} />
    <Sections sections={props.data.sections} />
  </PageBody>;
}
