import { ImpactSplit } from "./ImpactSplit";
import { quotationImpact, manufacturingImpact, quotationTrace } from "./marketing-page-content";
import { QuoteTrace } from "./quote-visuals";
import { siteRoute } from "./architecture";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ClipboardCheck, FileSearch, ScanLine, Workflow } from "lucide-react";
import {
  TabbedShowcase,
  Hero,
  CTABanner,
  type BackgroundPreset,
  ContentGrid,
  FeatureShowcase,
  VisualCards,
  FAQSection,
} from "./sections";
import { marketingContent } from "./marketing-content";
import { homepageContent } from "./homepage-content";
import type { Lang } from "./examples";
import { illustration, type SceneKey } from "./illustration-content";

type MarketingArgs = {
  lang: Lang;
  cardAccent?: "gradient" | "none";
  subheading?: string;
  showSubheading?: boolean;
  backgroundPreset?: BackgroundPreset;
  visualBackground?: "soft" | "vivid" | "varied";
  heroTone?: "light" | "dark";
  artwork?: SceneKey | "none";
  cardBackground?: BackgroundPreset | "mixed";
  faqTopic?: "general" | "quotation";
  faqLayout?: "left" | "centered";
  faqTone?: "light" | "tint";
};
const meta = {
  title: "Marketing assets/Section patterns",
  parameters: { layout: "fullscreen" },
  args: { lang: "en", showSubheading: true },
  argTypes: {
    lang: { control: "inline-radio", options: ["en", "es"] },
    showSubheading: { control: "boolean" },
    subheading: { control: "text", description: "Optional override for the section's localized subheading." },
  },
} satisfies Meta<MarketingArgs>;
export default meta;
type Story = StoryObj<Partial<MarketingArgs>>;
// Explicit English/Spanish control for each pattern; toolbar Spanish also supported.
function locale(
  args: { lang?: Lang },
  globals: { [key: string]: unknown },
): Lang {
  return globals.locale === "es" ? "es" : (args.lang ?? "en");
}
function subheading(args: Partial<MarketingArgs>, localized: string) {
  return args.showSubheading === false ? undefined : (args.subheading ?? localized);
}
const invoiceIcons = [ScanLine, ClipboardCheck, FileSearch, Workflow];

export const BusinessAreaTabs: Story = {
  args: { visualBackground: "varied" },
  argTypes: { visualBackground: { control: "inline-radio", options: ["soft", "varied", "vivid"] } },
  render: (args, ctx) => {
    const c = marketingContent(locale(args, ctx.globals));
    return <TabbedShowcase title={c.tabsTitle} description={subheading(args, c.tabsDescription)} tabs={c.tabs} variant="pill" visualBackground={args.visualBackground} />;
  },
};
export const RoleBasedShowcase: Story = {
  render: (args, ctx) => {
    const c = marketingContent(locale(args, ctx.globals));
    return (
      <TabbedShowcase
        title={c.rolesTitle}
        description={subheading(args, c.rolesDescription)}
        tabs={c.contextualTabs}
        variant="context"
        tone="tint"
      />
    );
  },
};
export const ImplementationOptions: Story = {
  args: { cardAccent: "gradient" },
  argTypes: { cardAccent: { control: "inline-radio", options: ["gradient", "none"] } },
  render: (args, ctx) => {
    const c = marketingContent(locale(args, ctx.globals));
    return (
      <VisualCards
        title={c.implementationTitle}
        description={subheading(args, c.implementationDescription)}
        items={c.modes}
        tone="tint"
        variant="service-options"
        cardAccent={args.cardAccent}
        actions={[c.contact]}
      />
    );
  },
};
export const IllustratedCallToAction: Story = {
  render: (args, ctx) => {
    const c = marketingContent(locale(args, ctx.globals));
    return <CTABanner {...c.banner} description={subheading(args, c.banner.description)} tone="light" />;
  },
};
export const FeatureWithCapabilities: Story = {
  render: (args, ctx) => {
    const c = marketingContent(locale(args, ctx.globals));
    return (
      <FeatureShowcase
        {...c.invoice}
        description={subheading(args, c.invoice.description)}
        items={c.invoice.items.map((item, i) => {
          const Icon = invoiceIcons[i];
          return { ...item, icon: <Icon size={22} aria-hidden="true" /> };
        })}
      />
    );
  },
};
export const IllustratedHero: Story = {
  render: (args, ctx) => {
    const c = marketingContent(locale(args, ctx.globals));
    return (
      <Hero
        {...c.quote}
        description={subheading(args, c.quote.description)}
        actions={c.ctaActions}
        tone="light"
        variant="contained"
      />
    );
  },
};
export const SolutionCardGrid: Story = {
  args: { cardAccent: "gradient" },
  argTypes: { cardAccent: { control: "inline-radio", options: ["gradient", "none"] } },
  render: (args, ctx) => {
    const c = marketingContent(locale(args, ctx.globals));
    return (
      <ContentGrid {...c.grid} description={subheading(args, c.grid.description)} columns={4} variant="compact" tone="tint" cardAccent={args.cardAccent} />
    );
  },
};

