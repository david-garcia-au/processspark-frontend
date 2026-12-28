import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FAQSection } from "./sections";
import { copy, type Lang } from "./examples";
import type { ComponentProps } from "react";
const argsFor = (lang: Lang): ComponentProps<typeof FAQSection> => {
  const c = copy(lang);
  return { title: c.faqTitle, description: c.faqDescription, items: c.faq };
};
const meta = {
  title: "Sections/FAQSection",
  component: FAQSection,
  tags: ["autodocs"],
  args: argsFor("en"),
} satisfies Meta<typeof FAQSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const English: Story = { args: argsFor("en") };
export const Spanish: Story = { args: argsFor("es") };
export const Variant: Story = { args: { ...argsFor("en"), tone: "tint" } };
export const Localized: Story = {
  render: (_args, context) => (
    <FAQSection {...argsFor(context.globals.locale === "es" ? "es" : "en")} />
  ),
};
