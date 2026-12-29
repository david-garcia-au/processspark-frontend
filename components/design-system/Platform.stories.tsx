import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PlatformTemplate } from "./platform-template";
import type { Theme } from "./sections";

const meta = {
  title: "Page templates/Platform",
  component: PlatformTemplate,
  parameters: { layout: "fullscreen", siteChrome: true },
  render: (args, ctx) => <PlatformTemplate {...args} theme={ctx.globals.brand as Theme} />,
} satisfies Meta<typeof PlatformTemplate>;
export default meta;
type Story = StoryObj<typeof meta>;
export const English: Story = { args: { lang: "en" } };
export const Spanish: Story = { args: { lang: "es" } };
export const Localized: Story = { render: (_, ctx) => <PlatformTemplate lang={ctx.globals.locale === "es" ? "es" : "en"} theme={ctx.globals.brand as Theme} /> };
