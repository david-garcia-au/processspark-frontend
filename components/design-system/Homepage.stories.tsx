import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { HomepageTemplate } from "./templates";
const meta = {
  title: "Page templates/Homepage",
  component: HomepageTemplate,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof HomepageTemplate>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Localized: Story = {
  render: (_a, c) => (
    <HomepageTemplate lang={c.globals.locale === "es" ? "es" : "en"} />
  ),
};
export const English: Story = { args: { lang: "en" } };
export const Spanish: Story = { args: { lang: "es" } };
