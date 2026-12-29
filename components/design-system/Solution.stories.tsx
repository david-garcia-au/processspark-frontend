import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { Locale } from "@/lib/i18n";
import type { Theme } from "./sections";
import { SolutionTemplate } from "./marketing-page-template";
import { quotationContent } from "./marketing-page-content";

function QuotationPage({ lang = "en", theme = "processspark" }: { lang?: Locale; theme?: Theme }) {
  return <SolutionTemplate lang={lang} theme={theme} data={quotationContent(lang)} />;
}

const meta = {
  title: "Page templates/Solution",
  component: QuotationPage,
  parameters: { layout: "fullscreen", siteChrome: true },
  render: (args, ctx) => <QuotationPage {...args} theme={ctx.globals.brand as Theme} />,
} satisfies Meta<typeof QuotationPage>;
export default meta;
type Story = StoryObj<typeof meta>;
export const English: Story = { args: { lang: "en" } };
export const Spanish: Story = { args: { lang: "es" } };
export const Localized: Story = { render: (_, ctx) => <QuotationPage lang={ctx.globals.locale === "es" ? "es" : "en"} theme={ctx.globals.brand as Theme} /> };
