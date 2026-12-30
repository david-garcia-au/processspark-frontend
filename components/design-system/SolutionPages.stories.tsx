import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { Locale } from "@/lib/i18n";
import type { Theme } from "./sections";
import { SolutionTemplate } from "./marketing-page-template";
import { solutionPage } from "./solution-pages";
import type { SolutionPageSlug } from "./solution-pages/paths";

type Props = { slug: SolutionPageSlug; lang?: Locale; theme?: Theme };
function SolutionPage({ slug, lang = "en", theme = "processspark" }: Props) {
  return <SolutionTemplate lang={lang} theme={theme} data={solutionPage(slug, lang)} />;
}

/** Story names set the URLs that solution-pages/paths.ts links to. */
const meta = {
  title: "Page templates/Solution pages",
  component: SolutionPage,
  parameters: { layout: "fullscreen", siteChrome: true },
  render: (args, ctx) => <SolutionPage {...args} theme={ctx.globals.brand as Theme} />,
} satisfies Meta<typeof SolutionPage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ProductionTrackingEnglish: Story = { args: { slug: "production-tracking", lang: "en" } };
export const ProductionTrackingSpanish: Story = { args: { slug: "production-tracking", lang: "es" } };
export const TrainingSkillsEnglish: Story = { args: { slug: "training-skills", lang: "en" } };
export const TrainingSkillsSpanish: Story = { args: { slug: "training-skills", lang: "es" } };
export const CrmManufacturersEnglish: Story = { args: { slug: "crm-manufacturers", lang: "en" } };
export const CrmManufacturersSpanish: Story = { args: { slug: "crm-manufacturers", lang: "es" } };
export const PurchasingEnglish: Story = { args: { slug: "purchasing", lang: "en" } };
export const PurchasingSpanish: Story = { args: { slug: "purchasing", lang: "es" } };
export const HealthSafetyEnglish: Story = { args: { slug: "health-safety", lang: "en" } };
export const HealthSafetySpanish: Story = { args: { slug: "health-safety", lang: "es" } };
export const TimeAttendanceEnglish: Story = { args: { slug: "time-attendance", lang: "en" } };
export const TimeAttendanceSpanish: Story = { args: { slug: "time-attendance", lang: "es" } };
export const EmailAutomationEnglish: Story = { args: { slug: "email-automation", lang: "en" } };
export const EmailAutomationSpanish: Story = { args: { slug: "email-automation", lang: "es" } };
export const JobManagementEnglish: Story = { args: { slug: "job-management", lang: "en" } };
export const JobManagementSpanish: Story = { args: { slug: "job-management", lang: "es" } };
