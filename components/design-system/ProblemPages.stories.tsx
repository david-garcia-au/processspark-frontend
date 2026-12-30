import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ProblemPageId } from "@/lib/catalogue";
import type { Theme } from "./sections";
import { ProblemPage } from "./site-pages/problem-page";

/** Story names set the URLs that solution-pages/paths.ts links to. */
const meta = {
  title: "Page templates/Problem pages",
  component: ProblemPage,
  parameters: { layout: "fullscreen", siteChrome: true },
  render: (args, ctx) => <ProblemPage {...args} theme={ctx.globals.brand as Theme} />,
} satisfies Meta<typeof ProblemPage>;
export default meta;
type Story = StoryObj<typeof meta>;
const story = (id: ProblemPageId, lang: "en" | "es"): Story => ({ args: { id, lang } });

export const RetypingPaperEnglish = story("retyping-paper", "en");
export const RetypingPaperSpanish = story("retyping-paper", "es");
export const SpreadsheetFewPeopleEnglish = story("spreadsheet-few-people", "en");
export const SpreadsheetFewPeopleSpanish = story("spreadsheet-few-people", "es");
export const KnowHowInHeadsEnglish = story("know-how-in-heads", "en");
export const KnowHowInHeadsSpanish = story("know-how-in-heads", "es");
export const FormsNotFilledEnglish = story("forms-not-filled", "en");
export const FormsNotFilledSpanish = story("forms-not-filled", "es");
export const InvoiceMismatchEnglish = story("invoice-mismatch", "en");
export const InvoiceMismatchSpanish = story("invoice-mismatch", "es");
export const ChasingSuppliersEnglish = story("chasing-suppliers", "en");
export const ChasingSuppliersSpanish = story("chasing-suppliers", "es");
export const SlowQuotesEnglish = story("slow-quotes", "en");
export const SlowQuotesSpanish = story("slow-quotes", "es");
export const MachineStopsEnglish = story("machine-stops", "en");
export const MachineStopsSpanish = story("machine-stops", "es");
