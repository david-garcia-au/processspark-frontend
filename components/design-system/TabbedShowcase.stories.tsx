import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TabbedShowcase } from "./sections";
import { copy, type Lang } from "./examples";
import type { ComponentProps } from "react";
const argsFor = (lang: Lang): ComponentProps<typeof TabbedShowcase> => {
  const c = copy(lang);
  return { title: c.tabsTitle, description: c.tabsDescription, tabs: c.tabs };
};
const meta = {
  title: "Sections/TabbedShowcase",
  component: TabbedShowcase,
  tags: ["autodocs"],
  args: argsFor("en"),
} satisfies Meta<typeof TabbedShowcase>;
export default meta;
type Story = StoryObj<typeof meta>;
export const English: Story = { args: argsFor("en") };
export const Spanish: Story = { args: argsFor("es") };
export const Variant: Story = { args: { ...argsFor("en"), tone: "tint" } };
export const Localized: Story = {
  render: (_args, context) => (
    <TabbedShowcase
      {...argsFor(context.globals.locale === "es" ? "es" : "en")}
    />
  ),
};