export const IllustratedFeatureCards: Story = {
  args: { cardAccent: "gradient" },
  argTypes: { cardAccent: { control: "inline-radio", options: ["gradient", "none"] } },
  render: (args, ctx) => {
    const c = marketingContent(locale(args, ctx.globals));
    return (
      <VisualCards
        {...c.connected}
        description={subheading(args, c.connected.description)}
        variant="illustrated"
        cardAccent={args.cardAccent}
        actions={[c.contact]}
      />
    );
  },
};

export const GradientHero: Story = {
  args: { heroTone: "light" },
  argTypes: { heroTone: { control: "inline-radio", options: ["light", "dark"] } },
  render: (args, ctx) => {
    const c = marketingContent(locale(args, ctx.globals));
    return (
      <Hero
        {...c.gradientHero}
        description={subheading(args, c.gradientHero.description)}
        tone={args.heroTone ?? "light"}
        variant="gradient"
      />
    );
  },
};

export const EditorialCards: Story = {
  args: { cardAccent: "gradient" },
  argTypes: { cardAccent: { control: "inline-radio", options: ["gradient", "none"] } },
  render: (args, ctx) => {
    const c = marketingContent(locale(args, ctx.globals));
    return (
      <VisualCards
        {...c.editorial}
        description={subheading(args, c.editorial.description)}
        variant="editorial"
        cardAccent={args.cardAccent}
        actions={[c.contact]}
      />
    );
  },
};

export const BackgroundCallToAction: Story = {
  args: { backgroundPreset: "brand", artwork: "quotation" },
  argTypes: {
    backgroundPreset: { control: "inline-radio", options: ["brand", "cool", "warm", "neutral"] },
    artwork: { control: "select", options: ["quotation", "invoice", "production", "quality", "paperwork", "none"] },
  },
  render: (args, ctx) => {
    const lang = locale(args, ctx.globals);
    const c = marketingContent(lang);
    return (
      <CTABanner
        {...c.banner}
        description={subheading(args, c.banner.description)}
        illustration={args.artwork === "none" ? undefined : illustration(args.artwork ?? "quotation", lang)}
        variant="background"
        backgroundPreset={args.backgroundPreset}
        tone="light"
      />
    );
  },
};

export const RelatedSolutionCards: Story = {
  args: { cardBackground: "mixed", cardAccent: "none" },
  argTypes: {
    cardBackground: { control: "inline-radio", options: ["mixed", "brand", "cool", "warm", "neutral"] },
    cardAccent: { control: "inline-radio", options: ["gradient", "none"] },
  },
  render: (args, ctx) => {
    const c = marketingContent(locale(args, ctx.globals));
    return (
      <VisualCards
        {...c.relatedSolutions}
        description={subheading(args, c.relatedSolutions.description)}
        items={c.relatedSolutions.items.map(item => ({
          ...item,
          backgroundPreset: args.cardBackground && args.cardBackground !== "mixed" ? args.cardBackground : item.backgroundPreset,
        }))}
        variant="media-first"
        cardAccent={args.cardAccent}
      />
    );
  },
};

export const IndustryOutlineCards: Story = {
  render: (args, ctx) => {
    const c = homepageContent(locale(args, ctx.globals)).industries;
    return <VisualCards {...c} description={subheading(args, c.description)} variant="image-first" />;
  },
};

export const IndustryPeopleCards: Story = {
  args: { cardAccent: "none" },
  argTypes: { cardAccent: { control: "inline-radio", options: ["gradient", "none"] } },
  render: (args, ctx) => {
    const c = marketingContent(locale(args, ctx.globals));
    return (
      <VisualCards
        {...c.industryPeople}
        description={subheading(args, c.industryPeople.description)}
        variant="photo-overlay"
        tone="tint"
        cardAccent={args.cardAccent}
      />
    );
  },
};

export const FrequentlyAskedQuestions: Story = {
  args: { faqTopic: "general", faqLayout: "centered", faqTone: "light" },
  argTypes: {
    faqTopic: { control: "inline-radio", options: ["general", "quotation"] },
    faqLayout: { control: "inline-radio", options: ["centered", "left"] },
    faqTone: { control: "inline-radio", options: ["light", "tint"] },
  },
  render: (args, ctx) => {
    const c = marketingContent(locale(args, ctx.globals));
    const faq = c.faqs[args.faqTopic ?? "general"];
    return (
      <FAQSection
        {...faq}
        description={subheading(args, faq.description)}
        layout={args.faqLayout}
        tone={args.faqTone}
      />
    );
  },
};

export const StatementCallToAction: Story = {
  render: (args, ctx) => {
    const c = marketingContent(locale(args, ctx.globals));
    return <CTABanner {...c.statement} description={subheading(args, c.statement.description)} variant="statement" tone="light" />;
  },
};

export const TraceablePrice: Story = {
  render: (args, ctx) => {
    const c = quotationTrace(locale(args, ctx.globals));
    return <QuoteTrace {...c} description={subheading(args, c.description)} />;
  },
};

export const SavingsCalculator: Story = {
  render: (args, ctx) => {
    const lang = locale(args, ctx.globals);
    return <ImpactSplit {...quotationImpact(lang)} href={siteRoute(lang, "/solutions/quotes-rfqs#contact")} />;
  },
};
export const TwoSidedText: Story = {
  render: (args, ctx) => {
    const lang = locale(args, ctx.globals);
    return <ImpactSplit {...manufacturingImpact(lang)} href={siteRoute(lang, "/industries/manufacturing#contact")} />;
  },
};
