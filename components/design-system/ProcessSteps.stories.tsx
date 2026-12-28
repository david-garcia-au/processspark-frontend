import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProcessSteps } from "./sections";
import { copy, type Lang } from "./examples";
import type { ComponentProps } from "react";
const argsFor = (lang: Lang): ComponentProps<typeof ProcessSteps> => {
  const c = copy(lang);
  return { title: c.stepsTitle, description: c.stepsDescription, items: c.steps };
};
const meta = {
  title: "Sections/ProcessSteps",
  component: ProcessSteps,
  tags: ["autodocs"],
  args: argsFor("en"),
} satisfies Meta<typeof ProcessSteps>;
export default meta;
type Story = StoryObj<typeof meta>;
export const English: Story = { args: argsFor("en") };
export const Spanish: Story = { args: argsFor("es") };
export const Variant: Story = { args: { ...argsFor("en"), tone: "tint" } };
export const Localized: Story = {
  render: (_args, context) => (
    <ProcessSteps {...argsFor(context.globals.locale === "es" ? "es" : "en")} />
  ),
};
