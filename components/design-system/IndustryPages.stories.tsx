import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { Locale } from "@/lib/i18n";
import type { Theme } from "./sections";
import { SolutionTemplate } from "./marketing-page-template";
import { industryPage } from "./solution-pages";
import type { IndustryPageSlug } from "./solution-pages/paths";

type Props = { slug: IndustryPageSlug; lang?: Locale; theme?: Theme };
function IndustryPage({ slug, lang = "en", theme = "processspark" }: Props) {
  return <SolutionTemplate lang={lang} theme={theme} data={industryPage(slug, lang)} />;
}

/** Story names set the URLs that solution-pages/paths.ts links to. */
const meta = {
  title: "Page templates/Industry pages",
  component: IndustryPage,
  parameters: { layout: "fullscreen", siteChrome: true },
  render: (args, ctx) => <IndustryPage {...args} theme={ctx.globals.brand as Theme} />,
} satisfies Meta<typeof IndustryPage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ManufacturingEnglish: Story = { args: { slug: "manufacturing", lang: "en" } };
export const ManufacturingSpanish: Story = { args: { slug: "manufacturing", lang: "es" } };
export const EquipmentMaintenanceEnglish: Story = { args: { slug: "equipment-maintenance", lang: "en" } };
export const EquipmentMaintenanceSpanish: Story = { args: { slug: "equipment-maintenance", lang: "es" } };
export const AccountingFirmsEnglish: Story = { args: { slug: "accounting-firms", lang: "en" } };
export const AccountingFirmsSpanish: Story = { args: { slug: "accounting-firms", lang: "es" } };
