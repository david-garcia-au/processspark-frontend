import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { VisualCards } from "./sections";
import { copy, type Lang } from "./examples";
import type { ComponentProps } from "react";
const argsFor = (lang: Lang): ComponentProps<typeof VisualCards> => {
  const c = copy(lang);
  return { title: c.industryTitle, description: c.industryDescription, items: c.industries, columns: 2 };
};
const meta = {
  title: "Sections/VisualCards",
  component: VisualCards,
  tags: ["autodocs"],
  args: argsFor("en"),
} satisfies Meta<typeof VisualCards>;
export default meta;
type Story = StoryObj<typeof meta>;
export const English: Story = { args: argsFor("en") };
export const Spanish: Story = { args: argsFor("es") };
export const Variant: Story = { args: { ...argsFor("en"), tone: "tint" } };
export const Localized: Story = {
  render: (_args, context) => (
    <VisualCards {...argsFor(context.globals.locale === "es" ? "es" : "en")} />
  ),
};
