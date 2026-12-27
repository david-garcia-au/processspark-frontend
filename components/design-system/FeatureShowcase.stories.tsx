import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FeatureShowcase } from "./sections";
import { copy, visuals, type Lang } from "./examples";
import type { ComponentProps } from "react";
const argsFor = (lang: Lang): ComponentProps<typeof FeatureShowcase> => {
  const c = copy(lang);
  return {
    title: c.invoiceTitle,
    description: c.invoiceDescription,
    image: visuals.invoice,
    bullets: c.invoiceBullets,
    actions: c.actions.slice(0, 1),
  };
};
const meta = {
  title: "Sections/FeatureShowcase",
  component: FeatureShowcase,
  tags: ["autodocs"],
  args: argsFor("en"),
} satisfies Meta<typeof FeatureShowcase>;
export default meta;
type Story = StoryObj<typeof meta>;
export const English: Story = { args: argsFor("en") };
export const Spanish: Story = { args: argsFor("es") };
export const Variant: Story = { args: { ...argsFor("en"), reverse: true } };
export const Localized: Story = {
  render: (_args, context) => (
    <FeatureShowcase
      {...argsFor(context.globals.locale === "es" ? "es" : "en")}
    />
  ),
};
