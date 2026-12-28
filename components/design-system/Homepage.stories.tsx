import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { HomepageTemplate } from "./templates";
import type { Theme } from "./sections";
const meta = {
  title: "Page templates/Homepage",
  component: HomepageTemplate,
  parameters: { layout: "fullscreen", siteChrome: true },
  render: (args, ctx) => (
    <HomepageTemplate {...args} theme={ctx.globals.brand as Theme} />
  ),
} satisfies Meta<typeof HomepageTemplate>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Localized: Story = {
  render: (_a, c) => (
    <HomepageTemplate
      lang={c.globals.locale === "es" ? "es" : "en"}
      theme={c.globals.brand as Theme}
    />
  ),
};
export const English: Story = { args: { lang: "en" } };
export const Spanish: Story = { args: { lang: "es" } };
