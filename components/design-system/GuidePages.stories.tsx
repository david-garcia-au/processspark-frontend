import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ArticleId } from "@/lib/resources/articles";
import type { Theme } from "./sections";
import { ArticlePage } from "./site-pages/resources";

/** Story names set the URLs that solution-pages/paths.ts links to. */
const meta = {
  title: "Page templates/Guide pages",
  component: ArticlePage,
  parameters: { layout: "fullscreen", siteChrome: true },
  render: (args, ctx) => <ArticlePage {...args} theme={ctx.globals.brand as Theme} />,
} satisfies Meta<typeof ArticlePage>;
export default meta;
type Story = StoryObj<typeof meta>;
const story = (id: ArticleId, lang: "en" | "es"): Story => ({ args: { id, lang } });

export const AutomateRfqsEnglish = story("automate-rfqs", "en");
export const AutomateRfqsSpanish = story("automate-rfqs", "es");
export const AutomateSupplierInvoiceVerificationEnglish = story("automate-supplier-invoice-verification", "en");
export const AutomateSupplierInvoiceVerificationSpanish = story("automate-supplier-invoice-verification", "es");
export const ManufacturingProcessesToAutomateEnglish = story("manufacturing-processes-to-automate", "en");
export const ManufacturingProcessesToAutomateSpanish = story("manufacturing-processes-to-automate", "es");
export const DigitiseNonConformanceManagementEnglish = story("digitise-non-conformance-management", "en");
export const DigitiseNonConformanceManagementSpanish = story("digitise-non-conformance-management", "es");
export const DigitalProductionTraceabilityEnglish = story("digital-production-traceability", "en");
export const DigitalProductionTraceabilitySpanish = story("digital-production-traceability", "es");
export const DigitalMaintenanceInspectionsEnglish = story("digital-maintenance-inspections", "en");
export const DigitalMaintenanceInspectionsSpanish = story("digital-maintenance-inspections", "es");
export const AiBusinessProcessAutomationGuideEnglish = story("ai-business-process-automation-guide", "en");
export const AiBusinessProcessAutomationGuideSpanish = story("ai-business-process-automation-guide", "es");
export const Iso_9001_2026_ChangesEnglish = story("iso-9001-2026-changes", "en");
export const Iso_9001_2026_ChangesSpanish = story("iso-9001-2026-changes", "es");
