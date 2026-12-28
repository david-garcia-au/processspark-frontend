import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ContentGrid } from "./sections";
import { copy, english, type Lang } from "./examples";
import type { ComponentProps } from "react";
const argsFor = (lang: Lang): ComponentProps<typeof ContentGrid> => {
  const c = copy(lang);
  return { title: c.useCaseTitle, description: c.useCaseDescription, items: c.useCases, columns: 4, tone: "tint" };
};
const meta = {
  title: "Sections/ContentGrid",
  component: ContentGrid,
  tags: ["autodocs"],
  args: argsFor("en"),
} satisfies Meta<typeof ContentGrid>;
export default meta;
type Story = StoryObj<typeof meta>;
export const English: Story = { args: argsFor("en") };
export const Spanish: Story = { args: argsFor("es") };
export const Variant: Story = {
  args: {
    title: english.pillarsTitle,
    description: english.pillarsDescription,
    items: english.pillars,
    columns: 3,
    tone: "light",
  },
};
export const Localized: Story = {
  render: (_args, context) => (
    <ContentGrid {...argsFor(context.globals.locale === "es" ? "es" : "en")} />
  ),
};
