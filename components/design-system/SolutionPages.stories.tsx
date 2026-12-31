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
export const InvoiceBookkeepingEnglish: Story = { args: { slug: "invoice-bookkeeping", lang: "en" } };
export const InvoiceBookkeepingSpanish: Story = { args: { slug: "invoice-bookkeeping", lang: "es" } };
export const EstimatingBidsEnglish: Story = { args: { slug: "estimating-bids", lang: "en" } };
export const EstimatingBidsSpanish: Story = { args: { slug: "estimating-bids", lang: "es" } };
export const CustomerPortalEnglish: Story = { args: { slug: "customer-portal", lang: "en" } };
export const CustomerPortalSpanish: Story = { args: { slug: "customer-portal", lang: "es" } };
export const SupplierPortalEnglish: Story = { args: { slug: "supplier-portal", lang: "en" } };
export const SupplierPortalSpanish: Story = { args: { slug: "supplier-portal", lang: "es" } };
export const ContractorPortalEnglish: Story = { args: { slug: "contractor-portal", lang: "en" } };
export const ContractorPortalSpanish: Story = { args: { slug: "contractor-portal", lang: "es" } };
export const DigitisePaperworkEnglish: Story = { args: { slug: "digitise-paperwork", lang: "en" } };
export const DigitisePaperworkSpanish: Story = { args: { slug: "digitise-paperwork", lang: "es" } };
export const QualityManagementEnglish: Story = { args: { slug: "quality-management", lang: "en" } };
export const QualityManagementSpanish: Story = { args: { slug: "quality-management", lang: "es" } };
export const Iso9001English: Story = { args: { slug: "iso-9001", lang: "en" } };
export const Iso9001Spanish: Story = { args: { slug: "iso-9001", lang: "es" } };
export const SocialMediaEnglish: Story = { args: { slug: "social-media", lang: "en" } };
export const SocialMediaSpanish: Story = { args: { slug: "social-media", lang: "es" } };
export const SensorsIotEnglish: Story = { args: { slug: "sensors-iot", lang: "en" } };
export const SensorsIotSpanish: Story = { args: { slug: "sensors-iot", lang: "es" } };
export const EmployeeServiceDeskEnglish: Story = { args: { slug: "employee-service-desk", lang: "en" } };
export const EmployeeServiceDeskSpanish: Story = { args: { slug: "employee-service-desk", lang: "es" } };
export const TalkToYourDocumentsEnglish: Story = { args: { slug: "talk-to-your-documents", lang: "en" } };
export const TalkToYourDocumentsSpanish: Story = { args: { slug: "talk-to-your-documents", lang: "es" } };
export const TalkToYourDataEnglish: Story = { args: { slug: "talk-to-your-data", lang: "en" } };
export const TalkToYourDataSpanish: Story = { args: { slug: "talk-to-your-data", lang: "es" } };
