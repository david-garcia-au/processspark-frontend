import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { Locale } from "@/lib/i18n";
import type { Theme } from "./sections";
import { SolutionTemplate } from "./marketing-page-template";
import { servicePage } from "./solution-pages";
import type { ServicePageSlug } from "./solution-pages/paths";

type Props = { slug: ServicePageSlug; lang?: Locale; theme?: Theme };
function ServicePage({ slug, lang = "en", theme = "processspark" }: Props) {
  return <SolutionTemplate lang={lang} theme={theme} data={servicePage(slug, lang)} />;
}

/** Story names set the URLs that solution-pages/paths.ts links to. */
const meta = {
  title: "Page templates/Service pages",
  component: ServicePage,
  parameters: { layout: "fullscreen", siteChrome: true },
  render: (args, ctx) => <ServicePage {...args} theme={ctx.globals.brand as Theme} />,
} satisfies Meta<typeof ServicePage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const AiConsultingEnglish: Story = { args: { slug: "ai-consulting", lang: "en" } };
export const AiConsultingSpanish: Story = { args: { slug: "ai-consulting", lang: "es" } };
export const ImplementationEnglish: Story = { args: { slug: "implementation", lang: "en" } };
export const ImplementationSpanish: Story = { args: { slug: "implementation", lang: "es" } };
export const IntegrationEnglish: Story = { args: { slug: "integration", lang: "en" } };
export const IntegrationSpanish: Story = { args: { slug: "integration", lang: "es" } };
export const CustomSoftwareEnglish: Story = { args: { slug: "custom-software", lang: "en" } };
export const CustomSoftwareSpanish: Story = { args: { slug: "custom-software", lang: "es" } };
