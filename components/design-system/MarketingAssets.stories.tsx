import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ClipboardCheck, FileSearch, ScanLine, Workflow } from "lucide-react";
import {
  TabbedShowcase,
  Hero,
  CTABanner,
  ContentGrid,
  FeatureShowcase,
  VisualCards,
} from "./sections";
import { marketingContent } from "./marketing-content";
import type { Lang } from "./examples";

type MarketingArgs = {
  lang: Lang;
  cardAccent?: "gradient" | "none";
  subheading?: string;
  showSubheading?: boolean;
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
  render: (args, ctx) => {
    const c = marketingContent(locale(args, ctx.globals));
    return <TabbedShowcase title={c.tabsTitle} description={subheading(args, c.tabsDescription)} tabs={c.tabs} variant="pill" />;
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
        variant="copy-first"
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
        actions={[c.contact, ...c.quote.actions]}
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
  render: (args, ctx) => {
    const c = marketingContent(locale(args, ctx.globals));
    return (
      <Hero
        {...c.gradientHero}
        description={subheading(args, c.gradientHero.description)}
        tone="light"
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
