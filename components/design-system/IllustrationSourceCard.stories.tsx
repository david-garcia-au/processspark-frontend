import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { IllustrationSourceCard } from "./product-illustration";
import { illustration } from "./illustration-content";

const meta = {
  title: "Marketing assets/Illustration fragments/Source card",
  component: IllustrationSourceCard,
  parameters: { layout: "centered" },
  args: illustration("invoice", "en").source,
  decorators: [(Story) => <div style={{ width: "min(300px, calc(100vw - 40px))" }}><Story /></div>],
} satisfies Meta<typeof IllustrationSourceCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Invoice: Story = {};
export const InvoiceSpanish: Story = { args: illustration("invoice", "es").source };
export const Quotation: Story = { args: illustration("quotation", "en").source };
