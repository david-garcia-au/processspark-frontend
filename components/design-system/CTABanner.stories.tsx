import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CTABanner } from "./sections";
import { copy, type Lang } from "./examples";
import type { ComponentProps } from "react";
const argsFor = (lang: Lang): ComponentProps<typeof CTABanner> => {
  const c = copy(lang);
  return {
    title: c.ctaTitle,
    description: c.ctaDescription,
    accent: c.ctaAccent,
    actions: c.actions,
  };
};
const meta = {
  title: "Sections/CTABanner",
  component: CTABanner,
  tags: ["autodocs"],
  args: argsFor("en"),
} satisfies Meta<typeof CTABanner>;
export default meta;
type Story = StoryObj<typeof meta>;
export const English: Story = { args: argsFor("en") };
export const Spanish: Story = { args: argsFor("es") };
export const Variant: Story = { args: { ...argsFor("en"), tone: "light" } };
export const Localized: Story = {
  render: (_args, context) => (
    <CTABanner {...argsFor(context.globals.locale === "es" ? "es" : "en")} />
  ),
};
