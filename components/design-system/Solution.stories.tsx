import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SolutionTemplate } from "./templates";
const meta = {
  title: "Page templates/Invoice processing",
  component: SolutionTemplate,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof SolutionTemplate>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Localized: Story = {
  render: (_a, c) => (
    <SolutionTemplate lang={c.globals.locale === "es" ? "es" : "en"} />
  ),
};
export const English: Story = { args: { lang: "en" } };
export const Spanish: Story = { args: { lang: "es" } };
