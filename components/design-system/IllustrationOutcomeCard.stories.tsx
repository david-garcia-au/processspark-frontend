import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { IllustrationOutcomeCard } from "./product-illustration";
import { illustration } from "./illustration-content";

const meta = {
  title: "Marketing assets/Illustration fragments/Outcome card",
  component: IllustrationOutcomeCard,
  parameters: { layout: "centered" },
  args: illustration("invoice", "en").outcome,
  decorators: [(Story) => <div style={{ width: "min(300px, calc(100vw - 40px))" }}><Story /></div>],
} satisfies Meta<typeof IllustrationOutcomeCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Invoice: Story = {};
export const InvoiceSpanish: Story = { args: illustration("invoice", "es").outcome };
export const Quotation: Story = { args: illustration("quotation", "en").outcome };
