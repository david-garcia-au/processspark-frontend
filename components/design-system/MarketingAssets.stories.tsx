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

type MarketingArgs = { lang: Lang; cardAccent?: "gradient" | "none" };
const meta = {
  title: "Marketing assets/Section patterns",
  parameters: { layout: "fullscreen" },
  args: { lang: "en" },
  argTypes: { lang: { control: "inline-radio", options: ["en", "es"] } },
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
const invoiceIcons = [ScanLine, ClipboardCheck, FileSearch, Workflow];

export const BusinessAreaTabs: Story = {
  render: (args, ctx) => {
    const c = marketingContent(locale(args, ctx.globals));
    return <TabbedShowcase title={c.tabsTitle} tabs={c.tabs} variant="pill" />;
  },
};
export const RoleBasedShowcase: Story = {
  render: (args, ctx) => {
    const c = marketingContent(locale(args, ctx.globals));
    return (
      <TabbedShowcase
        title={c.rolesTitle}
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
    return <CTABanner {...c.banner} tone="light" />;
  },
};
export const FeatureWithCapabilities: Story = {
  render: (args, ctx) => {
    const c = marketingContent(locale(args, ctx.globals));
    return (
      <FeatureShowcase
        {...c.invoice}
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
      <ContentGrid {...c.grid} columns={4} variant="compact" tone="tint" cardAccent={args.cardAccent} />
    );
  },
};
