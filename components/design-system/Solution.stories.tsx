import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SolutionTemplate } from "./templates";
import type { Theme } from "./sections";
const meta = {
  title: "Page templates/Invoice processing",
  component: SolutionTemplate,
  parameters: { layout: "fullscreen", siteChrome: true },
  render: (args, ctx) => (
    <SolutionTemplate {...args} theme={ctx.globals.brand as Theme} />
  ),
} satisfies Meta<typeof SolutionTemplate>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Localized: Story = {
  render: (_a, c) => (
    <SolutionTemplate
      lang={c.globals.locale === "es" ? "es" : "en"}
      theme={c.globals.brand as Theme}
    />
  ),
};
export const English: Story = { args: { lang: "en" } };
export const Spanish: Story = { args: { lang: "es" } };
