import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FoundationPreview } from "./foundations";
const meta = {
  title: "Foundations/Typography and CTAs",
  component: FoundationPreview,
  tags: ["autodocs"],
} satisfies Meta<typeof FoundationPreview>;
export default meta;
type Story = StoryObj<typeof meta>;
export const English: Story = { args: { lang: "en" } };
export const Spanish: Story = { args: { lang: "es" } };
