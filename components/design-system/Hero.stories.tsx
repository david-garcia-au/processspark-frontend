import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Hero } from "./sections";
import { copy, visuals, type Lang } from "./examples";
import { homeOverview } from "./marketing-content";
import type { ComponentProps } from "react";
const argsFor = (lang: Lang): ComponentProps<typeof Hero> => {
  const c = copy(lang);
  return {
    title: c.homeTitle,
    accent: c.homeAccent,
    description: c.homeDescription,
    actions: c.actions,
    overview: homeOverview(lang),
    tone: "light",
  };
};
const meta = {
  title: "Sections/Hero",
  component: Hero,
  tags: ["autodocs"],
  args: argsFor("en"),
} satisfies Meta<typeof Hero>;
export default meta;
type Story = StoryObj<typeof meta>;
export const English: Story = { args: argsFor("en") };
export const Spanish: Story = { args: argsFor("es") };
export const Variant: Story = {
  args: { ...argsFor("en"), tone: "light", variant: "contained" },
};
export const Dark: Story = { args: { ...argsFor("en"), tone: "dark" } };
export const OriginalScreenshot: Story = {
  args: { ...argsFor("en"), overview: undefined, image: visuals.order, tone: "dark" },
};
export const Localized: Story = {
  render: (_args, context) => (
    <Hero {...argsFor(context.globals.locale === "es" ? "es" : "en")} />
  ),
};
