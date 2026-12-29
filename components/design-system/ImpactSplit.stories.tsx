import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ImpactSplit } from "./ImpactSplit";
import { quotationImpact, manufacturingImpact } from "./marketing-page-content";
import { previewPage } from "./architecture";
import { DesignTheme, type Theme } from "./sections";

const meta = {
  title: "Sections/ImpactSplit",
  component: ImpactSplit,
  parameters: { layout: "fullscreen" },
  render: (args, ctx) => {
    const lang = ctx.globals.locale === "es" ? "es" : "en";
    const props = args.variant === "calculator" ? quotationImpact(lang) : manufacturingImpact(lang);
    return <DesignTheme lang={lang} theme={ctx.globals.brand as Theme}><ImpactSplit {...props} href={previewPage(lang, args.variant === "calculator" ? "solution" : "industry", "#contact")} /></DesignTheme>;
  },
} satisfies Meta<typeof ImpactSplit>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Calculator: Story = { args: quotationImpact("en") };
export const Text: Story = { args: manufacturingImpact("en") };
