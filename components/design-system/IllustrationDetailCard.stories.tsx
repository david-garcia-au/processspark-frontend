import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { IllustrationDetailCard } from "./product-illustration";
import { illustration } from "./illustration-content";

const meta = {
  title: "Marketing assets/Illustration fragments/Detail card",
  component: IllustrationDetailCard,
  parameters: { layout: "centered" },
  args: illustration("invoice", "en").panel,
  decorators: [(Story) => <div style={{ width: "min(300px, calc(100vw - 40px))" }}><Story /></div>],
} satisfies Meta<typeof IllustrationDetailCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Invoice: Story = {};
export const InvoiceSpanish: Story = { args: illustration("invoice", "es").panel };
export const Quotation: Story = { args: illustration("quotation", "en").panel };
