import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { DemoShowcase } from "./demo-showcase";
import { allDemoIds, demoPlacements } from "./demo-placement";

const meta = {
  title: "Sections/Interactive Demo Showcase",
  component: DemoShowcase,
  args: { lang: "en", ids: demoPlacements.homepage },
  tags: ["autodocs"],
} satisfies Meta<typeof DemoShowcase>;
export default meta;
type Story = StoryObj<typeof meta>;
export const English: Story = {};
export const Spanish: Story = { args: { lang: "es" } };
export const SingleSolution: Story = { args: { ids: ["quotes"] } };
export const Platform: Story = { args: { ids: demoPlacements.platform } };
export const FullCatalogue: Story = { args: { ids: allDemoIds } };
export const Localized: Story = {
  render: (args, ctx) => <DemoShowcase {...args} lang={ctx.globals.locale === "es" ? "es" : "en"} />,
};
