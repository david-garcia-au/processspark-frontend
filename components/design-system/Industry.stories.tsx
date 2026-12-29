import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { Locale } from "@/lib/i18n";
import type { Theme } from "./sections";
import { IndustryTemplate } from "./marketing-page-template";
import { manufacturingContent } from "./marketing-page-content";

function ManufacturingPage({ lang = "en", theme = "processspark" }: { lang?: Locale; theme?: Theme }) {
  return <IndustryTemplate lang={lang} theme={theme} data={manufacturingContent(lang)} />;
}

const meta = {
  title: "Page templates/Industry",
  component: ManufacturingPage,
  parameters: { layout: "fullscreen", siteChrome: true },
  render: (args, ctx) => <ManufacturingPage {...args} theme={ctx.globals.brand as Theme} />,
} satisfies Meta<typeof ManufacturingPage>;
export default meta;
type Story = StoryObj<typeof meta>;
export const English: Story = { args: { lang: "en" } };
export const Spanish: Story = { args: { lang: "es" } };
export const Localized: Story = { render: (_, ctx) => <ManufacturingPage lang={ctx.globals.locale === "es" ? "es" : "en"} theme={ctx.globals.brand as Theme} /> };
