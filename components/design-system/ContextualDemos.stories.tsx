import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { DemoShowcase } from "./demo-showcase";
import { demosFor } from "./demo-placement";

const meta = {
  title: "Page templates/Contextual demos",
  component: DemoShowcase,
  parameters: { layout: "fullscreen" },
  args: { lang: "en", ids: demosFor("/solutions/quotes-rfqs") },
  render: (args, ctx) => <DemoShowcase {...args} lang={ctx.globals.locale === "es" ? "es" : "en"} libraryHref={`https://www.processspark.com/${ctx.globals.locale === "es" ? "es" : "en"}/demos`} />,
} satisfies Meta<typeof DemoShowcase>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Quotations: Story = { args: { ids: demosFor("/solutions/quotes-rfqs") } };
export const InvoiceVerification: Story = { args: { ids: demosFor("/solutions/invoice-bookkeeping") } };
export const Documents: Story = { args: { ids: demosFor("/solutions/talk-to-your-documents") } };
export const BusinessData: Story = { args: { ids: demosFor("/solutions/talk-to-your-data") } };
export const EmployeePortal: Story = { args: { ids: demosFor("/solutions/employee-service-desk") } };
export const Quality: Story = { args: { ids: demosFor("/solutions/quality-management") } };
export const DigitalForms: Story = { args: { ids: demosFor("/solutions/digitise-paperwork") } };
export const Manufacturing: Story = { args: { ids: demosFor("/industries/manufacturing") } };
export const EquipmentMaintenance: Story = { args: { ids: demosFor("/industries/equipment-maintenance") } };
export const Accounting: Story = { args: { ids: demosFor("/industries/accounting-firms") } };
export const AIAutomationArticle: Story = { args: { ids: demosFor("/resources/articles/ai-business-process-automation-guide") } };
