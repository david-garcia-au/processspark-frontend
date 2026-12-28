import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { HomepageTemplate } from "./homepage-template";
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

export const English: Story = { args: { lang: "en" } };
export const Spanish: Story = { args: { lang: "es" } };
export const Localized: Story = {
  render: (_args, ctx) => (
    <HomepageTemplate
      lang={ctx.globals.locale === "es" ? "es" : "en"}
      theme={ctx.globals.brand as Theme}
    />
  ),
};
